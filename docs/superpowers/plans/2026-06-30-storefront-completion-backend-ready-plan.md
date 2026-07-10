# Storefront Completion Backend-Ready Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the missing independent-store functionality for Verdant & Co. in phased, backend-ready increments, starting with customer registration and email verification, then checkout, order/account self-service, product variants/import workflows, marketing, support, and SEO content.

**Architecture:** Every frontend page must be built against explicit backend contracts before UI is wired. UI components may use mock API routes during this project, but the mock must share the same request/response shape that a future backend will implement. No frontend-only form, account, checkout, order, import, review, wishlist, discount, or support workflow may be shipped without a stable type, API adapter, validation path, and documented backend handoff.

**Tech Stack:** Next.js Pages Router, React 19, TypeScript strict mode, next-i18next, local mock data in `src/lib`, API routes under `src/pages/api`, Playwright for rendered QA, `npm run typecheck`, `npm run test:storefront`, and `npm run build`.

## Execution Status Snapshot (2026-06-30)

| Phase | Status | Migration note |
| --- | --- | --- |
| Phase 0: Contract Foundation And API Adapter Layer | Complete | Shared contracts, API adapters, validation coverage, and QA documentation foundation are in place. |
| Phase 1: Customer Registration, Login, Email Verification, And Account Dashboard | Complete | Account auth routes, mock APIs, forms, verification, dashboard entry, and rendered QA are complete. |
| Phase 2: Cart Page And Checkout Flow | Pending | Next recommended phase. Build cart page, checkout steps, shipping/payment contracts, review, and order confirmation. |
| Phase 3: Product Variant/SKU Model And Admin Import Preparation | Pending | Required before Phase 8. Add SKU/variant/specification contracts, mock data, product UI wiring, and admin import foundation. |
| Phase 4: Customer Order Center, Addresses, Wishlist, And Tracking Upgrade | Pending | Extend account self-service after checkout/order foundations are available. |
| Phase 5: Reviews, Newsletter Confirmation, Gift Card, Sale, And Cart Recovery | Complete | Marketing and conversion workflows are implemented with backend-ready contracts and mock APIs. |
| Phase 6: Returns, Support, Policies, And Trust Pages | Complete | Support and policy content routes, forms, contracts, and navigation coverage are implemented. |
| Phase 7: Journal, Materials, Lookbook, And SEO Content Routes | Complete | Editorial, material, lookbook, and SEO content routes are implemented and verified. |
| Phase 8: Admin Import Workflow Hardening | Pending, blocked by Phase 3 | Do not start before Phase 3 creates the product import and SKU/variant foundations. |

**Recommended continuation for the next chat:** Phase 2, then Phase 3, Phase 4, and Phase 8. Phase 8 depends on Phase 3 admin/product import foundations.

---

## Non-Negotiable Backend-Readiness Rules

- [ ] Every new frontend workflow starts by defining shared TypeScript contracts in `src/lib/types.ts` or a new focused file under `src/lib/contracts/`.
- [ ] Every form submits through an adapter in `src/lib/api/`, never through component-local fake success logic.
- [ ] Every mock API route under `src/pages/api/` must use the same request and response shape expected from the future backend.
- [ ] Every user-facing form must have stable field names, validation states, loading state, success state, error state, and a clear backend handoff comment.
- [ ] Every new route must be linked from a logical navigation surface or intentionally documented as an internal/admin route.
- [ ] Every phase must update `scripts/validate-storefront.mjs` and `docs/QA_CHECKLIST.md` before implementation is considered complete.
- [ ] Every phase must pass `npm run typecheck`, `npm run test:storefront`, and a rendered Playwright check on desktop plus mobile.

## Existing Baseline

Current routes already exist:

- `/en`
- `/en/collections/[slug]`
- `/en/products/[slug]`
- `/en/account`
- `/en/order-tracking`
- `/en/faq`
- `/en/shipping-returns`
- `/en/gift-wrapping`
- `/en/care-guide`
- `/en/about`
- `/en/privacy-policy`
- `/en/terms`
- `/en/accessibility`
- `/en/payment-methods`

Current important files:

- `src/components/Header.tsx`
- `src/components/Footer.tsx`
- `src/components/CartDrawer.tsx`
- `src/components/SearchOverlay.tsx`
- `src/components/AccountForm.tsx`
- `src/components/AccountPreview.tsx`
- `src/lib/types.ts`
- `src/lib/catalog.ts`
- `src/lib/mock-data.ts`
- `src/context/CartContext.tsx`
- `src/pages/api/products.ts`
- `src/pages/api/categories.ts`
- `src/pages/api/cart/quote.ts`
- `public/locales/en/common.json`
- `scripts/validate-storefront.mjs`

## Phase 0: Contract Foundation And API Adapter Layer

**Purpose:** Create the foundation that forces all future frontend work to respect backend development.

**Files:**

- Create `src/lib/contracts/auth.ts`
- Create `src/lib/contracts/customer.ts`
- Create `src/lib/contracts/checkout.ts`
- Create `src/lib/contracts/orders.ts`
- Create `src/lib/contracts/product-import.ts`
- Create `src/lib/contracts/reviews.ts`
- Create `src/lib/contracts/support.ts`
- Create `src/lib/api/client.ts`
- Create `src/lib/api/auth.ts`
- Create `src/lib/api/customer.ts`
- Create `src/lib/api/checkout.ts`
- Create `src/lib/api/orders.ts`
- Create `src/lib/api/product-import.ts`
- Create `src/lib/api/reviews.ts`
- Create `src/lib/api/support.ts`
- Modify `src/lib/types.ts`
- Modify `scripts/validate-storefront.mjs`
- Modify `docs/QA_CHECKLIST.md`

**Implementation steps:**

- [ ] Define a generic API envelope:

```ts
export type ApiSuccess<T> = { ok: true; data: T };
export type ApiFailure = {
  ok: false;
  error: {
    code:
      | "validation_error"
      | "unauthorized"
      | "not_found"
      | "conflict"
      | "rate_limited"
      | "expired"
      | "server_error";
    message: string;
    fieldErrors?: Record<string, string>;
  };
};
export type ApiResult<T> = ApiSuccess<T> | ApiFailure;
```

- [ ] Add a `requestJson<T>()` helper in `src/lib/api/client.ts` that sends JSON, returns `ApiResult<T>`, and converts thrown network failures into `server_error`.
- [ ] Add validation in `scripts/validate-storefront.mjs` that fails if new account, checkout, order, review, support, or import components call `fetch` directly instead of using `src/lib/api/`.
- [ ] Add a QA checklist section titled `Backend Contract Gate` that requires contract, adapter, mock API, UI state, and rendered validation for each phase.

**Acceptance checks:**

- [ ] `npm run typecheck` passes.
- [ ] `npm run test:storefront` passes.
- [ ] Validation script confirms the backend contract files exist.

## Phase 1: Customer Registration, Email Verification, Login, And Account Home

**Purpose:** Replace the current `/en/account` preview with a real backend-ready account entry flow.

**Routes and pages:**

- `/en/account`
- `/en/account/login`
- `/en/account/register`
- `/en/account/verify`
- `/en/account/forgot-password`
- `/en/account/dashboard`

**Files:**

- Create `src/pages/account/login.tsx`
- Create `src/pages/account/register.tsx`
- Create `src/pages/account/verify.tsx`
- Create `src/pages/account/forgot-password.tsx`
- Create `src/pages/account/dashboard.tsx`
- Create `src/components/account/AuthShell.tsx`
- Create `src/components/account/LoginForm.tsx`
- Create `src/components/account/RegisterForm.tsx`
- Create `src/components/account/VerificationCodeForm.tsx`
- Create `src/components/account/ForgotPasswordForm.tsx`
- Create `src/components/account/AccountDashboard.tsx`
- Create `src/pages/api/auth/request-code.ts`
- Create `src/pages/api/auth/verify-code.ts`
- Create `src/pages/api/auth/register.ts`
- Create `src/pages/api/auth/login.ts`
- Create `src/pages/api/auth/logout.ts`
- Create `src/pages/api/auth/me.ts`
- Modify `src/pages/account.tsx`
- Modify `src/components/Header.tsx`
- Modify `public/locales/en/common.json`
- Modify `scripts/validate-storefront.mjs`
- Modify `docs/QA_CHECKLIST.md`

**Backend contracts:**

