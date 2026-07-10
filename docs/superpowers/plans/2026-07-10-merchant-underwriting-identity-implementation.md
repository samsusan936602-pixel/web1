# Merchant Underwriting Identity Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make ADVANINCH ONE the consistent public retail identity while clearly disclosing ADVANINCH INC as the operator and removing unnecessary public corporate details.

**Architecture:** Keep public wording centralized in `public/locales/en/common.json`, render it through existing React components, and enforce the identity contract in `scripts/validate-public-compliance.mjs`. Keep Brevo sender defaults and production environment aligned with the same customer-facing brand.

**Tech Stack:** Next.js 15, React 19, TypeScript, next-i18next, Node.js compliance scripts, Brevo transactional email, Nginx/systemd on Ubuntu EC2.

---

### Task 1: Define The Failing Identity Contract

**Files:**
- Modify: `scripts/validate-public-compliance.mjs`

- [x] **Step 1: Replace outdated footer and policy expectations**

Require the exact footer copyright, exact operator wording, support email, business hours, brand billing descriptor, and the absence of the public address and phone:

```js
expect(locale.footer?.copyright === "© 2026 ADVANINCH ONE. All Rights Reserved.", "Footer copyright must match the approved brand wording");
expect(locale.footer?.legalEntity === "ADVANINCH ONE is operated by ADVANINCH INC.", "Footer must use the approved operator wording");
expect(locale.footer?.supportEmail === "support@advaninchone.com", "Footer must include support email");
expect(locale.footer?.businessHours === "Monday-Friday", "Footer must include support business hours");
expect(!locale.footer?.businessAddressLines, "Footer must not expose the internal street address");
expect(!locale.footer?.supportPhone, "Footer must not expose the retired support phone");
```

- [x] **Step 2: Add page relationship assertions**

Assert that Terms, Privacy, Shipping, Returns, and About contain their approved operator disclosures; Terms retains the ADVANINCH ONE title; Privacy contains Business Name and Legal Entity labels; Contact contains support email and Monday-Friday but no address or phone.

- [x] **Step 3: Add checkout and email sender assertions**

Read `src/lib/server/brevo.ts` and `.env.example`, then require fallback/default sender name `ADVANINCH ONE`, sender email `support@advaninchone.com`, and billing descriptor `ADVANINCH ONE`.

- [x] **Step 4: Run the contract and verify it fails**

Run: `npm run test:compliance`

Expected: FAIL on the old footer capitalization, old address/phone fields, incomplete policy introductions, or old Brevo sender name.

### Task 2: Update The Public Copy Source

**Files:**
- Modify: `public/locales/en/common.json`

- [x] **Step 1: Update footer identity fields**

Set:

```json
{
  "copyright": "© 2026 ADVANINCH ONE. All Rights Reserved.",
  "legalEntity": "ADVANINCH ONE is operated by ADVANINCH INC.",
  "customerSupportLabel": "Customer Support:",
  "businessHoursLabel": "Business Hours:",
  "businessHours": "Monday-Friday"
}
```

Remove `businessAddressLines` and `supportPhone`. Keep `billingDescriptor` explicitly naming `ADVANINCH ONE`.

- [x] **Step 2: Update About and Contact**

Keep About brand-led and add a final operator section with `ADVANINCH ONE is operated by ADVANINCH INC.` Contact remains low exposure and presents `ADVANINCH ONE Customer Support`, `support@advaninchone.com`, and `Monday-Friday` without street address or phone.

- [x] **Step 3: Update Shipping and Returns**

Set the policy dates to July 10, 2026. Begin Shipping with `Orders are processed and fulfilled under ADVANINCH ONE, operated by ADVANINCH INC.` Begin Returns with `This Refund Policy applies to purchases made through ADVANINCH ONE, a brand operated by ADVANINCH INC.`

- [x] **Step 4: Update Privacy and Terms**

Set Terms title to `ADVANINCH ONE Terms of Service` and use the approved Company definition. Add a customer-support section. Set the Privacy introduction to the approved operator wording and add a Data Controller section containing Business Name, Legal Entity, and support email only.

