# Home Accents Storefront Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` (recommended) or `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Continue the English-only home accents storefront from the completed Phase 1 into a fuller ecommerce frontend with a customer account surface, richer motion, expanded footer content, more products, and denser editorial shopping pages.

**Architecture:** Keep the current Next.js Pages Router architecture, `next-i18next` English-only locale setup, mock catalog adapter, and client-side cart state. All public UI copy stays in `public/locales/en/common.json`; product/category data continues through `src/lib/catalog.ts` and `src/lib/mock-data.ts`. Customer account work is frontend-only until backend authentication is separately approved.

**Tech Stack:** Next.js, React, TypeScript, next-i18next, lucide-react, CSS transitions/keyframes in `src/styles/globals.css`, Playwright for browser QA.

---

## Completed Baseline: Phase 1

Phase 1 is complete and verified. The storefront already includes English homepage, collection pages, product detail pages, search, cart drawer, add-to-bag flow, mock API routes, content pages, local product imagery, structured product metadata, frontend collection sorting, and shopping bag polish.

### Phase 1A: Content Completeness

- [x] Replace implementation-facing or phase-facing copy with customer-readable English brand copy.
- [x] Add customer content pages: About, Care Guide, Gift Wrapping, Shipping & Returns.
- [x] Ensure footer links point to real pages or meaningful content, never empty or unrelated homepage links.
- [x] Keep public UI copy in `public/locales/en/common.json`.
- [x] Acceptance: rendered site must not include "prompt", "placeholder content", "Phase one", "backend approval", "design instruction", or "build instruction".

### Phase 1B: Product Visual Upgrade

- [x] Give products distinct local imagery rather than sharing one hero image.
- [x] Minimum image coverage: tray, vase, candle holder, incense rest, catchall box, and bookend must be visually distinguishable.
- [x] Keep imagery aligned with Signature Editorial: bright, tactile, realistic home setting, restrained premium mood.
- [x] Store referenced product images under `public/images/`.
- [x] Acceptance: product grid should not read as repeated cards; product detail hero image should match the product.

### Phase 1C: Product Detail Depth

- [x] Add structured product metadata: Material, Dimensions, Care, Best For, Gift Note.
- [x] Extend `Product` data through the existing catalog adapter boundary; pages must not import mock data directly.
- [x] Keep related products under "Pairs beautifully with".
- [x] Acceptance: each product detail page should feel like a formal product page, not only a short summary and bullets.

### Phase 1D: Collection Experience

- [x] Add stronger collection page context and product count.
- [x] Add frontend-only sorting: Featured, Price low to high, Price high to low.
- [x] Do not introduce backend query dependencies.
- [x] Acceptance: collection browsing, sorting, product detail navigation, and add-to-bag flow all work.

### Phase 1E: Shopping Bag Polish

- [x] Add empty-bag recommendation or Continue shopping action.
- [x] Add free-shipping progress copy such as "$58 away from free shipping".
- [x] Keep quantity, remove, subtotal, shipping, and total updates live.
- [x] Keep checkout as a frontend preview button; do not connect real payment.
- [x] Acceptance: cart open, close, add, quantity update, remove, and totals all work without console errors.

---

## Phase 2 Overview

The next phase should make the storefront feel more complete and commercially credible without adding real backend systems. Footer, account, motion, product, and content work must follow the existing Verdant & Co. Signature Editorial direction already present in the codebase: bright, tactile, restrained, premium, and English-only. Do not use the supplied screenshot as a style, structure, palette, spacing, typography, or layout reference.

Phase 2 must remain English-only and frontend-only unless separately approved.

## Phase 2 Execution Guardrails

- [x] Every new visible link must resolve to a real route or a deliberate, customer-readable frontend preview state.
  No new navigation item, footer link, account action, product card, content CTA, payment badge, social badge, or support link may point to an empty page, unrelated homepage fallback, `#`, or a route with blank body content.

- [x] Every new route must include complete customer-facing content.
  Each page must have a title, descriptive intro, meaningful sections, all required translated copy in `public/locales/en/common.json`, and enough content to feel intentionally authored rather than surfaced as a shell.