- [ ] `RequestVerificationCodeRequest`: `{ email: string; intent: "login" | "register" | "password_reset" }`
- [ ] `RequestVerificationCodeResponse`: `{ email: string; expiresInSeconds: number; resendAvailableInSeconds: number }`
- [ ] `VerifyCodeRequest`: `{ email: string; code: string; intent: "login" | "register" | "password_reset" }`
- [ ] `VerifyCodeResponse`: `{ verified: true; customer?: CustomerSession }`
- [ ] `RegisterCustomerRequest`: `{ email: string; firstName: string; lastName: string; acceptsMarketing: boolean; verificationToken: string }`
- [ ] `LoginCustomerRequest`: `{ email: string; verificationToken: string }`
- [ ] `CustomerSession`: `{ customerId: string; email: string; firstName: string; lastName: string; acceptsMarketing: boolean }`

**Implementation steps:**

- [ ] Write failing validation checks that require all six account routes and auth API routes.
- [ ] Create auth contracts before building UI.
- [ ] Create API adapters in `src/lib/api/auth.ts`: `requestVerificationCode`, `verifyCode`, `registerCustomer`, `loginCustomer`, `logoutCustomer`, `getCurrentCustomer`.
- [ ] Implement mock API routes using in-memory behavior suitable for development:
  - verification code accepts `123456`;
  - invalid code returns `validation_error`;
  - expired code scenario can be triggered by code `000000`;
  - known email conflict can be triggered by `exists@example.com`.
- [ ] Rework `/en/account` into an account landing page that routes users to login/register and explains account benefits.
- [ ] Build `/en/account/register` with email, first name, last name, marketing consent, and submit-to-code flow.
- [ ] Build `/en/account/verify` with 6-digit code input, resend button, countdown text, change-email link, loading state, expired state, and error state.
- [ ] Build `/en/account/login` with email-only code request and verification route handoff.
- [ ] Build `/en/account/forgot-password` only if password login remains in copy; otherwise make this page explain that email code login is used and route back to `/en/account/login`.
- [ ] Build `/en/account/dashboard` with backend-ready empty states for recent orders, addresses, wishlist, and support.
- [ ] Update Header account link to route to `/en/account`.
- [ ] Update locale copy under `account`, `auth`, and `customer`.

**Rendered QA:**

- [ ] Mobile: open `/en/account/register`, submit empty form, see field errors.
- [ ] Mobile: fill valid registration fields, submit, land on `/en/account/verify`.
- [ ] Mobile: enter `123456`, land on `/en/account/dashboard`.
- [ ] Desktop: login email flow requests a code and verifies with `123456`.
- [ ] Desktop: code `000000` shows expired-code messaging.
- [ ] Desktop and mobile: no console errors, no clipped buttons, no horizontal overflow.

## Phase 2: Cart Page, Checkout, Shipping, Payment Review, And Confirmation

**Purpose:** Convert the current cart drawer preview into a backend-ready purchase flow.

**Routes and pages:**

- `/en/cart`
- `/en/checkout`
- `/en/checkout/shipping`
- `/en/checkout/payment`
- `/en/checkout/review`
- `/en/order-confirmation/[orderId]`

**Files:**

- Create `src/pages/cart.tsx`
- Create `src/pages/checkout/index.tsx`
- Create `src/pages/checkout/shipping.tsx`
- Create `src/pages/checkout/payment.tsx`
- Create `src/pages/checkout/review.tsx`
- Create `src/pages/order-confirmation/[orderId].tsx`
- Create `src/components/checkout/CheckoutShell.tsx`
- Create `src/components/checkout/ContactStep.tsx`
- Create `src/components/checkout/ShippingAddressForm.tsx`
- Create `src/components/checkout/ShippingMethodSelector.tsx`
- Create `src/components/checkout/PaymentMethodPreview.tsx`
- Create `src/components/checkout/DiscountCodeForm.tsx`
- Create `src/components/checkout/OrderSummary.tsx`
- Create `src/components/cart/CartPageView.tsx`
- Create `src/pages/api/checkout/create-draft.ts`
- Create `src/pages/api/checkout/shipping-rates.ts`
- Create `src/pages/api/checkout/apply-discount.ts`
- Create `src/pages/api/checkout/review.ts`
- Create `src/pages/api/checkout/place-order.ts`
- Modify `src/components/CartDrawer.tsx`
- Modify `src/context/CartContext.tsx`
- Modify `src/lib/contracts/checkout.ts`
- Modify `src/lib/api/checkout.ts`
- Modify `public/locales/en/common.json`
- Modify `scripts/validate-storefront.mjs`
- Modify `docs/QA_CHECKLIST.md`

