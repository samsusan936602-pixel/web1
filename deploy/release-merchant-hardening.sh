#!/usr/bin/env bash
set -Eeuo pipefail

APP_DIR="/var/www/advaninchone"
UPLOAD_DIR="/tmp/advaninchone-final-upload"
STAMP="$(date +%Y%m%d%H%M%S)"
BUILD_DIR="/tmp/advaninchone-build-${STAMP}"
BACKUP_DIR="/tmp/advaninchone-source-backup-${STAMP}"
OLD_NEXT="${APP_DIR}/.next.previous-${STAMP}"
SWAPPED=0

restore_sources() {
  install -m 0644 "${BACKUP_DIR}/common.json" "${APP_DIR}/public/locales/en/common.json"
  install -m 0644 "${BACKUP_DIR}/validate-public-compliance.mjs" "${APP_DIR}/scripts/validate-public-compliance.mjs"
  install -m 0644 "${BACKUP_DIR}/contact.ts" "${APP_DIR}/src/pages/api/support/contact.ts"
}

rollback() {
  local status="$1"
  trap - ERR
  echo "DEPLOY_FAILED status=${status}; rolling back"

  if [[ -d "${BACKUP_DIR}" ]]; then
    restore_sources
  fi

  if [[ "${SWAPPED}" -eq 1 ]]; then
    sudo systemctl stop advaninchone || true
    rm -rf "${APP_DIR}/.next"
    if [[ -d "${OLD_NEXT}" ]]; then
      mv "${OLD_NEXT}" "${APP_DIR}/.next"
    fi
    sudo systemctl start advaninchone || true
  fi

  rm -rf "${BUILD_DIR}" "${BACKUP_DIR}"
  exit "${status}"
}

trap 'rollback $?' ERR

echo "==> Checking uploaded files and application"
test -d "${APP_DIR}"
test -s "${UPLOAD_DIR}/common.json"
test -s "${UPLOAD_DIR}/validate-public-compliance.mjs"
test -s "${UPLOAD_DIR}/contact.ts"
test -x "${APP_DIR}/node_modules/.bin/next"
test -x "${APP_DIR}/node_modules/.bin/tsc"

mkdir -p "${BACKUP_DIR}"
cp "${APP_DIR}/public/locales/en/common.json" "${BACKUP_DIR}/common.json"
cp "${APP_DIR}/scripts/validate-public-compliance.mjs" "${BACKUP_DIR}/validate-public-compliance.mjs"
cp "${APP_DIR}/src/pages/api/support/contact.ts" "${BACKUP_DIR}/contact.ts"

echo "==> Installing reviewed source changes"
install -m 0644 "${UPLOAD_DIR}/common.json" "${APP_DIR}/public/locales/en/common.json"
install -m 0644 "${UPLOAD_DIR}/validate-public-compliance.mjs" "${APP_DIR}/scripts/validate-public-compliance.mjs"
install -m 0644 "${UPLOAD_DIR}/contact.ts" "${APP_DIR}/src/pages/api/support/contact.ts"

echo "==> Preparing isolated build directory"
mkdir -p "${BUILD_DIR}"
(
  cd "${APP_DIR}"
  tar \
    --exclude='./node_modules' \
    --exclude='./.next' \
    --exclude='./.git' \
    --exclude='./.env' \
    --exclude='./.env.local' \
    --exclude='./.env.production' \
    --exclude='./.env.development' \
    --exclude='./.env.test' \
    --exclude='./.env.*.local' \
    -cf - .
) | tar -xf - -C "${BUILD_DIR}"
ln -s "${APP_DIR}/node_modules" "${BUILD_DIR}/node_modules"

echo "==> Running release validation"
cd "${BUILD_DIR}"
npm run test:compliance
npm run test:storefront
npm run typecheck
npm run build
test -s "${BUILD_DIR}/.next/BUILD_ID"

echo "==> Switching production build"
sudo nginx -t
sudo systemctl stop advaninchone
mv "${APP_DIR}/.next" "${OLD_NEXT}"
mv "${BUILD_DIR}/.next" "${APP_DIR}/.next"
SWAPPED=1
sudo systemctl start advaninchone

for attempt in $(seq 1 30); do
  if curl -fsS --max-time 3 -o /dev/null "http://127.0.0.1:3000/"; then
    break
  fi
  if [[ "${attempt}" -eq 30 ]]; then
    echo "Application did not become healthy"
    false
  fi
  sleep 1
done

test "$(curl -sS -o /dev/null -w '%{http_code}' --max-time 5 \
  -X POST 'http://127.0.0.1:3000/api/support/contact' \
  -H 'Content-Type: application/json' \
  --data '{}')" = "400"
sudo systemctl is-active --quiet advaninchone
sudo systemctl is-active --quiet nginx
sudo awk -F= '$1 == "BREVO_SENDER_NAME" && $2 == "ADVANINCH ONE" { found=1 } END { exit !found }' /etc/advaninchone.env

echo "==> Cleaning temporary release files"
rm -rf "${OLD_NEXT}" "${BUILD_DIR}" "${BACKUP_DIR}" "${UPLOAD_DIR}"
SWAPPED=0
trap - ERR

echo "DEPLOY_OK"
sudo systemctl --no-pager --full status advaninchone | sed -n '1,12p'
df -h /