- [x] Every new commercial module must include its supporting assets.
  Product, editorial, room-moment, footer, account, trust, and support modules must include the expected copy, iconography, local image or intentional no-image design treatment, alt text, CTA labels, empty states, and responsive layout rules.

- [x] Every frontend preview must prepare the backend contract.
  Account, order tracking, newsletter, checkout preview, payment badges, social/contact links, and future support forms must expose clear component boundaries, form field names, mock submit behavior, validation states, and comments or docs noting the future API boundary. Do not create real backend behavior in Phase 2, but do not make throwaway UI that will be hard to connect later.

- [x] Every added feature must be tested as a full path.
  QA must click through the entry point, route, content, form state, related links, responsive layout, and console/network checks. Passing only a visual screenshot is not enough.

## Phase 2A: Customer Account Preview

**Goal:** Add a polished customer login/account surface so the header Account entry is meaningful.

**Files:**
- Modify: `public/locales/en/common.json`
- Modify: `src/components/Header.tsx`
- Modify: `src/components/Layout.tsx`
- Create: `src/pages/account.tsx`
- Create: `src/components/AccountPreview.tsx`
- Create: `src/components/AccountForm.tsx`
- Modify: `src/styles/globals.css`
- Modify: `scripts/validate-storefront.mjs`

- [x] Add account copy to `public/locales/en/common.json`.
  Required keys: `account.title`, `account.subtitle`, `account.email`, `account.password`, `account.signIn`, `account.createAccount`, `account.forgotPassword`, `account.previewNotice`, `account.benefitOrders`, `account.benefitGifts`, `account.benefitCare`, `account.mockOrderTitle`, `account.mockOrderStatus`.

- [x] Add `/account` page using `serverSideTranslations`.
  The page must render a customer-readable sign-in panel, account benefit panel, and mock recent order panel.

- [x] Keep authentication frontend-only.
  Do not add database, session cookies, OAuth, password reset email, real user storage, or API authentication.

- [x] Header Account link should navigate to `/account`.
  Use existing header style and avoid adding a modal unless the account page also exists.

- [x] Add form states.
  Email and password inputs must be usable; submitting should show a frontend preview message from `account.previewNotice`.

- [x] Prepare account backend handoff.
  Use stable field names for `email` and `password`, keep submit handling isolated in `AccountForm`, and document that the future backend should replace the mock submit handler with authentication/session logic.

- [x] Acceptance: `/en/account` loads from the header Account link, has a visible email/password form, includes a clear frontend-preview notice, has benefits and mock order content, validates empty fields, and has no console errors.

## Phase 2B: Motion And Interaction Upgrade

**Goal:** Add restrained, premium-feeling motion so the storefront feels alive without becoming distracting.

**Files:**
- Modify: `src/styles/globals.css`
- Modify: `src/pages/index.tsx`
- Modify: `src/components/ProductCard.tsx`
- Modify: `src/components/SearchOverlay.tsx`
- Modify: `src/components/CartDrawer.tsx`
- Modify: `src/pages/products/[slug].tsx`
- Modify: `tmp/signature-storefront-qa.mjs`

- [x] Add global motion tokens in `src/styles/globals.css`.
  Required CSS custom properties: `--motion-fast`, `--motion-medium`, `--motion-slow`, `--ease-standard`, `--ease-emphasized`.

- [x] Add page entrance animation classes.
  Apply subtle fade and upward movement to hero copy, hero media, section headings, product cards, content page cards, and product detail media.

- [x] Add interaction animation states.
  Product cards should have image scale on hover, add-to-bag button press feedback, collection sort button active motion, cart drawer slide refinement, search overlay fade/scale, and account form focus states.

- [x] Preserve `prefers-reduced-motion`.
  All new animation must be disabled or reduced under the existing `@media (prefers-reduced-motion: reduce)` block.

- [x] Do not introduce animation libraries unless there is a clear need.
  CSS transitions/keyframes are sufficient for this phase.