**Backend contracts:**

- [ ] `CheckoutDraft`: cart lines, contact email, shipping address, shipping method, discount, tax, total, status.
- [ ] `ShippingAddress`: first name, last name, address1, address2, city, state, postal code, country, phone.
- [ ] `ShippingRate`: id, label, price, estimatedDelivery, carrier.
- [ ] `DiscountCodeResult`: accepted/denied state with reason.
- [ ] `PlaceOrderResponse`: order id, confirmation number, email, totals.

**Implementation steps:**

- [ ] Create checkout API contracts and adapters before UI.
- [ ] Create a full `/en/cart` page that mirrors cart drawer functionality and includes checkout CTA.
- [ ] Change cart drawer `Review selection` button to link to `/en/cart` or `/en/checkout`.
- [ ] Implement checkout contact and address forms with stable field names.
- [ ] Implement shipping rates mock API:
  - free standard shipping when subtotal is over `$120`;
  - flat standard rate otherwise;
  - express rate always available.
- [ ] Implement discount mock API:
  - `WELCOME10` returns 10% off;
  - `EXPIRED` returns expired error;
  - unknown code returns invalid error.
- [ ] Implement payment preview that displays supported payment methods without collecting card data until a payment provider is integrated.
- [ ] Implement review page that shows final address, items, tax, shipping, discounts, and total.
- [ ] Implement order confirmation page with order number, next steps, account prompt, and order tracking link.

**Rendered QA:**

- [ ] Add item from product page, open cart page, quantity updates persist.
- [ ] Checkout empty cart redirects or blocks with clear empty-cart state.
- [ ] Shipping form validates missing fields.
- [ ] Applying `WELCOME10` changes totals.
- [ ] Applying `EXPIRED` shows a clear error.
- [ ] Place order creates `/en/order-confirmation/[orderId]`.

## Phase 3: Product SKU, Variant Model, And AliExpress Import Preparation

**Purpose:** Prepare product pages and data structures for sample images, SKU, specs, variants, and later AliExpress import workflows.

**Routes and pages:**

- Existing `/en/products/[slug]`
- Existing `/en/collections/[slug]`
- Internal `/en/admin/import-products`
- Internal `/en/admin/products`
- Internal `/en/admin/products/[id]/edit`
- Internal `/en/admin/import-history`

**Files:**

- Create `src/lib/contracts/product.ts`
- Create `src/lib/contracts/product-import.ts`
- Create `src/lib/api/product-import.ts`
- Create `src/components/product/ProductVariantSelector.tsx`
- Create `src/components/product/ProductSkuPanel.tsx`
- Create `src/components/product/ProductMediaGallery.tsx`
- Create `src/components/admin/AdminShell.tsx`
- Create `src/components/admin/ProductImportForm.tsx`
- Create `src/components/admin/ProductImportPreview.tsx`
- Create `src/components/admin/ProductEditForm.tsx`
- Create `src/pages/admin/import-products.tsx`
- Create `src/pages/admin/products/index.tsx`
- Create `src/pages/admin/products/[id]/edit.tsx`
- Create `src/pages/admin/import-history.tsx`
- Create `src/pages/api/admin/import-products/preview.ts`
- Create `src/pages/api/admin/import-products/commit.ts`
- Create `src/pages/api/admin/products.ts`
- Create `src/pages/api/admin/products/[id].ts`
- Modify `src/lib/types.ts`
- Modify `src/lib/mock-data.ts`
- Modify `src/lib/catalog.ts`
- Modify `src/pages/products/[slug].tsx`
- Modify `public/locales/en/common.json`
- Modify `docs/ALIEXPRESS_CRAWLER.md`

**Backend contracts:**

- [ ] `ProductVariant`: id, sku, optionValues, price, compareAtPrice, inventoryQuantity, image, barcode.
- [ ] `ProductOption`: name, values.
- [ ] `ProductSpec`: name, value, group.
- [ ] `ImportedProductDraft`: sourceUrl, title, description, images, options, variants, specs, sourceSku, importStatus.
- [ ] `ImportPreviewResponse`: normalized draft, warnings, duplicateCandidates.

