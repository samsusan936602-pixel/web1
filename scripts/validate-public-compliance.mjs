import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const failures = [];

function expect(condition, message) {
  if (!condition) {
    failures.push(message);
  }
}

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function exists(relativePath) {
  return fs.existsSync(path.join(root, relativePath));
}

function listFiles(directory) {
  const absolute = path.join(root, directory);
  if (!fs.existsSync(absolute)) {
    return [];
  }

  return fs.readdirSync(absolute, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(absolute, entry.name);
    const relative = path.relative(root, entryPath).replace(/\\/g, "/");

    if (entry.isDirectory()) {
      if (
        relative === "src/components/admin" ||
        relative === "src/pages/admin" ||
        relative === "src/pages/api/admin" ||
        relative.startsWith("src/components/admin/") ||
        relative.startsWith("src/pages/admin/") ||
        relative.startsWith("src/pages/api/admin/")
      ) {
        return [];
      }

      return listFiles(relative);
    }

    return /\.(tsx?|jsx?|json)$/.test(entry.name) ? [relative] : [];
  });
}

function listAssetPaths(directory) {
  const absolute = path.join(root, directory);
  if (!fs.existsSync(absolute)) {
    return [];
  }

  return fs.readdirSync(absolute, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(absolute, entry.name);
    const relative = path.relative(root, entryPath).replace(/\\/g, "/");
    return entry.isDirectory() ? listAssetPaths(relative) : [relative];
  });
}

const publicFiles = [
  ...listFiles("src/components"),
  ...listFiles("src/pages"),
  "src/lib/content.ts",
  "public/locales/en/common.json"
].filter((file, index, files) => files.indexOf(file) === index && exists(file));

const forbiddenPatterns = [
  /\bAANCHAL ADVANI\b/i,
  /\bVerdant & Co\.\b/i,
  /\bParent Company\b/i,
  /\bHolding Company\b/i,
  /\bRegistered Company\b/i,
  /\bEIN\b/i,
  /\b\d{2}-\d{7}\b/,
  /\b(?:routing|account)\s*number\b/i,
  /\bMercury\b/i,
  /\b1214 W Myrtle St\b/i,
  /\b301 Carlson Parkway\b/i,
  /\b818-850-1523\b/i,
  /\bOwner\b/i,
  /\bFounder\b/i,
  /法人/,
  /总公司/,
  /母公司/,
  /股东/,
  /实际控制人/
];

for (const file of publicFiles) {
  const source = read(file);
  for (const pattern of forbiddenPatterns) {
    expect(!pattern.test(source), `Forbidden public-facing term ${pattern} found in ${file}`);
  }
}

const sensitiveAssetName = /(?:^|[/_.-])(?:ein|mercury|bank[-_ ]?(?:statement|account)|routing[-_ ]?number|company[-_ ]?registration|certificate[-_ ]?of[-_ ]?formation|credential|secret)(?:[/_.-]|$)/i;
const sensitiveAssetExtension = /\.(?:pem|key|p12|pfx|env|csv|xlsx?|docx?)$/i;
for (const assetPath of listAssetPaths("public")) {
  expect(!sensitiveAssetName.test(assetPath), `Sensitive public asset name found: ${assetPath}`);
  expect(!sensitiveAssetExtension.test(assetPath), `Sensitive public asset type found: ${assetPath}`);
}

