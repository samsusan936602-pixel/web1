import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const exists = (file) => fs.existsSync(path.join(root, file));
const failures = [];

function expect(condition, message) {
  if (!condition) {
    failures.push(message);
  }
}

const requiredPages = [
  "src/pages/about.tsx",
  "src/pages/care-guide.tsx",
  "src/pages/shipping-returns.tsx",
  "src/pages/materials.tsx",
  "src/pages/lookbook.tsx",
  "src/pages/reviews.tsx",
  "src/pages/newsletter/confirm.tsx",
  "src/pages/returns.tsx",
  "src/pages/contact-support.tsx",
  "src/pages/shipping-policy.tsx",
  "src/pages/return-policy.tsx",
  "src/pages/size-guide.tsx",
  "src/pages/dimensions-guide.tsx",
  "src/pages/account.tsx",
  "src/pages/faq.tsx",
  "src/pages/order-tracking.tsx",
  "src/pages/payment-methods.tsx",
  "src/pages/privacy-policy.tsx",
  "src/pages/terms.tsx",
  "src/pages/accessibility.tsx"
];

for (const file of requiredPages) {
  expect(exists(file), `Missing content page: ${file}`);
}

const backendContractFiles = [
  "src/lib/contracts/auth.ts",
  "src/lib/contracts/customer.ts",
  "src/lib/contracts/checkout.ts",
  "src/lib/contracts/orders.ts",
  "src/lib/contracts/product-import.ts",
  "src/lib/contracts/reviews.ts",
  "src/lib/contracts/support.ts",
  "src/lib/contracts/content.ts",
  "src/lib/api/client.ts",
  "src/lib/api/auth.ts",
  "src/lib/api/customer.ts",
  "src/lib/api/checkout.ts",
  "src/lib/api/orders.ts",
  "src/lib/api/product-import.ts",
  "src/lib/api/reviews.ts",
  "src/lib/api/support.ts"
];

for (const file of backendContractFiles) {
  expect(exists(file), `Missing backend-ready contract or adapter file: ${file}`);
}

const typesFile = read("src/lib/types.ts");
for (const token of ["ApiSuccess", "ApiFailure", "ApiResult", "validation_error", "server_error"]) {
  expect(typesFile.includes(token), `Generic API envelope missing token: ${token}`);
}

const apiClient = read("src/lib/api/client.ts");
expect(apiClient.includes("requestJson"), "API client must export requestJson");
expect(apiClient.includes("fetch("), "requestJson should be the central fetch wrapper");
expect(/catch\s*\{[\s\S]*server_error/.test(apiClient), "requestJson must convert network failures into server_error");

function listSourceFiles(directory) {
  const absolute = path.join(root, directory);
  if (!fs.existsSync(absolute)) {
    return [];
  }

  return fs.readdirSync(absolute, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(absolute, entry.name);
    const relative = path.relative(root, entryPath).replace(/\\/g, "/");

    if (entry.isDirectory()) {
      if (["node_modules", ".next", "api"].includes(entry.name)) {
        return [];
      }

      return listSourceFiles(relative);
    }

    return /\.(tsx?|jsx?)$/.test(entry.name) ? [relative] : [];
  });
}