**Implementation steps:**

- [ ] Extend product data model with SKU, options, variants, specs, gallery images, inventory status, and source metadata.
- [ ] Add `ProductVariantSelector` that updates selected variant and add-to-cart payload.
- [ ] Update cart item contract to include `variantId`, `sku`, selected options, and variant price.
- [ ] Update product detail page to show gallery, SKU/specs, selected options, stock state, and variant-specific image/price.
- [ ] Create admin import preview page that accepts AliExpress product URL and displays normalized sample images, SKU, specs, options, variants, and warnings.
- [ ] Create admin product edit page for manual copy polishing before publishing imported products.
- [ ] Keep admin routes clearly marked as internal and mock-protected until real authentication exists.

**Rendered QA:**

- [ ] Product with multiple variants updates SKU and price when option changes.
- [ ] Add-to-cart records the selected variant.
- [ ] Import preview shows source URL, images, SKU/specs/options/variants.
- [ ] Import warning appears for missing images, missing SKU, duplicate SKU, and missing option names.

## Phase 4: Customer Order Center, Addresses, Wishlist, And Order Tracking Upgrade

**Purpose:** Complete customer self-service around account, orders, addresses, wishlist, and tracking.

**Routes and pages:**

- `/en/account/orders`
- `/en/account/orders/[orderId]`
- `/en/account/addresses`
- `/en/account/wishlist`
- Existing `/en/order-tracking`
- Optional short route `/en/track`

**Files:**

- Create `src/pages/account/orders/index.tsx`
- Create `src/pages/account/orders/[orderId].tsx`
- Create `src/pages/account/addresses.tsx`
- Create `src/pages/account/wishlist.tsx`
- Create `src/pages/track.tsx`
- Create `src/components/account/OrderList.tsx`
- Create `src/components/account/OrderDetail.tsx`
- Create `src/components/account/AddressBook.tsx`
- Create `src/components/account/WishlistGrid.tsx`
- Create `src/pages/api/account/orders.ts`
- Create `src/pages/api/account/orders/[orderId].ts`
- Create `src/pages/api/account/addresses.ts`
- Create `src/pages/api/account/wishlist.ts`
- Modify `src/pages/order-tracking.tsx`
- Modify `src/lib/contracts/customer.ts`
- Modify `src/lib/contracts/orders.ts`
- Modify `src/lib/api/customer.ts`
- Modify `src/lib/api/orders.ts`
- Modify `public/locales/en/common.json`

**Backend contracts:**

- [ ] `CustomerOrderSummary`: order id, date, status, total, item count, fulfillment status.
- [ ] `CustomerOrderDetail`: lines, shipping address, billing summary, tracking events, support actions.
- [ ] `CustomerAddress`: id, name, address fields, phone, isDefault.
- [ ] `WishlistItem`: product id, variant id, addedAt.
- [ ] `TrackingLookupRequest`: email, orderNumber.

**Implementation steps:**

- [ ] Build account order list and order detail pages with authenticated empty states.
- [ ] Build address book with add/edit/delete/default actions through API adapters.
- [ ] Build wishlist and add wishlist buttons to product cards/product detail.
- [ ] Upgrade order tracking to call `src/lib/api/orders.ts` instead of local preview success.
- [ ] Add `/en/track` as a short alias page that renders the same order tracking component.

**Rendered QA:**

- [ ] Account dashboard links to orders, addresses, and wishlist.
- [ ] Address form validates required fields.
- [ ] Wishlist add/remove updates visible state.
- [ ] Order tracking success displays mocked tracking events.

## Phase 5: Reviews, Promotions, Newsletter Confirmation, Abandoned Cart, Sale, And Gift Card

**Purpose:** Add conversion and retention features expected from a mature independent store.

**Routes and pages:**

- `/en/reviews`
- Product-page review module under `/en/products/[slug]`
- `/en/newsletter/confirm`
- `/en/gift-card`
- `/en/collections/sale`

**Files:**

