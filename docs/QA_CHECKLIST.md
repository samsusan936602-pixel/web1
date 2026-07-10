# Storefront QA Checklist

## Backend Contract Gate

- Every new workflow starts with a shared TypeScript contract in `src/lib/types.ts` or `src/lib/contracts/`.
- Every frontend form or backend-facing interaction submits through `src/lib/api/`; related UI files must not call `fetch` directly.
- Every mock or future API route must return the shared `ApiResult<T>` envelope with stable success and error shapes.
- Every user-facing form exposes stable field names, validation states, loading or disabled behavior, success state, error state, and a backend handoff comment before release.
- Every phase updates this checklist and `scripts/validate-storefront.mjs` before implementation is considered complete.
- Rendered QA must cover desktop and 390px mobile, with no console errors, clipped controls, or horizontal overflow.

## Phase 8 Admin Import Hardening Checks

- Import history at `/en/admin/import-history` shows success and failure rows with job status, source URL, warning count, and stable `ImportJob` data.
- Import preview detects missing images, missing SKU, duplicate SKU, duplicate image, and missing option name warnings before commit.
- Product edit at `/en/admin/products/[id]/edit` includes a variant matrix editor for SKU, price, inventory, and selected option combinations.
- Product edit includes an image manager for sample image ordering and alt text preparation.
- Publish readiness blocks when any variant SKU is missing and shows a customer-invisible admin checklist before publish.

## Phase 4 Account Self-Service Checks

- Account dashboard links to `/en/account/orders`, `/en/account/addresses`, `/en/account/wishlist`, and support.
- `/en/account/orders` loads order summaries through `src/lib/api/orders.ts` and displays status, fulfillment state, totals, and detail links.
- `/en/account/orders/[orderId]` loads order detail through the orders adapter and renders line items, billing summary, delivery address, tracking events, and support actions.
- `/en/account/addresses` uses stable address fields, validates required fields, shows loading/error/success states, and saves through `src/lib/api/customer.ts`.
- `/en/account/wishlist` loads and updates wishlist items through the customer adapter, including product and variant identifiers.
- `/en/order-tracking` and `/en/track` submit stable `email` and `orderNumber` fields through `lookupTracking` and render mocked tracking events.

## Phase 3 Product Variant And Import Preparation Checks

- Product contracts define SKU, options, variants, specs, inventory quantity, barcode, gallery images, and source metadata for future catalog backend integration.
- Product detail pages render a media gallery, variant selector, SKU/stock panel, specifications, and variant-specific price/image.
- Add-to-cart records `variantId`, `sku`, selected options, image, and unit price in the cart payload.
- Admin import preview at `/en/admin/import-products` accepts an AliExpress URL through `ProductImportForm`, calls the product import adapter, and displays normalized images, SKU, specs, options, variants, warnings, and duplicate candidates.
- Admin product list and edit routes are clearly marked internal and mock-protected until staff authentication exists.
- `docs/ALIEXPRESS_CRAWLER.md` documents how crawler output maps into import preview, draft editing, warnings, and publish readiness.

## Phase 7 Content Checks

- Journal index at `/en/journal` lists authored article cards with local images, article dates, excerpts, and links to detail pages.
- Journal article routes render title, hero media, body sections, SEO title/description, and related product links from `src/lib/content.ts`.
- Materials page at `/en/materials` covers ceramic, brass, stone, glass, linen, and wood with care, durability, best-use notes, and product links.
- Lookbook page at `/en/lookbook` renders room moments with local imagery, styling notes, and linked products.
- Header and footer links route to Journal, Materials, and Lookbook only after the pages exist.
- Public navigation and page-level UI copy is localized in `public/locales/en/common.json`.
- Mobile content pages at 390px stack cleanly without image overlap, clipped link chips, or horizontal overflow.

## Phase 6 Support And Trust Checks