- [x] Acceptance: desktop and mobile pages show subtle motion, no layout shift, no hover state changes the card dimensions, and reduced-motion mode remains calm.

## Phase 2C: Expanded Footer System

**Goal:** Replace the simple footer with a richer editorial ecommerce footer that follows the storefront's existing Verdant & Co. visual language.

**Files:**
- Modify: `public/locales/en/common.json`
- Modify: `src/components/Footer.tsx`
- Modify: `src/styles/globals.css`
- Create: `src/pages/faq.tsx`
- Create: `src/pages/order-tracking.tsx`
- Create: `src/pages/privacy-policy.tsx`
- Create: `src/pages/terms.tsx`
- Create: `src/pages/accessibility.tsx`
- Modify: `scripts/validate-storefront.mjs`

- [x] Expand footer copy in `common.json`.
  Required groups: `footer.statement`, `footer.shopLinks`, `footer.helpLinks`, `footer.aboutLinks`, `footer.newsletterTitle`, `footer.newsletterBody`, `footer.email`, `footer.join`, `footer.legal`, `footer.paymentLabel`, `footer.socialLabel`.

- [x] Build an expanded Signature Editorial footer.
  The footer should include a brand statement, a short brand description, three link columns, newsletter signup, legal row, payment badges, and social icon links while preserving the current cream, green, warm neutral, editorial serif, and restrained premium styling.

- [x] Ignore the supplied screenshot as a design source.
  Do not borrow its style, dark presentation, oversized typography treatment, neon accent, spacing system, column proportions, layout composition, or content model. Use the existing header, product cards, content pages, typography, colors, radius, spacing, and footer styling as the only design basis.

- [x] Add meaningful linked pages.
  New pages must exist for FAQ, Order Tracking, Privacy Policy, Terms, and Accessibility. Each page can use the existing `ContentPage` pattern or a small shared content component.

- [x] Add payment and social badges without real payment integration.
  Use text or icon badges for Visa, Mastercard, Amex, PayPal, Apple Pay, Instagram, Pinterest, and email/contact. These route to authored customer-readable trust/contact pages and do not collect payment or social account data.

- [x] Prepare newsletter and support backend handoff.
  Newsletter form must have stable `email` field naming, client-side validation, a frontend success/error preview, and a clear note in `docs/QA_CHECKLIST.md` that future work should connect it to an email marketing or backend subscription endpoint.

- [x] Acceptance: every footer link points to a real route, every route renders meaningful content, newsletter field is visible and styled, newsletter preview submit state works, legal/payment/social rows are visible on desktop and mobile, and no footer text overflows at 390px width.

## Phase 2D: Product Catalog Expansion

**Goal:** Add enough product variety for the storefront to feel full across categories, search, related products, and collection pages.

**Files:**
- Modify: `src/lib/types.ts`
- Modify: `src/lib/mock-data.ts`
- Modify: `src/lib/catalog.ts`
- Add: `public/images/product-*.png`
- Modify: `scripts/validate-storefront.mjs`

- [x] Expand catalog from 8 products to at least 24 products.
  Add at least 4 more products per existing category: Entryway Objects, Tabletop Vessels, Scent & Glow, and Desk Accents.

- [x] Add at least 4 new product families.
  Required families: textile accents, wall hooks, small lighting, storage objects.

- [x] Keep every product complete.
  Each product must include `id`, `slug`, `categorySlug`, localized English `name`, `summary`, `description`, `details`, `material`, `dimensions`, `care`, `bestFor`, `giftNote`, `price`, `image`, `palette`, and `isFeatured` where appropriate.

- [x] Add distinct local imagery.
  Every new product must use a unique local image under `public/images/`. Product images must remain bright, tactile, realistic, and aligned with Signature Editorial.

- [x] Improve search coverage.
  Search should match names, summaries, descriptions, materials, best-for text, gift notes, and family labels.

- [x] Prepare product backend handoff.
  Product ids, slugs, category slugs, image paths, price shape, metadata fields, and search fields must remain stable and explicit so a future database or CMS migration can map them without rewriting page components.