- Create `src/components/reviews/ProductReviews.tsx`
- Create `src/components/reviews/ReviewForm.tsx`
- Create `src/pages/reviews.tsx`
- Create `src/pages/newsletter/confirm.tsx`
- Create `src/pages/gift-card.tsx`
- Create `src/pages/collections/sale.tsx`
- Create `src/pages/api/reviews.ts`
- Create `src/pages/api/newsletter/subscribe.ts`
- Create `src/pages/api/newsletter/confirm.ts`
- Create `src/pages/api/cart/recovery.ts`
- Modify `src/pages/products/[slug].tsx`
- Modify `src/components/Footer.tsx`
- Modify `src/components/CartDrawer.tsx`
- Modify `src/lib/contracts/reviews.ts`
- Modify `src/lib/api/reviews.ts`
- Modify `public/locales/en/common.json`

**Backend contracts:**

- [ ] `ProductReview`: id, productId, rating, title, body, authorName, imageUrls, createdAt, verifiedPurchase.
- [ ] `ReviewSubmission`: productId, orderId optional, rating, title, body, authorName, email.
- [ ] `NewsletterSubscribeRequest`: email, source, acceptsMarketing.
- [ ] `CartRecoveryToken`: token, cart lines, expiresAt.

**Implementation steps:**

- [ ] Add product review list and empty state.
- [ ] Add review submission form with backend-ready validation.
- [ ] Add newsletter confirmation page and API flow.
- [ ] Add cart recovery contract and recovery endpoint mock.
- [ ] Add gift card and sale landing pages with customer-readable copy.

**Rendered QA:**

- [ ] Product page shows review summary.
- [ ] Review form validates rating and body.
- [ ] Newsletter submit routes or links to confirmation state.
- [ ] Sale collection renders discounted products or a clear empty sale state.

## Phase 6: Returns, Customer Support, Policies, And Trust Pages

**Purpose:** Add self-service support and trust pages required for paid traffic and customer confidence.

**Routes and pages:**

- `/en/returns`
- `/en/contact-support`
- `/en/shipping-policy`
- `/en/return-policy`
- `/en/size-guide`
- `/en/dimensions-guide`

**Files:**

- Create `src/pages/returns.tsx`
- Create `src/pages/contact-support.tsx`
- Create `src/pages/shipping-policy.tsx`
- Create `src/pages/return-policy.tsx`
- Create `src/pages/size-guide.tsx`
- Create `src/pages/dimensions-guide.tsx`
- Create `src/components/support/ReturnRequestForm.tsx`
- Create `src/components/support/SupportRequestForm.tsx`
- Create `src/pages/api/support/return-request.ts`
- Create `src/pages/api/support/contact.ts`
- Modify `src/components/Footer.tsx`
- Modify `src/lib/contracts/support.ts`
- Modify `src/lib/api/support.ts`
- Modify `public/locales/en/common.json`

**Backend contracts:**

- [ ] `ReturnRequest`: order number, email, line items, reason, notes, image upload metadata.
- [ ] `SupportRequest`: topic, name, email, order number optional, message.
- [ ] `SupportResponse`: request id, status, next steps.

**Implementation steps:**

- [ ] Add formal shipping and return policy pages with structured sections.
- [ ] Add return request form with order number, email, reason, selected item, and image upload metadata fields.
- [ ] Add support contact form for product, order, accessibility, and wholesale questions.
- [ ] Add dimensions guide for home accents, including scale examples and measurement tips.
- [ ] Link support pages from footer support column.

**Rendered QA:**

- [ ] Empty return request form shows errors.
- [ ] Valid support request shows request id and next steps.
- [ ] Footer links route to support pages.
- [ ] Mobile support forms have no clipped text or horizontal overflow.

## Phase 7: SEO Content, Materials, Journal, And Lookbook

**Purpose:** Expand organic content for home decor SEO and improve brand trust.

**Routes and pages:**

- `/en/journal`
- `/en/journal/[slug]`
- `/en/materials`
- `/en/lookbook`

**Files:**

- Create `src/pages/journal/index.tsx`
- Create `src/pages/journal/[slug].tsx`
- Create `src/pages/materials.tsx`
- Create `src/pages/lookbook.tsx`
- Create `src/components/content/ArticleCard.tsx`
- Create `src/components/content/ArticlePage.tsx`
- Create `src/components/content/LookbookGrid.tsx`
- Create `src/lib/content.ts`
- Modify `public/locales/en/common.json`
- Modify `src/components/Footer.tsx`
- Modify `src/components/Header.tsx`