- Returns page at `/en/returns` includes a backend-ready return request form with stable `orderNumber`, `email`, `reason`, `lineItem`, and `imageFileName` fields.
- Contact support page at `/en/contact-support` includes a backend-ready support form with stable `topic`, `name`, `email`, `orderNumber`, and `message` fields.
- Return and support forms submit through `src/lib/api/support.ts`, show loading, validation errors, success, disabled states, and mock request IDs.
- Support mock API routes return the shared `ApiResult<T>` envelope and field-level `validation_error` responses.
- Shipping policy, return policy, size guide, and dimensions guide use customer-readable structured sections with no internal implementation wording.
- Footer support links route to Returns, Contact Support, Shipping Policy, Return Policy, Size Guide, and Dimensions Guide after those pages exist.
- Desktop and 390px mobile rendered QA verifies empty return errors, valid support success, footer routing, and no horizontal overflow.

## Phase 5 Conversion And Retention Checks

- Product detail pages render a review summary, review list or empty state, and a backend-ready review submission form.
- Review form uses stable `rating`, `title`, `body`, `authorName`, `email`, and `orderId` fields with loading, success, error, and disabled states.
- Reviews, newsletter, and cart recovery API routes return the shared `ApiResult<T>` envelope and field-level `validation_error` responses.
- Footer newsletter signup submits through `src/lib/api/newsletter.ts` and routes or links to `/en/newsletter/confirm`.
- Cart drawer exposes a recovery path through `src/lib/api/cart-recovery.ts` and `src/pages/api/cart/recovery.ts`.
- Gift card and sale pages use customer-readable content, local product links, and no placeholder implementation wording.
- Desktop and 390px mobile rendered QA verifies review validation, newsletter confirmation, sale page content, gift card content, and no horizontal overflow.

## Phase 1 Account Auth Checks

- `/en/account` is an account landing page with clear login/register paths and account benefit copy.
- `/en/account/register` uses stable `email`, `firstName`, `lastName`, and `acceptsMarketing` fields with validation, loading, success, and error states.
- `/en/account/login` uses email-code login through `src/lib/api/auth.ts`, not component-local success logic.
- `/en/account/verify` accepts a 6-digit `code`, supports resend countdown, change-email routing, expired-code messaging for `000000`, and success for `123456`.
- Auth mock API routes return the shared `ApiResult<T>` envelope and field-level validation errors.
- `/en/account/dashboard` renders backend-ready empty states for orders, addresses, wishlist, and support.
- Desktop and 390px mobile rendered QA verifies registration, login, expired code, dashboard routing, and no horizontal overflow.

## Phase 2 Checkout Flow Checks

- `/en/cart` mirrors drawer line items, quantity controls, remove actions, subtotal, shipping, total, empty state, and checkout CTA.
- `/en/checkout` creates a checkout draft through `src/lib/api/checkout.ts` with stable `contactEmail` field validation and loading/error states.
- `/en/checkout/shipping` uses stable shipping fields, calls the shipping-rates adapter, and previews free standard shipping over `$120`, flat standard shipping below `$120`, and express shipping.
- `/en/checkout/payment` lets customers choose a shipping method, apply `WELCOME10`, see `EXPIRED` as an error, and review supported payment methods without collecting card data.
- `/en/checkout/review` shows contact, address, shipping, payment, items, tax, discounts, shipping, total, and places the order through the checkout adapter.
- `/en/order-confirmation/[orderId]` shows order number, email, total when available, next steps, account prompt, and order tracking link.
- Checkout mock API routes return the shared `ApiResult<T>` envelope and field-level `validation_error`, `expired`, or `not_found` responses.
- Desktop and 390px mobile rendered QA verifies add-to-cart to cart page, empty-cart blocking, address validation, discount success/error states, order placement, and no horizontal overflow.

## Phase 2 Guardrail Audit