const robotsPath = "public/robots.txt";
expect(exists(robotsPath), "Public robots.txt must explicitly allow crawlers");
if (exists(robotsPath)) {
  const robots = read(robotsPath);
  expect(/User-agent:\s*\*/i.test(robots), "robots.txt must include a wildcard user agent");
  expect(/Allow:\s*\//i.test(robots), "robots.txt must allow the full site");
  expect(!/Disallow:\s*\//i.test(robots), "robots.txt must not block the full site");
}

const locale = JSON.parse(read("public/locales/en/common.json"));

expect(locale.brand === "ADVANINCH ONE", "Brand must be ADVANINCH ONE");
expect(locale.footer?.copyright === "© 2026 ADVANINCH ONE. All Rights Reserved.", "Footer copyright must match the approved brand wording");
expect(locale.footer?.company === "INFO" || locale.footer?.info === "INFO", "Footer third column must be INFO");
expect(locale.commerce?.returns === "7-day returns", "Commerce returns highlight must be 7-day returns");
expect(!String(locale.commerce?.giftWrap ?? "").includes("Gift-ready"), "Footer service highlights must not promise Gift-ready wrapping");
expect(locale.footer?.legalEntity === "ADVANINCH ONE is operated by ADVANINCH INC.", "Footer must use the approved operator wording");
expect(locale.footer?.supportEmail === "support@advaninchone.com", "Footer must include support email");
expect(locale.footer?.businessHours === "Monday-Friday", "Footer must include support business hours");
expect(!locale.footer?.businessAddressLines, "Footer must not expose the internal street address");
expect(!locale.footer?.supportPhone, "Footer must not expose the retired support phone");
expect(locale.footer?.billingDescriptor?.includes('"ADVANINCH ONE"'), "Footer must include the billing descriptor");

const expectedShopLinks = [
  ["Entryway Objects", "/collections/entryway-objects"],
  ["Tabletop Vessels", "/collections/tabletop-vessels"],
  ["Scent & Glow", "/collections/scent-glow"],
  ["Desk Accents", "/collections/desk-accents"]
];
const expectedSupportLinks = [
  ["FAQ", "/faq"],
  ["Track Order", "/track"],
  ["Contact Us", "/contact-us"],
  ["Shipping Policy", "/shipping-policy"],
  ["Returns & Refunds", "/returns-refunds"],
  ["Care Guide", "/care-guide"]
];
const expectedInfoLinks = [
  ["Our Story", "/about"],
  ["Reviews", "/reviews"],
  ["Materials", "/materials"],
  ["Styling Handbook", "/lookbook"],
  ["Privacy Policy", "/privacy-policy"],
  ["Terms of Service", "/terms"],
  ["Your Privacy Choices", "/your-privacy-choices"]
];

function assertLinkMatrix(actual, expected, label) {
  expect(Array.isArray(actual), `${label} links must be an array`);
  expect(actual?.length === expected.length, `${label} links must contain ${expected.length} entries`);

  for (let index = 0; index < expected.length; index += 1) {
    const [expectedLabel, expectedHref] = expected[index];
    const actualLink = actual?.[index];
    expect(actualLink?.label === expectedLabel, `${label} link ${index + 1} label must be ${expectedLabel}`);
    expect(actualLink?.href === expectedHref, `${label} link ${index + 1} href must be ${expectedHref}`);
  }
}

assertLinkMatrix(locale.footer?.shopLinks, expectedShopLinks, "SHOP");
assertLinkMatrix(locale.footer?.helpLinks, expectedSupportLinks, "SUPPORT");
assertLinkMatrix(locale.footer?.aboutLinks, expectedInfoLinks, "INFO");

function pageForHref(href) {
  if (href.startsWith("/collections/")) {
    return "src/pages/collections/[slug].tsx";
  }

  return `src/pages${href === "/" ? "/index" : href}.tsx`;
}

for (const [, href] of [...expectedShopLinks, ...expectedSupportLinks, ...expectedInfoLinks]) {
  expect(exists(pageForHref(href)), `Footer href must resolve to a page: ${href}`);
}

const returnPolicyText = JSON.stringify(locale.pages?.returnPolicy ?? {});
const returnsText = JSON.stringify(locale.pages?.returns ?? {});
expect(/7 days/.test(returnPolicyText) || /7-day/.test(returnPolicyText), "Returns & Refunds policy must use a 7-day return window");
expect(/7-day/.test(returnsText) || /7 days/.test(returnsText), "Returns form page must mention the same 7-day return window");
expect(!/14-day|14 days/.test(returnPolicyText + returnsText), "Returns copy must not mix in a 14-day return window");

const privacyIntro = locale.pages?.privacyPolicy?.intro ?? "";
const termsIntro = locale.pages?.terms?.intro ?? "";
const privacyText = JSON.stringify(locale.pages?.privacyPolicy ?? {});
const termsText = JSON.stringify(locale.pages?.terms ?? {});
const shippingPolicyText = JSON.stringify(locale.pages?.shippingPolicy ?? {});
const aboutText = JSON.stringify(locale.pages?.about ?? {});
const contactText = JSON.stringify(locale.pages?.contactSupport ?? {});
const disclosureText = JSON.stringify(locale.commerce?.purchaseDisclosure ?? {});

expect(locale.pages?.terms?.title === "ADVANINCH ONE Terms of Service", "Terms title must remain branded as ADVANINCH ONE");
expect(termsIntro.includes('ADVANINCH ONE is a brand operated by ADVANINCH INC, a Colorado corporation ("Company").'), "Terms intro must identify the brand and Company");
expect(termsIntro.includes('"ADVANINCH ONE", "we", "us", and "our" refer to ADVANINCH ONE and ADVANINCH INC'), "Terms intro must define the contracting names");
expect(termsText.includes("Customer Support"), "Terms must include a customer support section");
expect(termsText.includes("Monday-Friday"), "Terms must include support business hours");

expect(privacyIntro.includes('ADVANINCH ONE ("we", "us", or "our"), operated by ADVANINCH INC'), "Privacy intro must identify the brand and operator");
expect(privacyText.includes("Business Name: ADVANINCH ONE"), "Privacy Data Controller must identify the business name");
expect(privacyText.includes("Legal Entity: ADVANINCH INC"), "Privacy Data Controller must identify the legal entity");
expect(privacyText.includes("support@advaninchone.com"), "Privacy Data Controller must include the support email");

expect(locale.pages?.shippingPolicy?.intro?.startsWith("Orders are processed and fulfilled under ADVANINCH ONE, operated by ADVANINCH INC."), "Shipping Policy must begin with the approved operator wording");
expect(locale.pages?.returnPolicy?.intro?.startsWith("This Refund Policy applies to purchases made through ADVANINCH ONE, a brand operated by ADVANINCH INC."), "Refund Policy must begin with the approved operator wording");
expect(aboutText.includes("ADVANINCH ONE is operated by ADVANINCH INC."), "About page must identify the operator");
expect(contactText.includes("ADVANINCH ONE Customer Support"), "Contact page must use the approved support identity");
expect(contactText.includes("support@advaninchone.com"), "Contact page must include the support email");
expect(contactText.includes("Monday-Friday"), "Contact page must include business hours");

expect(disclosureText.includes("ADVANINCH ONE is operated by ADVANINCH INC"), "Checkout disclosure must identify the operator");
expect(disclosureText.includes('Charges will appear as \\"ADVANINCH ONE\\"'), "Checkout disclosure must use the approved billing descriptor");
expect(locale.emails?.orderConfirmation?.subject?.includes("ADVANINCH ONE"), "Order confirmation subject must use the storefront brand");
expect(locale.emails?.shippingConfirmation?.subject?.includes("ADVANINCH ONE"), "Shipping confirmation subject must use the storefront brand");

expect(locale.pages?.yourPrivacyChoices?.title === "Your Privacy Choices", "Your Privacy Choices page copy must exist");
expect(Array.isArray(locale.pages?.yourPrivacyChoices?.sections) && locale.pages.yourPrivacyChoices.sections.length >= 5, "Your Privacy Choices must include complete sections");

const footerSource = read("src/components/Footer.tsx");
const brevoSource = read("src/lib/server/brevo.ts");
const supportRouteSource = read("src/pages/api/support/contact.ts");
const envExample = read(".env.example");
expect(!footerSource.includes("commerce.giftWrap"), "Footer component must not render gift wrapping as a trust highlight");
expect(footerSource.includes("footer.info"), "Footer component must use INFO for the third column");
expect(!footerSource.includes("footer.businessAddressLines"), "Footer component must not render a public street address");
expect(!footerSource.includes("footer.supportPhone"), "Footer component must not render the retired support phone");
expect(footerSource.includes("footer.businessHours"), "Footer component must render business hours");
expect(brevoSource.includes('|| "ADVANINCH ONE"'), "Brevo sender fallback must use the storefront brand");
expect(brevoSource.includes('|| "support@advaninchone.com"'), "Brevo sender fallback must use the support address");
expect(supportRouteSource.includes('name: "ADVANINCH ONE Customer Support"'), "Support recipient display name must use the storefront brand");
expect(supportRouteSource.includes("SUPPORT_RATE_LIMIT_MAX"), "Support endpoint must define a request rate limit");
expect(supportRouteSource.includes("res.status(429)"), "Support endpoint must return HTTP 429 when rate limited");
expect(supportRouteSource.includes('code: "rate_limited"'), "Support endpoint must return the rate_limited error code");
expect(supportRouteSource.includes('sizeLimit: "16kb"'), "Support endpoint must limit JSON request size");
expect(supportRouteSource.includes("SUPPORT_MESSAGE_MAX_LENGTH"), "Support endpoint must enforce a message length limit");
expect(envExample.includes("BREVO_SENDER_NAME=ADVANINCH ONE"), "Environment example must use the storefront sender name");

if (failures.length > 0) {
  console.error("Public compliance validation failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("Public compliance validation passed");