- [x] Acceptance: product grids feel varied, no image is reused for more than one product, every new product image exists locally, search for `lamp`, `hook`, `linen`, and `vase` returns relevant results, and product detail pages render complete content for every new slug.

## Phase 2E: Fuller Homepage And Collection Content

**Goal:** Make the storefront feel less sparse by adding more editorial shopping modules and richer collection browsing.

**Files:**
- Modify: `public/locales/en/common.json`
- Modify: `src/pages/index.tsx`
- Modify: `src/pages/collections/[slug].tsx`
- Modify: `src/components/ProductCard.tsx`
- Create: `src/components/EditorialFeature.tsx`
- Create: `src/components/ProductRail.tsx`
- Create: `src/components/RoomMomentGrid.tsx`
- Modify: `src/styles/globals.css`
- Modify: `tmp/signature-storefront-qa.mjs`

- [x] Add homepage modules.
  Required modules: New Arrivals rail, Giftable Objects rail, Shop by Material, Room Moments, and an editorial care/styling band.

- [x] Add collection page depth.
  Collection pages should show category intro, product count, sort controls, a featured product strip, material notes, and a related room-moment block.

- [x] Add product card variant support.
  Product cards should support normal grid cards and compact rail cards without duplicating component logic.

- [x] Keep the first screen useful.
  Do not replace the usable storefront with a marketing-only landing page. The first viewport should still show brand, hero, and a clear path to products.

- [x] Connect every homepage and collection CTA.
  Each rail, room moment, material tile, featured strip, and editorial band must link to a real collection, product, or content page with matching copy and no empty destination.

- [x] Acceptance: homepage has at least 5 substantial sections after the hero, collection pages feel different from a plain grid, every CTA has a meaningful destination, and all new sections are responsive at 390px, 768px, and 1440px.

## Phase 2F: Content And Trust Pages

**Goal:** Make support and company content feel credible enough for a fuller ecommerce storefront.

**Files:**
- Modify: `public/locales/en/common.json`
- Create: `src/pages/faq.tsx`
- Create: `src/pages/order-tracking.tsx`
- Create: `src/pages/privacy-policy.tsx`
- Create: `src/pages/terms.tsx`
- Create: `src/pages/accessibility.tsx`
- Modify: `src/components/ContentPage.tsx`
- Modify: `scripts/validate-storefront.mjs`

- [x] Add FAQ content.
  Include sections for orders, shipping, returns, product care, gift wrapping, and account preview.

- [x] Add order tracking preview page.
  Include an email/order-number form and clear frontend-preview language. Do not connect real tracking.

- [x] Add legal/support pages.
  Privacy Policy, Terms, and Accessibility must be customer-readable English pages with real structured copy, not generic filler copy.

- [x] Extend `ContentPage` to support richer trust pages.
  Add support for denser section lists and an optional inline form block without breaking About, Care Guide, Gift Wrapping, or Shipping & Returns.

- [x] Prepare support backend handoff.
  Order tracking and support-style forms must use stable field names, mock submit behavior, client-side validation, and a clear boundary note for future backend tracking/support endpoints.

- [x] Acceptance: all support/about footer links route to rendered pages, pages have page titles, descriptive intro copy, relevant section content, form preview states where expected, and no page contains placeholder legal text.

## Phase 2G: Validation And QA Upgrade

**Goal:** Prevent regressions as the storefront grows.

**Files:**
- Modify: `scripts/validate-storefront.mjs`
- Modify: `tmp/signature-storefront-qa.mjs`
- Create: `docs/QA_CHECKLIST.md`

- [x] Update `npm run test:storefront`.
  Add checks for `/account`, new footer routes, at least 24 products, unique local product images, required product metadata, footer link coverage, CTA destination coverage, backend-handoff notes for preview forms, and forbidden placeholder/build copy.