- Every new visible link resolves to a real route or a deliberate preview state: header Account, product cards, homepage material and room-moment CTAs, collection CTAs, footer links, legal/support links, and cart empty-state links are covered by static validation and Playwright navigation checks.
- Every new route includes complete customer-facing content: Account, FAQ, Order Tracking, Privacy Policy, Terms, Accessibility, About, Care Guide, Gift Wrapping, Shipping & Returns, collections, and product detail routes have titles, intros, meaningful sections, and localized copy in `public/locales/en/common.json`.
- Every new commercial module includes supporting assets: product imagery lives under `public/images/`, product cards include alt text, account/footer/support modules include copy, iconography or intentional no-image treatments, CTA labels, empty states, and responsive layout rules.
- Every frontend preview prepares the backend contract: account, newsletter, order tracking, checkout review, product catalog, cart quote, and search keep stable field names, adapter boundaries, mock submit behavior, validation states, and handoff notes for future integration.
- Every added feature is tested as a full path: Playwright QA clicks through entry routes, page content, form states, related links, responsive layouts, cart/search/sort interactions, console errors, page errors, and 400/500 network responses.

## Phase 2C Footer And Support Checks

- Desktop footer: brand statement, short description, three link columns, newsletter form, legal row, and payment badges are visible; the Social and contact group is absent.
- Mobile footer at 390px: columns stack cleanly, badges wrap without horizontal overflow, and form controls remain readable.
- Footer links: FAQ, Order Tracking, Privacy Policy, Terms, Accessibility, About, Care Guide, Gift Wrapping, Shipping & Returns, and collection links route to customer-readable pages.
- Newsletter preview: the footer form uses the stable `email` field name, validates empty submission, and shows a frontend success state for a filled email.
- Backend readiness: future work should connect newsletter signup to an email marketing or backend subscription endpoint, replacing the current frontend-only preview handler.
- Payment badges: Visa, Mastercard, Amex, PayPal, and Apple Pay display as static supported-method badges without links or payment collection behavior.
- Social/contact cleanup: Instagram, Pinterest, and Email footer entries are removed, and `/instagram`, `/pinterest`, and `/contact` are not active storefront pages.

## Phase 2F Content And Trust Checks

- FAQ page: orders, shipping, returns, product care, gift wrapping, and account preview sections are present and written as customer support copy.
- Order tracking page: the form uses stable `email` and `orderNumber` field names, validates empty submission, and shows a deliberate preview state for a filled submission.
- Backend readiness: future work should connect order tracking and support-style requests to a backend tracking/support endpoint, replacing the current frontend preview handler.
- Legal/support pages: Privacy Policy, Terms, and Accessibility include structured sections, at least one list-style section where helpful, and no placeholder legal copy.
- Copy scan: rendered support pages should not expose phase names, implementation notes, backend terminology, or endpoint wording to customers.
- Mobile support pages at 390px: trust-page sections stack cleanly, list items wrap, form messages fit, and no text causes horizontal overflow.

## Phase 2G Full-Path QA Checks

- Desktop home: hero, product grid, New Arrivals, Giftable Objects, Shop by Material, Room Moments, editorial care band, and expanded footer are visible.
- Mobile home: 390px viewport has no horizontal overflow, clipped controls, or footer wrapping issues.
- Account: header route loads `/en/account`, empty submit shows email and password validation, filled submit shows the account preview notice, and a screenshot is saved.
- Footer: newsletter empty and filled submit states work; FAQ, Order Tracking, Privacy Policy, Terms, Accessibility, About, Care Guide, Gift Wrapping, Shipping & Returns, and collection links route to meaningful pages.
- Search: queries `vase`, `lamp`, `hook`, and `linen` return relevant products, and the search results screenshot is saved.
- Cart: add to bag, increase quantity, remove item, free-shipping progress, totals, and empty-state recovery all update in the drawer, with a cart state screenshot saved.
- Motion: normal mode shows restrained entrance, hover, focus, overlay, and drawer motion; reduced-motion mode disables transform-heavy animation and stays dimensionally stable.
- Link destination: homepage material tiles, room moments, collection CTAs, footer links, and support links must navigate to real routes or deliberate preview states; static payment badges are not links.
- Backend readiness: account, newsletter, order tracking, support-style forms, checkout preview, product catalog, cart quote, and search keep stable field names, adapter boundaries, or documented handoff notes.
- Copy scan: rendered pages contain no Chinese, generic legal filler, phase labels, build instructions, prompt wording, or implementation-facing support copy.
- Browser health: Playwright QA fails on console errors, page errors, and 400/500 network responses.
