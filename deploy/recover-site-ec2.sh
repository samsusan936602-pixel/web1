#!/usr/bin/env bash
set -u
APP_DIR="/var/www/advaninchone"

echo "==> Time and load"
date
uptime || true

echo "==> Disk and memory"
df -h / || true
free -h || true

echo "==> Service status before"
sudo systemctl status nginx --no-pager -l | tail -30 || true
sudo systemctl status advaninchone --no-pager -l | tail -60 || true

echo "==> Listening ports before"
sudo ss -ltnp | grep -E ':(80|443|3000)\b' || true

echo "==> Restarting web services cleanly"
sudo systemctl stop advaninchone || true
sleep 2
sudo pkill -f 'next start -p 3000' || true
sudo pkill -f '/var/www/advaninchone' || true
sudo systemctl restart nginx || true
sudo systemctl start advaninchone || true
sleep 8

echo "==> Enable services on boot"
sudo systemctl enable nginx advaninchone >/dev/null 2>&1 || true

echo "==> Service status after"
sudo systemctl is-active nginx || true
sudo systemctl is-active advaninchone || true
sudo systemctl status advaninchone --no-pager -l | tail -80 || true

echo "==> Listening ports after"
sudo ss -ltnp | grep -E ':(80|443|3000)\b' || true

echo "==> Local HTTP checks"
curl -I --max-time 10 http://127.0.0.1/ || true
curl -I --max-time 10 http://127.0.0.1:3000/ || true
curl -I --max-time 15 https://advaninchone.com/ || true

echo "==> Recent logs"
sudo journalctl -u advaninchone -n 80 --no-pager || true
sudo tail -80 /var/log/nginx/error.log || true

echo "DONE_SITE_RECOVERY_DIAG"