**Backend/content contracts:**

- [ ] `Article`: slug, title, excerpt, body sections, hero image, tags, publishedAt, seo title, seo description.
- [ ] `LookbookEntry`: title, room, image, linked products, styling note.
- [ ] `MaterialGuide`: material, care, durability, best uses, related products.

**Implementation steps:**

- [ ] Create content data access in `src/lib/content.ts`.
- [ ] Build journal index and article detail pages.
- [ ] Build materials guide with ceramic, brass, stone, glass, linen, and wood.
- [ ] Build lookbook page with room moments and linked products.
- [ ] Add footer links to journal, materials, and lookbook only after pages exist.

**Rendered QA:**

- [ ] Journal index links to article detail.
- [ ] Article pages render title, hero, sections, and related products.
- [ ] Materials page links to relevant collections/products.
- [ ] Lookbook page works on mobile without image overlap.

## Phase 8: Admin Import Workflow Hardening

**Purpose:** Make the AliExpress/product import workflow practical for real catalog operations.

**Routes and pages:**

- `/en/admin/import-products`
- `/en/admin/import-history`
- `/en/admin/products`
- `/en/admin/products/[id]/edit`

**Files:**

- Modify `src/components/admin/ProductImportForm.tsx`
- Modify `src/components/admin/ProductImportPreview.tsx`
- Modify `src/components/admin/ProductEditForm.tsx`
- Create `src/components/admin/ImportWarningList.tsx`
- Create `src/components/admin/VariantMatrixEditor.tsx`
- Create `src/components/admin/ProductImageManager.tsx`
- Modify `src/pages/api/admin/import-products/preview.ts`
- Modify `src/pages/api/admin/import-products/commit.ts`
- Modify `src/pages/api/admin/products.ts`
- Modify `src/pages/api/admin/products/[id].ts`
- Modify `docs/ALIEXPRESS_CRAWLER.md`
- Modify `data/` import fixtures if present.

**Backend contracts:**

- [ ] `ImportJob`: id, source, sourceUrl, status, startedAt, finishedAt, importedProductId, warnings.
- [ ] `ImportWarning`: code, message, field, severity.
- [ ] `ProductDraftStatus`: draft, needs_review, ready_to_publish, published, rejected.

**Implementation steps:**

- [ ] Add import history with job status.
- [ ] Add duplicate SKU and duplicate image detection warnings.
- [ ] Add variant matrix editor for option combinations.
- [ ] Add image manager for sample image ordering and alt text.
- [ ] Add publish readiness checklist before imported products can become visible.

**Rendered QA:**

- [ ] Import URL preview displays normalized variants.
- [ ] Missing SKU blocks publish readiness.
- [ ] Product edit can save draft changes.
- [ ] Import history shows success and failure rows.

## Cross-Phase Acceptance Gate

Before any phase is considered complete:

- [ ] `npm run typecheck` exits 0.
- [ ] `npm run test:storefront` exits 0.
- [ ] `npm run build` exits 0.
- [ ] Playwright desktop flow passes for the phase's primary route.
- [ ] Playwright mobile 390px flow passes for the phase's primary route.
- [ ] New routes have localized copy in `public/locales/en/common.json`.
- [ ] New links do not point to `#`, blank pages, stale routes, or deleted routes.
- [ ] Forms expose loading, error, success, and disabled states.
- [ ] API adapters exist for every backend-facing interaction.
- [ ] Mock API routes return the same envelope as future backend routes.
- [ ] QA checklist and validation script are updated with the phase's requirements.

## Recommended Execution Order

1. Phase 0: Contract foundation.
2. Phase 1: Customer registration and email verification.
3. Phase 2: Cart page and checkout flow.
4. Phase 3: Product variants and import preparation.
5. Phase 4: Account order center and wishlist.
6. Phase 6: Returns and support pages.
7. Phase 5: Reviews, promotions, newsletter confirmation, gift card, sale.
8. Phase 7: Journal, materials, lookbook.
9. Phase 8: Admin import hardening.

The order intentionally puts backend contracts, identity, checkout, product variants, and orders before marketing/content expansion. This keeps frontend work aligned with future backend implementation and prevents throwaway pages.