const directFetchWorkflowPattern = /(account|checkout|order|review|support|import)/i;
for (const file of [...listSourceFiles("src/components"), ...listSourceFiles("src/pages")]) {
  if (!directFetchWorkflowPattern.test(file)) {
    continue;
  }

  expect(!/\bfetch\s*\(/.test(read(file)), `Backend-facing UI must use src/lib/api adapters instead of direct fetch: ${file}`);
}

const removedSocialPages = [
  "src/pages/instagram.tsx",
  "src/pages/pinterest.tsx",
  "src/pages/contact.tsx"
];

for (const file of removedSocialPages) {
  expect(!exists(file), `Social/contact footer page should be removed: ${file}`);
}

const accountFiles = [
  "src/pages/account.tsx",
  "src/pages/account/login.tsx",
  "src/pages/account/register.tsx",
  "src/pages/account/verify.tsx",
  "src/pages/account/forgot-password.tsx",
  "src/pages/account/dashboard.tsx",
  "src/components/account/AuthShell.tsx",
  "src/components/account/LoginForm.tsx",
  "src/components/account/RegisterForm.tsx",
  "src/components/account/VerificationCodeForm.tsx",
  "src/components/account/ForgotPasswordForm.tsx",
  "src/components/account/AccountDashboard.tsx",
  "src/pages/api/auth/request-code.ts",
  "src/pages/api/auth/verify-code.ts",
  "src/pages/api/auth/register.ts",
  "src/pages/api/auth/login.ts",
  "src/pages/api/auth/logout.ts",
  "src/pages/api/auth/me.ts"
];

for (const file of accountFiles) {
  expect(exists(file), `Missing Phase 1 account file: ${file}`);
}

const phase2CheckoutFiles = [
  "src/pages/cart.tsx",
  "src/pages/checkout/index.tsx",
  "src/pages/checkout/shipping.tsx",
  "src/pages/checkout/payment.tsx",
  "src/pages/checkout/review.tsx",
  "src/pages/order-confirmation/[orderId].tsx",
  "src/components/cart/CartPageView.tsx",
  "src/components/checkout/CheckoutShell.tsx",
  "src/components/checkout/ContactStep.tsx",
  "src/components/checkout/ShippingAddressForm.tsx",
  "src/components/checkout/ShippingMethodSelector.tsx",
  "src/components/checkout/PaymentMethodPreview.tsx",
  "src/components/checkout/DiscountCodeForm.tsx",
  "src/components/checkout/OrderSummary.tsx",
  "src/pages/api/checkout/create-draft.ts",
  "src/pages/api/checkout/shipping-rates.ts",
  "src/pages/api/checkout/apply-discount.ts",
  "src/pages/api/checkout/review.ts",
  "src/pages/api/checkout/place-order.ts"
];

for (const file of phase2CheckoutFiles) {
  expect(exists(file), `Missing Phase 2 checkout file: ${file}`);
}

const phase3ProductImportFiles = [
  "src/lib/contracts/product.ts",
  "src/lib/contracts/product-import.ts",
  "src/lib/api/product-import.ts",
  "src/components/product/ProductVariantSelector.tsx",
  "src/components/product/ProductSkuPanel.tsx",
  "src/components/product/ProductMediaGallery.tsx",
  "src/components/admin/AdminShell.tsx",
  "src/components/admin/ProductImportForm.tsx",
  "src/components/admin/ProductImportPreview.tsx",
  "src/components/admin/ProductEditForm.tsx",
  "src/pages/admin/import-products.tsx",
  "src/pages/admin/products/index.tsx",
  "src/pages/admin/products/[id]/edit.tsx",
  "src/pages/admin/import-history.tsx",
  "src/pages/api/admin/import-products/preview.ts",
  "src/pages/api/admin/import-products/commit.ts",
  "src/pages/api/admin/products.ts",
  "src/pages/api/admin/products/[id].ts"
];

for (const file of phase3ProductImportFiles) {
  expect(exists(file), `Missing Phase 3 product/import file: ${file}`);
}

const phase4AccountServiceFiles = [
  "src/pages/account/orders/index.tsx",
  "src/pages/account/orders/[orderId].tsx",
  "src/pages/account/addresses.tsx",
  "src/pages/account/wishlist.tsx",
  "src/pages/track.tsx",
  "src/components/account/OrderList.tsx",
  "src/components/account/OrderDetail.tsx",
  "src/components/account/AddressBook.tsx",
  "src/components/account/WishlistGrid.tsx",
  "src/pages/api/account/orders.ts",
  "src/pages/api/account/orders/[orderId].ts",
  "src/pages/api/account/addresses.ts",
  "src/pages/api/account/wishlist.ts",
  "src/pages/api/orders/tracking.ts"
];

for (const file of phase4AccountServiceFiles) {
  expect(exists(file), `Missing Phase 4 account service file: ${file}`);
}

const phase8ImportHardeningFiles = [
  "src/components/admin/ImportWarningList.tsx",
  "src/components/admin/VariantMatrixEditor.tsx",
  "src/components/admin/ProductImageManager.tsx"
];

for (const file of phase8ImportHardeningFiles) {
  expect(exists(file), `Missing Phase 8 import hardening file: ${file}`);
}

const phase2EComponents = [
  "src/components/EditorialFeature.tsx",
  "src/components/ProductRail.tsx"
];

for (const file of phase2EComponents) {
  expect(exists(file), `Missing Phase 2E component: ${file}`);
}

const phase6SupportFiles = [
  "src/components/support/ReturnRequestForm.tsx",
  "src/components/support/SupportRequestForm.tsx",
  "src/pages/api/support/return-request.ts",
  "src/pages/api/support/contact.ts"
];

for (const file of phase6SupportFiles) {
  expect(exists(file), `Missing Phase 6 support file: ${file}`);
}

const phase5ConversionFiles = [
  "src/components/reviews/ProductReviews.tsx",
  "src/components/reviews/ReviewForm.tsx",
  "src/pages/api/reviews.ts",
  "src/pages/api/newsletter/subscribe.ts",
  "src/pages/api/newsletter/confirm.ts",
  "src/pages/api/cart/recovery.ts",
  "src/lib/contracts/marketing.ts",
  "src/lib/api/newsletter.ts",
  "src/lib/api/cart-recovery.ts"
];

for (const file of phase5ConversionFiles) {
  expect(exists(file), `Missing Phase 5 conversion file: ${file}`);
}

const copyFiles = [
  "public/locales/en/common.json",
  "src/pages/index.tsx",
  "src/components/Footer.tsx",
  "src/components/AccountPreview.tsx",
  "src/components/AccountForm.tsx",
  "src/components/CartDrawer.tsx",
  "src/components/Footer.tsx",
  "src/pages/account.tsx",
  "src/pages/faq.tsx",
  "src/pages/order-tracking.tsx",
  "src/pages/payment-methods.tsx",
  "src/pages/privacy-policy.tsx",
  "src/pages/terms.tsx",
  "src/pages/accessibility.tsx",
  "src/pages/journal/index.tsx",
  "src/pages/journal/[slug].tsx",
  "src/pages/materials.tsx",
  "src/pages/lookbook.tsx",
  "src/lib/content.ts",
  "src/pages/collections/[slug].tsx",
  "src/pages/products/[slug].tsx"
].filter(exists);

const forbiddenCopy = /\b(prompt|placeholder content|phase one|backend approval|design instruction|build instruction)\b/i;
for (const file of copyFiles) {
  expect(!forbiddenCopy.test(read(file)), `Forbidden implementation-facing copy found in ${file}`);
  expect(!/href=["']#["']/.test(read(file)), `Visible links must not use empty hash destinations: ${file}`);
}

const implementationPlan = exists("docs/IMPLEMENTATION_PLAN.md") ? read("docs/IMPLEMENTATION_PLAN.md") : "";
const requiredGuardrails = [
  "Every new visible link must resolve to a real route",
  "Every new route must include complete customer-facing content",
  "Every new commercial module must include its supporting assets",
  "Every frontend preview must prepare the backend contract",
  "Every added feature must be tested as a full path"
];
for (const guardrail of requiredGuardrails) {
  const escaped = guardrail.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  expect(new RegExp(`- \\[x\\] ${escaped}`).test(implementationPlan), `Phase 2 guardrail should be marked complete after verification: ${guardrail}`);
}

const requiredPhase2TestPlanItems = [
  "Run `npm run test:storefront`; expected: exit 0.",
  "Run `npm run typecheck`; expected: exit 0.",
  "Run `npm run build`; expected: exit 0 and only English routes generated.",
  "Start the site with `npm run start -- -H 127.0.0.1 -p 3000`.",
  "Browser QA desktop `http://127.0.0.1:3000/en`: hero visible, new product/content sections visible, footer visible.",
  "Browser QA account page `http://127.0.0.1:3000/en/account`: email/password form visible and preview submit state works.",
  "Browser QA footer: FAQ, Order Tracking, Privacy Policy, Terms, Accessibility, About, Care Guide, Gift Wrapping, and Shipping & Returns links navigate to real pages.",
  "Link integrity QA: every new header, footer, homepage, collection, product, account, and support CTA opens a meaningful route or a deliberate preview state; no blank pages, unrelated homepage fallbacks, or `#` destinations.",
  "Browser QA mobile 390px width: no horizontal overflow, no clipped buttons/text, footer columns stack cleanly.",
  "Search QA: queries `vase`, `lamp`, `hook`, and `linen` return relevant products.",
  "Cart QA: add product, increase quantity, remove product; totals and free-shipping progress update.",
  "Motion QA: hover/focus/overlay/drawer motion is visible on normal settings and reduced under `prefers-reduced-motion`.",
  "Backend-readiness QA: account, newsletter, order tracking, support/contact-style, checkout preview, product catalog, cart quote, and search features have stable field names or adapter boundaries documented for future backend work.",
  "Copy scan: no Chinese, no generic legal filler, no build/design prompt wording, no phase/backend implementation wording in rendered body text."
];
for (const testPlanItem of requiredPhase2TestPlanItems) {
  const escaped = testPlanItem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  expect(new RegExp(`- \\[x\\] ${escaped}`).test(implementationPlan), `Phase 2 Test Plan item should be marked complete after verification: ${testPlanItem}`);
}

const data = read("src/lib/mock-data.ts");
const productCount = [...data.matchAll(/id:\s*"prod-/g)].length;
const categoryCounts = Object.fromEntries(
  ["entryway-objects", "tabletop-vessels", "scent-glow", "desk-accents"].map((slug) => [
    slug,
    [...data.matchAll(new RegExp(`categorySlug:\\s*"${slug}"`, "g"))].length
  ])
);
const imageMatches = [...data.matchAll(/image:\s*"([^"]+)"/g)].map((match) => match[1]);
const uniqueImages = new Set(imageMatches);

expect(productCount >= 24, "Expected at least 24 products for Phase 2D");
expect(categoryCounts["entryway-objects"] >= 7, "Expected at least 7 Entryway Objects products");
expect(categoryCounts["tabletop-vessels"] >= 5, "Expected at least 5 Tabletop Vessels products");
expect(categoryCounts["scent-glow"] >= 7, "Expected at least 7 Scent & Glow products");
expect(categoryCounts["desk-accents"] >= 5, "Expected at least 5 Desk Accents products");
expect(imageMatches.length >= productCount, "Expected every product to define an image");
expect(uniqueImages.size === imageMatches.length, "Product images should not be reused");
expect(!data.includes("const signatureImage"), "Products should not share a single signature image constant");

for (const imagePath of uniqueImages) {
  expect(imagePath.startsWith("/images/"), `Product image must be local: ${imagePath}`);
  expect(exists(`public${imagePath}`), `Missing local product image: public${imagePath}`);
}

for (const field of ["slug", "categorySlug", "name", "summary", "description", "details", "material", "dimensions", "care", "bestFor", "giftNote", "family", "price", "palette"]) {
  const count = [...data.matchAll(new RegExp(`${field}:`, "g"))].length;
  expect(count >= productCount, `Expected ${field} metadata for every product`);
}

for (const family of ["textile accents", "wall hooks", "small lighting", "storage objects"]) {
  expect(data.includes(`family: { en: "${family}" }`), `Missing required product family: ${family}`);
}

const productPage = exists("src/pages/products/[slug].tsx") ? read("src/pages/products/[slug].tsx") : "";
for (const key of ["product.material", "product.dimensions", "product.care", "product.bestFor", "product.giftNote"]) {
  expect(productPage.includes(key), `Product detail page must render ${key}`);
}

const catalogAdapter = read("src/lib/catalog.ts");
for (const searchField of ["product.name.en", "product.summary.en", "product.description.en", "product.material.en", "product.bestFor.en", "product.giftNote.en", "product.family.en"]) {
  expect(catalogAdapter.includes(searchField), `Catalog search should include ${searchField}`);
}

const localeCopy = read("public/locales/en/common.json");
const collectionPage = exists("src/pages/collections/[slug].tsx") ? read("src/pages/collections/[slug].tsx") : "";
const localeJson = JSON.parse(localeCopy);
expect(localeJson.sections?.categories === "Categories", "Collection label should be localized as sections.categories");
for (const key of ["collection.sort.featured", "collection.sort.priceAsc", "collection.sort.priceDesc"]) {
  expect(collectionPage.includes(key), `Collection page missing localized sort option: ${key}`);
}
expect(collectionPage.includes("products.length"), "Collection page should display product count");
expect(collectionPage.includes("product-grid--catalog"), "Collection product listings should use a compact catalog grid instead of oversized cards");
expect(collectionPage.indexOf("collection-material-note") < collectionPage.indexOf("collection-toolbar"), "Collection material note should guide buying before the product grid");
expect(localeCopy.includes("Build a quieter shelf"), "Material notes body should live in common.json");

const requiredAccountKeys = [
  "title",
  "subtitle",
  "email",
  "password",
  "signIn",
  "createAccount",
  "forgotPassword",
  "previewNotice",
  "benefitOrders",
  "benefitGifts",
  "benefitCare",
  "mockOrderTitle",
  "mockOrderStatus"
];
for (const key of requiredAccountKeys) {
  expect(typeof localeJson.account?.[key] === "string" && localeJson.account[key].length > 0, `Missing account copy: account.${key}`);
}

const header = read("src/components/Header.tsx");
expect(header.includes('href="/account"'), "Header Account link should navigate to /account");
expect(typeof localeJson.nav?.menu === "string" && localeJson.nav.menu.length > 0, "Header mobile menu label should be localized");
expect(header.includes("Menu") && header.includes("X"), "Header should import mobile menu open/close icons");
expect(header.includes("isMenuOpen"), "Header should manage mobile menu open state");
expect(header.includes("mobile-menu-button"), "Header should render a mobile menu button");
expect(header.includes("mobile-nav"), "Header should render a mobile navigation panel");
expect(header.includes("mobile-nav-overlay"), "Header should render an overlay scrim for the mobile menu");
expect(header.includes("aria-expanded={isMenuOpen}"), "Mobile menu button should expose expanded state");
expect(header.includes("getCategories().map"), "Mobile menu should expose all category links");
const styles = read("src/styles/globals.css");
expect(styles.includes(".mobile-nav-overlay"), "Mobile menu should include overlay scrim styles");
expect(/\.mobile-nav\s*{[\s\S]*?position:\s*absolute/.test(styles), "Mobile menu panel should overlay content instead of pushing the page down");
expect(/\.mobile-nav-overlay\s*{[\s\S]*?position:\s*fixed/.test(styles), "Mobile menu overlay should cover the page behind the panel");

const accountPage = exists("src/pages/account.tsx") ? read("src/pages/account.tsx") : "";
expect(accountPage.includes("serverSideTranslations"), "Account page must use serverSideTranslations");
expect(accountPage.includes("/account/login") && accountPage.includes("/account/register"), "Account landing page must link to login and register routes");
expect(!accountPage.includes("AccountPreview"), "Account page should no longer render the old AccountPreview preview");

if (exists("src/components/account/RegisterForm.tsx")) {
  const registerForm = read("src/components/account/RegisterForm.tsx");
  for (const fieldName of ["email", "firstName", "lastName", "acceptsMarketing"]) {
    expect(registerForm.includes(`name="${fieldName}"`), `Register form must use stable field name: ${fieldName}`);
  }
  expect(registerForm.includes("requestVerificationCode"), "Register form must request a verification code through auth adapter");
  expect(registerForm.includes("isSubmitting"), "Register form should expose loading state");
  expect(registerForm.includes("fieldErrors"), "Register form should expose validation states");
}

if (exists("src/components/account/LoginForm.tsx")) {
  const loginForm = read("src/components/account/LoginForm.tsx");
  expect(loginForm.includes('name="email"'), "Login form must use stable email field name");
  expect(loginForm.includes("requestVerificationCode"), "Login form must request a verification code through auth adapter");
  expect(loginForm.includes("isSubmitting"), "Login form should expose loading state");
  expect(loginForm.includes("fieldErrors"), "Login form should expose validation states");
}

if (exists("src/components/account/VerificationCodeForm.tsx")) {
  const verificationForm = read("src/components/account/VerificationCodeForm.tsx");
  expect(verificationForm.includes('name="code"'), "Verification form must use stable code field name");
  expect(verificationForm.includes("verifyCode"), "Verification form must verify through auth adapter");
  expect(verificationForm.includes("requestVerificationCode"), "Verification form must support resend through auth adapter");
  expect(verificationForm.includes("resendAvailableInSeconds"), "Verification form must display resend countdown state");
  expect(verificationForm.includes("expired"), "Verification form must handle expired code state");
}

if (exists("src/components/account/ForgotPasswordForm.tsx")) {
  const forgotPasswordForm = read("src/components/account/ForgotPasswordForm.tsx");
  expect(forgotPasswordForm.includes("/account/login"), "Forgot password page should route back to email code login");
}

if (exists("src/components/account/AccountDashboard.tsx")) {
  const dashboard = read("src/components/account/AccountDashboard.tsx");
  for (const token of ["account.dashboard.orders", "account.dashboard.addresses", "account.dashboard.wishlist", "account.dashboard.support"]) {
    expect(dashboard.includes(token), `Account dashboard missing empty state: ${token}`);
  }
}

if (exists("src/lib/contracts/product.ts")) {
  const productContract = read("src/lib/contracts/product.ts");
  for (const token of ["ProductVariant", "ProductOption", "ProductSpec", "inventoryQuantity", "barcode", "galleryImages", "sourceMetadata"]) {
    expect(productContract.includes(token), `Product contract missing token: ${token}`);
  }
}

const productPageForVariants = exists("src/pages/products/[slug].tsx") ? read("src/pages/products/[slug].tsx") : "";
for (const token of ["ProductVariantSelector", "ProductSkuPanel", "ProductMediaGallery", "selectedVariant", "productId: product.id"]) {
  expect(productPageForVariants.includes(token), `Product detail page missing Phase 3 variant/gallery wiring: ${token}`);
}

const cartContext = read("src/context/CartContext.tsx");
for (const token of ["variantId", "sku", "selectedOptions", "unitPrice", "addItem: (payload"]) {
  expect(cartContext.includes(token), `Cart context missing variant-aware cart payload token: ${token}`);
}

const productImportAdapter = read("src/lib/api/product-import.ts");
for (const token of ["previewProductImport", "commitProductImport", "getImportHistory", "saveAdminProduct", "getAdminProducts"]) {
  expect(productImportAdapter.includes(token), `Product import adapter missing ${token}`);
}

for (const file of ["src/pages/api/admin/import-products/preview.ts", "src/pages/api/admin/import-products/commit.ts", "src/pages/api/admin/products.ts"]) {
  if (exists(file)) {
    const source = read(file);
    expect(source.includes("ApiResult"), `Admin API ${file} must use shared ApiResult envelope`);
    expect(source.includes("validation_error"), `Admin API ${file} must expose validation_error responses`);
  }
}

if (exists("src/components/admin/ProductImportForm.tsx")) {
  const source = read("src/components/admin/ProductImportForm.tsx");
  for (const token of ['name="sourceUrl"', "previewProductImport", "isSubmitting", "fieldErrors"]) {
    expect(source.includes(token), `Product import form missing token: ${token}`);
  }
}

if (exists("src/components/admin/ProductEditForm.tsx")) {
  const source = read("src/components/admin/ProductEditForm.tsx");
  for (const token of ["VariantMatrixEditor", "ProductImageManager", "ImportWarningList", "saveAdminProduct", "publish readiness"]) {
    expect(source.includes(token), `Product edit form missing Phase 8 hardening token: ${token}`);
  }
}

if (exists("src/components/account/OrderList.tsx")) {
  const source = read("src/components/account/OrderList.tsx");
  expect(source.includes("getCustomerOrders"), "Order list must load through orders API adapter");
}

if (exists("src/components/account/OrderDetail.tsx")) {
  const source = read("src/components/account/OrderDetail.tsx");
  expect(source.includes("getCustomerOrder"), "Order detail must load through orders API adapter");
}

if (exists("src/components/account/AddressBook.tsx")) {
  const source = read("src/components/account/AddressBook.tsx");
  for (const token of ["firstName", "lastName", "address1", "city", "postalCode", "getCustomerAddresses", "saveCustomerAddress", "fieldErrors", "isSubmitting"]) {
    expect(source.includes(token), `Address book missing token: ${token}`);
  }
}

if (exists("src/components/account/WishlistGrid.tsx")) {
  const source = read("src/components/account/WishlistGrid.tsx");
  expect(source.includes("getWishlist") && source.includes("updateWishlist"), "Wishlist grid must use customer wishlist API adapter");
}

for (const route of ["request-code", "verify-code", "register", "login", "logout", "me"]) {
  const authApi = `src/pages/api/auth/${route}.ts`;
  if (exists(authApi)) {
    const source = read(authApi);
    expect(source.includes("ApiResult"), `Auth API ${route} must use shared ApiResult envelope`);
    expect(source.includes("validation_error") || route === "logout" || route === "me", `Auth API ${route} must expose validation_error for invalid input`);
  }
}

const authAdapter = read("src/lib/api/auth.ts");
for (const token of ["requestVerificationCode", "verifyCode", "registerCustomer", "loginCustomer", "logoutCustomer", "getCurrentCustomer"]) {
  expect(authAdapter.includes(token), `Auth adapter missing ${token}`);
}

const authContract = read("src/lib/contracts/auth.ts");
for (const token of ["RequestVerificationCodeRequest", "VerifyCodeRequest", "RegisterCustomerRequest", "LoginCustomerRequest", "CustomerSession"]) {
  expect(authContract.includes(token), `Auth contract missing ${token}`);
}

const footer = read("src/components/Footer.tsx");
const requiredFooterGroups = [
  "statement",
  "shopLinks",
  "helpLinks",
  "aboutLinks",
  "newsletterTitle",
  "newsletterBody",
  "email",
  "join",
  "legal",
  "paymentLabel"
];
for (const key of requiredFooterGroups) {
  expect(localeJson.footer?.[key] !== undefined, `Missing footer copy group: footer.${key}`);
}
for (const key of ["shopLinks", "helpLinks", "aboutLinks", "legal"]) {
  const links = localeJson.footer?.[key];
  expect(Array.isArray(links) && links.length > 0, `Footer ${key} should contain links`);
  for (const link of links ?? []) {
    expect(typeof link.label === "string" && link.label.length > 0, `Footer ${key} link missing label`);
    expect(typeof link.href === "string" && link.href.startsWith("/") && link.href !== "/", `Footer ${key} link must use a real route: ${link.href}`);
  }
}
for (const route of ["/faq", "/order-tracking", "/privacy-policy", "/terms", "/accessibility"]) {
  const matchingPage = `src/pages${route}.tsx`;
  expect(exists(matchingPage), `Footer route should render a page: ${matchingPage}`);
}
for (const route of ["/materials", "/lookbook"]) {
  const matchingPage = `src/pages${route}.tsx`;
  expect(exists(matchingPage), `Content route should render a page: ${matchingPage}`);
}
for (const route of ["/returns", "/contact-support", "/shipping-policy", "/return-policy", "/size-guide", "/dimensions-guide"]) {
  const matchingPage = `src/pages${route}.tsx`;
  expect(exists(matchingPage), `Support/trust route should render a page: ${matchingPage}`);
}
for (const route of ["/reviews", "/newsletter/confirm"]) {
  const matchingPage = `src/pages${route}.tsx`;
  expect(exists(matchingPage), `Conversion route should render a page: ${matchingPage}`);
}
for (const route of ["/payment-methods"]) {
  const matchingPage = `src/pages${route}.tsx`;
  expect(exists(matchingPage), `Footer trust/social route should render a page: ${matchingPage}`);
}
for (const route of ["/instagram", "/pinterest", "/contact"]) {
  const matchingPage = `src/pages${route}.tsx`;
  expect(!exists(matchingPage), `Removed social/contact route should not render a page: ${matchingPage}`);
}
expect(Array.isArray(localeJson.footer?.paymentBadges) && localeJson.footer.paymentBadges.length >= 5, "Footer should define payment badges");
for (const badge of localeJson.footer?.paymentBadges ?? []) {
  expect(typeof badge.label === "string" && badge.label.length > 0, "Payment badge should include a label");
  expect(!("href" in badge), `Payment badge should be display-only without href: ${JSON.stringify(badge)}`);
}
expect(localeJson.footer?.socialLabel === undefined, "Footer should not define a social/contact label");
expect(localeJson.footer?.socialLinks === undefined, "Footer should not define social/contact links");
expect(footer.includes('name="email"'), "Newsletter form must use stable email field name");
expect(footer.includes("newsletterSuccess") && footer.includes("newsletterError"), "Newsletter form should expose success and error preview states");
expect(/future backend.+email subscription endpoint/is.test(footer), "Newsletter form should document future subscription backend handoff");
expect(!footer.includes("footer-social"), "Social/contact footer items should not render");
expect(!footer.includes("footer.legalLabel"), "Footer legal nav should not render duplicate legal links");
expect(!/<nav[^>]+footer\.legalLabel/s.test(footer), "Footer legal nav should be removed");
expect(!footer.includes('href="#"'), "Footer must not include empty hash links");

for (const pageKey of ["faq", "privacyPolicy", "terms", "accessibilityStatement", "paymentMethods"]) {
  const page = localeJson.pages?.[pageKey];
  expect(typeof page?.title === "string" && page.title.length > 0, `Missing page title: pages.${pageKey}.title`);
  expect(typeof page?.intro === "string" && page.intro.length > 0, `Missing page intro: pages.${pageKey}.intro`);
  expect(Array.isArray(page?.sections) && page.sections.length >= 3, `Expected authored sections for pages.${pageKey}`);
}
for (const pageKey of ["materials", "lookbook"]) {
  const page = localeJson.pages?.[pageKey];
  expect(typeof page?.title === "string" && page.title.length > 0, `Missing content page title: pages.${pageKey}.title`);
  expect(typeof page?.intro === "string" && page.intro.length > 0, `Missing content page intro: pages.${pageKey}.intro`);
}
for (const pageKey of ["returns", "contactSupport", "shippingPolicy", "returnPolicy", "sizeGuide", "dimensionsGuide"]) {
  const page = localeJson.pages?.[pageKey];
  expect(typeof page?.title === "string" && page.title.length > 0, `Missing Phase 6 page title: pages.${pageKey}.title`);
  expect(typeof page?.intro === "string" && page.intro.length > 0, `Missing Phase 6 page intro: pages.${pageKey}.intro`);
  expect(Array.isArray(page?.sections) && page.sections.length >= 3, `Expected authored sections for pages.${pageKey}`);
}
for (const pageKey of ["reviews", "newsletterConfirm"]) {
  const page = localeJson.pages?.[pageKey];
  expect(typeof page?.title === "string" && page.title.length > 0, `Missing Phase 5 page title: pages.${pageKey}.title`);
  expect(typeof page?.intro === "string" && page.intro.length > 0, `Missing Phase 5 page intro: pages.${pageKey}.intro`);
}
for (const pageKey of ["instagram", "pinterest", "contact"]) {
  expect(localeJson.pages?.[pageKey] === undefined, `Removed social/contact page copy should not remain: pages.${pageKey}`);
}

const publicCopyImplementationTerms = /\b(phase\s*\d+|backend|frontend-only|endpoint|live payment|live orders?)\b/i;
const supportPageKeys = ["faq", "orderTracking", "privacyPolicy", "terms", "accessibilityStatement", "paymentMethods"];
for (const pageKey of supportPageKeys) {
  const page = localeJson.pages?.[pageKey];
  const visibleCopy = JSON.stringify(page ?? {});
  expect(!publicCopyImplementationTerms.test(visibleCopy), `Support page copy should be customer-readable without implementation terms: pages.${pageKey}`);
}

const faq = localeJson.pages?.faq;
const faqRequiredSections = ["Orders", "Shipping", "Returns", "Product care", "Protective packing", "Account"];
for (const title of faqRequiredSections) {
  expect(faq?.sections?.some((section) => section.title === title), `FAQ missing required section: ${title}`);
}
expect(faq?.sections?.every((section) => typeof section.body === "string" && section.body.length >= 120), "FAQ sections should include credible, detailed support copy");

for (const pageKey of ["privacyPolicy", "terms", "accessibilityStatement"]) {
  const page = localeJson.pages?.[pageKey];
  expect(page?.sections?.length >= 5, `Expected denser structured copy for pages.${pageKey}`);
  expect(page?.sections?.some((section) => Array.isArray(section.items) && section.items.length >= 2), `Expected at least one list section for pages.${pageKey}`);
}

const contentPage = read("src/components/ContentPage.tsx");
expect(contentPage.includes("items?"), "ContentPage should support richer section item lists");
expect(contentPage.includes("content-page__list"), "ContentPage should render denser section lists");
expect(contentPage.includes("trust-page"), "ContentPage should expose a trust-page presentation variant");

const contentAdapter = read("src/lib/content.ts");
for (const token of ["getArticles", "getArticleBySlug", "getMaterialGuides", "getLookbookEntries", "relatedProductSlugs", "linkedProductSlugs"]) {
  expect(contentAdapter.includes(token), `Content adapter missing backend/content contract surface: ${token}`);
}
expect([...contentAdapter.matchAll(/slug:\s*"/g)].length >= 3, "Journal should include at least 3 article entries");
expect([...contentAdapter.matchAll(/material:\s*\{/g)].length >= 6, "Materials guide should include ceramic, brass, stone, glass, linen, and wood");
expect([...contentAdapter.matchAll(/linkedProductSlugs:/g)].length >= 4, "Lookbook should include at least 4 linked room moments");

const materialsPage = read("src/pages/materials.tsx");
const lookbookPage = read("src/pages/lookbook.tsx");
expect(materialsPage.includes("getMaterialGuides") && materialsPage.includes("relatedProductSlugs"), "Materials page must render guide data and product links");
expect(lookbookPage.includes("LookbookGrid") && lookbookPage.includes("getLookbookEntries"), "Lookbook page must render lookbook data");

for (const imagePath of [...contentAdapter.matchAll(/(?:heroImage|image):\s*"([^"]+)"/g)].map((match) => match[1])) {
  expect(imagePath.startsWith("/images/"), `Content image must be local: ${imagePath}`);
  expect(exists(`public${imagePath}`), `Missing local content image: public${imagePath}`);
}

const orderTrackingPage = read("src/pages/order-tracking.tsx");
expect(orderTrackingPage.includes('pageKey="orderTracking"'), "Order tracking route must render the current support content page");
expect(localeJson.pages?.orderTracking?.sections?.length >= 3, "Order tracking page should include meaningful support sections beside the form");
expect(!publicCopyImplementationTerms.test(localeJson.pages?.orderTracking?.success ?? ""), "Order tracking success copy should not expose implementation terms");

if (exists("src/components/support/ReturnRequestForm.tsx")) {
  const returnRequestForm = read("src/components/support/ReturnRequestForm.tsx");
  for (const fieldName of ["orderNumber", "email", "reason", "lineItem", "imageFileName"]) {
    expect(returnRequestForm.includes(`name="${fieldName}"`), `Return request form must use stable field name: ${fieldName}`);
  }
  expect(returnRequestForm.includes("submitReturnRequest"), "Return request form must submit through support API adapter");
  expect(returnRequestForm.includes("isSubmitting"), "Return request form should expose a loading state");
  expect(returnRequestForm.includes("fieldErrors"), "Return request form should expose validation field errors");
}

if (exists("src/components/support/SupportRequestForm.tsx")) {
  const supportRequestForm = read("src/components/support/SupportRequestForm.tsx");
  for (const fieldName of ["topic", "name", "email", "orderNumber", "message"]) {
    expect(supportRequestForm.includes(`name="${fieldName}"`), `Support request form must use stable field name: ${fieldName}`);
  }
  expect(supportRequestForm.includes("submitSupportRequest"), "Support request form must submit through support API adapter");
  expect(supportRequestForm.includes("isSubmitting"), "Support request form should expose a loading state");
  expect(supportRequestForm.includes("fieldErrors"), "Support request form should expose validation field errors");
}

if (exists("src/pages/api/support/return-request.ts")) {
  const returnRequestApi = read("src/pages/api/support/return-request.ts");
  expect(returnRequestApi.includes("ApiResult"), "Return request API must use shared ApiResult envelope");
  expect(returnRequestApi.includes("validation_error"), "Return request API must return validation_error for invalid fields");
}

if (exists("src/pages/api/support/contact.ts")) {
  const supportContactApi = read("src/pages/api/support/contact.ts");
  expect(supportContactApi.includes("ApiResult"), "Support contact API must use shared ApiResult envelope");
  expect(supportContactApi.includes("validation_error"), "Support contact API must return validation_error for invalid fields");
}

if (exists("src/components/reviews/ReviewForm.tsx")) {
  const reviewForm = read("src/components/reviews/ReviewForm.tsx");
  for (const fieldName of ["rating", "title", "body", "authorName", "email", "orderId"]) {
    expect(reviewForm.includes(`name="${fieldName}"`), `Review form must use stable field name: ${fieldName}`);
  }
  expect(reviewForm.includes("submitProductReview"), "Review form must submit through reviews API adapter");
  expect(reviewForm.includes("isSubmitting"), "Review form should expose a loading state");
  expect(reviewForm.includes("fieldErrors"), "Review form should expose validation field errors");
}

if (exists("src/components/reviews/ProductReviews.tsx")) {
  const productReviews = read("src/components/reviews/ProductReviews.tsx");
  expect(productReviews.includes("getProductReviews"), "Product reviews module must load through reviews API adapter");
  expect(productReviews.includes("ReviewForm"), "Product reviews module must render the review submission form");
  expect(productReviews.includes("review-shell"), "Product reviews module should use a compact shell instead of leaving a large empty column");
  expect(productReviews.includes("review-summary-card"), "Product reviews empty state should render as a summary card");
  expect(productReviews.includes("reviewGuidance"), "Product reviews empty state should include guidance content to avoid a sparse left column");
}

if (exists("src/pages/api/reviews.ts")) {
  const reviewsApi = read("src/pages/api/reviews.ts");
  expect(reviewsApi.includes("ApiResult"), "Reviews API must use shared ApiResult envelope");
  expect(reviewsApi.includes("validation_error"), "Reviews API must return validation_error for invalid submissions");
}

if (exists("src/pages/api/newsletter/subscribe.ts")) {
  const newsletterSubscribeApi = read("src/pages/api/newsletter/subscribe.ts");
  expect(newsletterSubscribeApi.includes("ApiResult"), "Newsletter subscribe API must use shared ApiResult envelope");
  expect(newsletterSubscribeApi.includes("validation_error"), "Newsletter subscribe API must validate email");
}

if (exists("src/pages/api/newsletter/confirm.ts")) {
  const newsletterConfirmApi = read("src/pages/api/newsletter/confirm.ts");
  expect(newsletterConfirmApi.includes("ApiResult"), "Newsletter confirm API must use shared ApiResult envelope");
}

if (exists("src/pages/api/cart/recovery.ts")) {
  const cartRecoveryApi = read("src/pages/api/cart/recovery.ts");
  expect(cartRecoveryApi.includes("ApiResult"), "Cart recovery API must use shared ApiResult envelope");
  expect(cartRecoveryApi.includes("CartRecoveryToken"), "Cart recovery API must return CartRecoveryToken data");
}

expect(exists("docs/QA_CHECKLIST.md"), "Missing docs/QA_CHECKLIST.md");
if (exists("docs/QA_CHECKLIST.md")) {
  const qaChecklist = read("docs/QA_CHECKLIST.md");
  expect(/Phase 2 Guardrail Audit/.test(qaChecklist), "QA checklist should include a Phase 2 Guardrail Audit section");
  for (const guardrail of ["visible link", "complete customer-facing content", "supporting assets", "backend contract", "full path"]) {
    expect(new RegExp(guardrail, "i").test(qaChecklist), `QA checklist should explicitly audit guardrail: ${guardrail}`);
  }
  expect(/newsletter.+email marketing.+backend subscription endpoint/is.test(qaChecklist), "QA checklist should note future newsletter backend handoff");
  expect(/order tracking.+backend tracking\/support endpoint/is.test(qaChecklist), "QA checklist should note future order tracking/support backend handoff");
  expect(/Phase 6 Support And Trust Checks/.test(qaChecklist), "QA checklist should include Phase 6 Support And Trust Checks");
  expect(/Phase 5 Conversion And Retention Checks/.test(qaChecklist), "QA checklist should include Phase 5 Conversion And Retention Checks");
  for (const topic of ["Desktop", "Mobile", "Account", "Footer", "Search", "Cart", "Motion", "Link destination", "Backend readiness", "Copy scan"]) {
    expect(new RegExp(topic, "i").test(qaChecklist), `QA checklist should include ${topic} checks`);
  }
}

const supportAdapter = read("src/lib/api/support.ts");
expect(supportAdapter.includes("submitReturnRequest"), "Support adapter must expose submitReturnRequest");
expect(supportAdapter.includes("submitSupportRequest"), "Support adapter must expose submitSupportRequest");

const supportContract = read("src/lib/contracts/support.ts");
for (const token of ["ReturnRequest", "SupportRequest", "SupportResponse", "imageUploads"]) {
  expect(supportContract.includes(token), `Support contract missing token: ${token}`);
}

const footerHelpHrefs = new Set((localeJson.footer?.helpLinks ?? []).map((link) => link.href));
for (const href of ["/faq", "/track", "/contact-us", "/shipping-policy", "/returns-refunds", "/care-guide"]) {
  expect(footerHelpHrefs.has(href), `Footer support links must include current route: ${href}`);
}

const reviewsContract = read("src/lib/contracts/reviews.ts");
for (const token of ["ProductReview", "ReviewSubmission", "verifiedPurchase"]) {
  expect(reviewsContract.includes(token), `Reviews contract missing token: ${token}`);
}

if (exists("src/lib/contracts/marketing.ts")) {
  const marketingContract = read("src/lib/contracts/marketing.ts");
  for (const token of ["NewsletterSubscribeRequest", "CartRecoveryToken", "acceptsMarketing", "expiresAt"]) {
    expect(marketingContract.includes(token), `Marketing contract missing token: ${token}`);
  }
}

if (exists("src/lib/api/newsletter.ts")) {
  const newsletterAdapter = read("src/lib/api/newsletter.ts");
  expect(newsletterAdapter.includes("subscribeNewsletter"), "Newsletter adapter must expose subscribeNewsletter");
  expect(newsletterAdapter.includes("confirmNewsletter"), "Newsletter adapter must expose confirmNewsletter");
}

if (exists("src/lib/api/cart-recovery.ts")) {
  const cartRecoveryAdapter = read("src/lib/api/cart-recovery.ts");
  expect(cartRecoveryAdapter.includes("createCartRecovery"), "Cart recovery adapter must expose createCartRecovery");
}

const productDetailForReviews = read("src/pages/products/[slug].tsx");
expect(productDetailForReviews.includes("ProductReviews"), "Product detail page must render ProductReviews");
expect(productDetailForReviews.includes("product-detail__media-column"), "Product detail page should group gallery, material details, and specifications in a media column");
expect(/product-detail__media-column[\s\S]*ProductMediaGallery/.test(productDetailForReviews), "Product detail media column should render the gallery first");
expect(/product-detail__details-column[\s\S]*product-meta-panel[\s\S]*ProductSkuPanel specifications/.test(productDetailForReviews), "Product detail material/specification panels should sit after the purchase panel for mobile ordering");
expect(productDetailForReviews.includes("product-detail__purchase-panel"), "Product detail purchase controls should sit inside a tidy purchase panel");
expect(productDetailForReviews.includes("product-detail__purchase-summary"), "Product detail purchase panel should group price, stock, and primary action near the title");
expect(productDetailForReviews.includes("product-detail__secondary-link"), "Browse collections should be presented as a low-emphasis secondary link");
expect(productDetailForReviews.includes("product-detail__highlights"), "Product detail selling points should render as a compact highlights list");
const productSkuPanel = read("src/components/product/ProductSkuPanel.tsx");
expect(productSkuPanel.includes("visibleSpecifications"), "ProductSkuPanel should filter customer-hidden specification fields");
expect(productSkuPanel.includes('specification.name.toLowerCase() !== "source"'), "ProductSkuPanel should hide internal Source metadata");
const footerForNewsletter = read("src/components/Footer.tsx");
expect(footerForNewsletter.includes("subscribeNewsletter"), "Footer newsletter must submit through newsletter API adapter");
expect(!/Future backend should replace this mock submit with an email subscription endpoint/.test(footerForNewsletter), "Footer newsletter should no longer use component-local fake success logic");
expect(footerForNewsletter.includes("footer-link-group"), "Footer should render mobile-collapsible link groups");
expect(footerForNewsletter.includes("<details"), "Footer link groups should use native disclosure behavior");
const cartDrawerForRecovery = read("src/components/CartDrawer.tsx");
expect(cartDrawerForRecovery.includes("createCartRecovery"), "Cart drawer must use cart recovery adapter for recovery flow");
expect(cartDrawerForRecovery.includes("useBodyScrollLock"), "Cart drawer should lock body scroll while open");
expect(cartDrawerForRecovery.includes("cart-shell--closing") || cartDrawerForRecovery.includes("cart-shell--open"), "Cart drawer should expose shell state classes for motion");

const footerShopHrefs = new Set((localeJson.footer?.shopLinks ?? []).map((link) => link.href));
const footerAboutHrefs = new Set((localeJson.footer?.aboutLinks ?? []).map((link) => link.href));
for (const href of ["/collections/entryway-objects", "/collections/tabletop-vessels", "/collections/scent-glow", "/collections/desk-accents"]) {
  expect(footerShopHrefs.has(href), `Footer shop links must include current collection route: ${href}`);
}
expect(footerAboutHrefs.has("/reviews"), "Footer company/about links must include Reviews route");

const cartDrawer = read("src/components/CartDrawer.tsx");
expect(cartDrawer.includes("freeShippingRemaining"), "Cart drawer should compute free shipping progress");
expect(cartDrawer.includes("commerce.continueShopping"), "Cart drawer should include a localized continue shopping empty-state action");
expect(/future backend.+checkout\/review endpoint/is.test(cartDrawer), "Checkout preview should document future checkout/review backend handoff");

const homePage = read("src/pages/index.tsx");
for (const key of ["home.newArrivalsTitle", "home.giftableTitle"]) {
  expect(homePage.includes(key), `Homepage missing Phase 2E module copy: ${key}`);
}
expect(homePage.includes("ProductRail"), "Homepage should render ProductRail modules");
expect(!homePage.includes("RoomMomentGrid"), "Homepage should not render blank numbered RoomMomentGrid placeholder cards");
for (const removedBlock of ["promise-section", "collection-section", "styling-section", "sections.promise", "sections.categories", "sections.styling", "EditorialFeature"]) {
  expect(!homePage.includes(removedBlock), `Homepage should remove crowded text-card placeholder block: ${removedBlock}`);
}
for (const removedCopy of ["Shop by material", "Room moments", "Little details, finished rooms", "Shop by room moment", "Made for everyday gifting"]) {
  expect(!localeCopy.includes(removedCopy), `Removed homepage placeholder copy should not remain in locale data: ${removedCopy}`);
}
expect(homePage.includes("home-visual-edit"), "Homepage should replace lower text-card blocks with a visual edit section");
expect(homePage.includes("home-visual-edit__gallery"), "Homepage visual edit should use real product imagery rather than text-only cards");

const productCard = read("src/components/ProductCard.tsx");
expect(productCard.includes('variant?: "grid" | "rail"'), "ProductCard should support grid and rail variants");
expect(productCard.includes("product-card--rail"), "ProductCard should render a compact rail class");
expect(productCard.includes("product-card__content"), "ProductCard should group title and summary in a fixed content area for alignment");
expect(productCard.includes("product-card__summary"), "ProductCard should expose a summary class for line clamping");
expect(productCard.includes("priority = false"), "ProductCard should default image priority to false");
expect(productCard.includes("product-card__added"), "ProductCard should provide a short add-to-bag success state");

const productRail = read("src/components/ProductRail.tsx");
expect(productRail.includes("product-rail__viewport"), "ProductRail should render a viewport wrapper for automatic motion");
expect(productRail.includes("product-rail__track"), "ProductRail should render a duplicated track for natural continuous scrolling");
expect(productRail.includes("aria-hidden=\"true\""), "ProductRail duplicated items should be hidden from assistive tech");
expect(productRail.includes("Reveal"), "ProductRail section heading should use scroll-aware Reveal instead of immediate mount animation");

const storefrontStyles = read("src/styles/globals.css");
expect(exists("src/components/Reveal.tsx"), "Missing lightweight Reveal component");
if (exists("src/components/Reveal.tsx")) {
  const revealComponent = read("src/components/Reveal.tsx");
  for (const token of ["IntersectionObserver", "motion-reveal", "is-visible", "delay", "as"]) {
    expect(revealComponent.includes(token), `Reveal component missing token: ${token}`);
  }
}
for (const token of ["product-rail-marquee", ".product-rail__track", "animation-play-state: paused", "scrollbar-width: none", ".home-visual-edit", ".home-visual-edit__gallery"]) {
  expect(storefrontStyles.includes(token), `Product rail styles missing automatic scrolling/alignment token: ${token}`);
}
for (const token of [
  ".product-grid--catalog",
  "grid-template-columns: repeat(4, minmax(0, 1fr))",
  ".page-hero--collection h1",
  "font-size: clamp(40px, 5vw, 72px)",
  "grid-template-columns: minmax(320px, 0.88fr) minmax(360px, 0.72fr)",
  "min-height: clamp(320px, 36vw, 500px)",
  "max-width: 560px",
  ".product-detail__media-column",
  "align-items: start",
  ".product-detail__purchase-panel",
  ".product-detail__highlights",
  "position: sticky",
  ".review-shell",
  ".review-summary-card",
  ".review-form-panel",
  ".review-guidance"
]) {
  expect(storefrontStyles.includes(token), `Product/catalog pages should use compact scaled styling token: ${token}`);
}
for (const token of [
  ".motion-reveal",
  ".motion-reveal.is-visible",
  "height: 100%",
  "grid-template-columns: minmax(0, 1fr) auto",
  ".product-card__actions",
  "grid-auto-columns: 44px",
  ".product-card__title",
  "-webkit-line-clamp: 2",
  ".bag-button--bump",
  ".footer-link-group",
  ".product-detail__purchase-summary",
  ".product-detail__secondary-link",
  ".overlay--visible"
]) {
  expect(storefrontStyles.includes(token), `Layout/motion upgrade styles missing token: ${token}`);
}
expect(!storefrontStyles.includes("grid-template-columns: repeat(5, minmax(0, 1fr))"), "Catalog grid should no longer use five desktop columns");
for (const oversizedProductToken of ["min-height: 680px", "font-size: clamp(52px, 6vw, 92px)"]) {
  expect(!storefrontStyles.includes(oversizedProductToken), `Product detail page should not keep oversized styling token: ${oversizedProductToken}`);
}

expect(collectionPage.includes("collection-feature-strip"), "Collection page should render a featured product strip");
expect(collectionPage.includes("collection.depth"), "Collection page should render localized material notes");
expect(!collectionPage.includes("RoomMomentGrid"), "Collection page should not render blank numbered RoomMomentGrid placeholder cards");
for (const slug of ["entryway-objects", "tabletop-vessels", "scent-glow", "desk-accents"]) {
  expect(localeJson.collection?.depth?.[slug]?.materialBody, `Missing collection material notes for ${slug}`);
  expect(localeJson.collection?.depth?.[slug]?.roomMomentBody, `Missing collection room moment body for ${slug}`);
}

if (exists("tmp/signature-storefront-qa.mjs")) {
  const playwrightQa = read("tmp/signature-storefront-qa.mjs");
  expect(playwrightQa.includes("page.on(\"response\""), "Playwright QA should fail on 400/500 network responses");
  expect(playwrightQa.includes("status() >= 400"), "Playwright QA should collect 400/500 resource responses");
  expect(playwrightQa.includes("account-page.png"), "Playwright QA should capture an account page screenshot");
  expect(playwrightQa.includes("mobile-home.png"), "Playwright QA should capture a mobile home screenshot");
  expect(playwrightQa.includes("desktop-home.png"), "Playwright QA should capture a desktop home screenshot");
  expect(playwrightQa.includes("expanded-footer.png"), "Playwright QA should capture an expanded footer screenshot");
  expect(playwrightQa.includes("search-results.png"), "Playwright QA should capture a search results screenshot");
  expect(playwrightQa.includes("cart-state.png"), "Playwright QA should capture a cart state screenshot");
  expect(playwrightQa.includes("Enter an email address.") && playwrightQa.includes("Enter a password."), "Playwright QA should validate account form empty states");
  expect(playwrightQa.includes("footerHrefs"), "Playwright QA should navigate footer links");
  expect(playwrightQa.includes("Price low to high") && playwrightQa.includes("Price high to low"), "Playwright QA should cover collection sorting");
  expect(playwrightQa.includes("console error") && playwrightQa.includes("pageerror"), "Playwright QA should collect console and page errors");
}

if (failures.length > 0) {
  console.error("Storefront validation failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("Storefront validation passed");