- [x] **Step 5: Align checkout and transactional email copy**

Keep `ADVANINCH ONE` as the seller and statement descriptor. Keep order and shipping emails customer-facing as ADVANINCH ONE and remove unnecessary infrastructure or corporate detail from their body copy.

- [x] **Step 6: Verify JSON parses**

Run: `node -e "JSON.parse(require('fs').readFileSync('public/locales/en/common.json','utf8')); console.log('JSON_OK')"`

Expected: `JSON_OK`

### Task 3: Update Rendering And Sender Defaults

**Files:**
- Modify: `src/components/Footer.tsx`
- Modify: `src/lib/server/brevo.ts`
- Modify: `src/pages/api/support/contact.ts`
- Modify: `.env.example`

- [x] **Step 1: Simplify the footer legal block**

Remove the `businessAddressLines` lookup and `<address>` output. Remove the phone link. Render support email, business hours, billing descriptor, operator line, and copyright using translation keys.

- [x] **Step 2: Brand Brevo sender defaults**

Use:

```ts
name: process.env.BREVO_SENDER_NAME?.trim() || "ADVANINCH ONE"
```

Keep the sender email fallback as `support@advaninchone.com`. Change the support recipient display name to `ADVANINCH ONE Customer Support`.

- [x] **Step 3: Update the environment example**

Set `BREVO_SENDER_NAME=ADVANINCH ONE` while leaving secret fields empty.

- [x] **Step 4: Run focused validation**

Run: `npm run test:compliance`

Expected: `Public compliance validation passed`

Run: `npm run typecheck`

Expected: exit code 0 with no TypeScript errors.

### Task 4: Verify The Storefront Build And Rendered Pages

**Files:**
- Test: `scripts/validate-public-compliance.mjs`
- Test: `scripts/validate-storefront.mjs`

- [x] **Step 1: Run storefront validation**

Run: `npm run test:storefront`

Expected: validation passes without missing route or content errors.

- [x] **Step 2: Build production output**

Run: `npm run build`

Expected: Next.js build completes successfully.

- [x] **Step 3: Start a free local port**

Run the production server on an unused port and verify `/`, `/terms`, `/privacy-policy`, `/shipping-policy`, `/returns-refunds`, `/contact-us`, `/about`, `/cart`, and a product page.

- [x] **Step 4: Check exact public content**

Confirm the footer copyright/operator text, policy introductions, Data Controller labels, Contact business hours, About operator line, ADVANINCH ONE billing descriptor, and absence of `1214 W Myrtle St` and `818-850-1523`.

### Task 5: Deploy And Verify Production

**Files:**
- Deploy source: project files excluding `.git`, `.next`, `node_modules`, `.keys`, `.env`, `tmp`, and generated archives
- Remote target: `/var/www/advaninchone`

- [x] **Step 1: Confirm EC2 health and free disk**

Check SSH, `/` disk usage, and `advaninchone`/`nginx` status. Preserve `/www/swap` because it is active swap.

- [x] **Step 2: Package and upload the verified source**

Create `deploy/advaninchone-site-source.tar.gz` with the standard exclusions and upload it to `/tmp/advaninchone-site-source.tar.gz`.

- [x] **Step 3: Install, validate, build, and restart**

On EC2, stop the app, extract the new source, run `npm ci`, typecheck, compliance validation, production build, production dependency prune, and restart `nginx` and `advaninchone`.

- [x] **Step 4: Align the production sender name without exposing secrets**

Ensure `/etc/advaninchone.env` contains `BREVO_SENDER_NAME=ADVANINCH ONE` and retains the existing secret Brevo key and support sender address. Do not print the environment file.

- [x] **Step 5: Verify live services and pages**

Require active `nginx` and `advaninchone`, HTTP 200 from the app and both domains, exact new legal copy on all affected live pages, and no public address or phone.

- [x] **Step 6: Commit the implementation**

Stage only the identity-related source, validation, and documentation files, then commit with:

```bash
git commit -m "feat: align storefront merchant identity"
```