- [x] Update Playwright QA.
  Cover desktop homepage, mobile homepage at 390px, account page form, search queries `vase` and `lamp`, collection sorting, cart add/update/remove, footer newsletter visibility, footer link navigation, homepage CTA click-through, and order tracking preview form.

- [x] Add console and network checks.
  Browser QA must fail on console errors, page errors, and 400/500 resource responses.

- [x] Add visual screenshots.
  Save screenshots for desktop home, mobile home, account page, expanded footer, search results, and cart state under `output/playwright/`.

- [x] Add `docs/QA_CHECKLIST.md`.
  Include the manual desktop, mobile, account, footer, search, cart, motion, link-destination, backend-readiness, and copy-scan checks from the Phase 2 Test Plan so future migrations have a stable checklist outside this implementation plan.

- [x] Acceptance: `npm run test:storefront`, `npm run typecheck`, `npm run build`, and Playwright QA all exit 0.

---

## Public Interfaces / Data Boundaries

- `public/locales/en/common.json`: source of public UI copy.
- `src/lib/mock-data.ts`: source of mock categories and product data.
- `src/lib/catalog.ts`: catalog adapter boundary; pages should consume data through this module.
- `src/context/CartContext.tsx`: client-side cart state.
- API mock routes remain `/api/products`, `/api/categories`, and `/api/cart/quote`.
- Customer account pages are frontend preview only.
- Future backend-ready form boundaries must be explicit for account sign-in, newsletter signup, order tracking, support/contact-style interactions, and checkout preview.
- Future backend data mapping must be explicit for products, categories, product images, product metadata, search fields, cart quote shape, and customer account/order preview shape.
- Routes, CTAs, and footer links are part of the public interface: once added, they must have customer-readable destinations and cannot silently route to blank pages.
- Do not add database, authentication, payment, real checkout, crawler import, admin workflows, or external email/newsletter submission without separate approval.

## Phase 2 Test Plan

- [x] Run `npm run test:storefront`; expected: exit 0.
- [x] Run `npm run typecheck`; expected: exit 0.
- [x] Run `npm run build`; expected: exit 0 and only English routes generated.
- [x] Start the site with `npm run start -- -H 127.0.0.1 -p 3000`.
  Note: port 3000 was occupied during verification, so the same production server command was run on port 3001 for browser QA.
- [x] Browser QA desktop `http://127.0.0.1:3000/en`: hero visible, new product/content sections visible, footer visible.
- [x] Browser QA account page `http://127.0.0.1:3000/en/account`: email/password form visible and preview submit state works.
- [x] Browser QA footer: FAQ, Order Tracking, Privacy Policy, Terms, Accessibility, About, Care Guide, Gift Wrapping, and Shipping & Returns links navigate to real pages.
- [x] Link integrity QA: every new header, footer, homepage, collection, product, account, and support CTA opens a meaningful route or a deliberate preview state; no blank pages, unrelated homepage fallbacks, or `#` destinations.
- [x] Browser QA mobile 390px width: no horizontal overflow, no clipped buttons/text, footer columns stack cleanly.
- [x] Search QA: queries `vase`, `lamp`, `hook`, and `linen` return relevant products.
- [x] Cart QA: add product, increase quantity, remove product; totals and free-shipping progress update.
- [x] Motion QA: hover/focus/overlay/drawer motion is visible on normal settings and reduced under `prefers-reduced-motion`.
- [x] Backend-readiness QA: account, newsletter, order tracking, support/contact-style, checkout preview, product catalog, cart quote, and search features have stable field names or adapter boundaries documented for future backend work.
- [x] Copy scan: no Chinese, no generic legal filler, no build/design prompt wording, no phase/backend implementation wording in rendered body text.

## Assumptions

- Site remains English-only.
- Product category remains home accents and small home decor objects.
- Signature Editorial visual direction remains approved: bright, tactile, realistic, restrained premium mood.
- The supplied footer screenshot is not a design reference for Phase 2; it only clarified that the current footer content feels incomplete.
- Customer login is a frontend account preview until backend authentication is separately confirmed.
- Backend/payment/account persistence/deployment work remains out of scope until separately confirmed.
