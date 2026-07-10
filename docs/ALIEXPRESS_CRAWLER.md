# AliExpress Crawler

This tool supports site-derived AliExpress product discovery, API-first capture, browser fallback detail capture, and review-only exports for catalog onboarding.

## API Priority

The collector prefers official AliExpress Open Platform APIs when credentials are available:

- `aliexpress.affiliate.product.query` searches products by keyword.
- `aliexpress.affiliate.productdetail.get` can be used for product detail enrichment.
- `aliexpress.offer.ds.product.simplequery` is the Dropshipper product detail path for SKU-level information, but it requires authorization and may only be available to eligible accounts.

Set these values in `.env` before using API mode:

```bash
ALIEXPRESS_APP_KEY=your_app_key
ALIEXPRESS_APP_SECRET=your_app_secret
ALIEXPRESS_DS_ACCESS_TOKEN=optional_dropshipper_access_token
ALIEXPRESS_TOP_ENDPOINT=https://api-sg.aliexpress.com/sync
ALIEXPRESS_METHOD_PRODUCT_QUERY=aliexpress.affiliate.product.query
ALIEXPRESS_METHOD_PRODUCT_DETAIL=aliexpress.affiliate.productdetail.get
ALIEXPRESS_METHOD_DS_PRODUCT_SIMPLEQUERY=aliexpress.offer.ds.product.simplequery
ALIEXPRESS_TARGET_CURRENCY=USD
ALIEXPRESS_TARGET_LANGUAGE=EN
ALIEXPRESS_SHIP_TO_COUNTRY=US
```

Default `--provider auto` behavior:

- If `ALIEXPRESS_APP_KEY` and `ALIEXPRESS_APP_SECRET` exist, product discovery starts with the API.
- If API discovery fails or returns too few results, the collector falls back to AliExpress web search.
- Product pages are still opened with Playwright in auto mode to collect SKU options, variants, and specifications when API fields are incomplete.

## Workflow

1. By default, the collector reads current storefront products from `src/lib/mock-data.ts` and turns product names/families into AliExpress keywords.
2. Run a small crawl:

```bash
npm run aliexpress:collect -- --max-products 6 --max-pages 1
```

You can also pass keywords directly:

```bash
npm run aliexpress:collect -- --keywords "home decor ceramic tray,small glass vase" --category entryway-objects --max-products 6 --max-pages 1
```

Or force a provider:

```bash
npm run aliexpress:collect -- --provider api --max-products 6
npm run aliexpress:collect -- --provider web --max-products 6
```

3. Normalize raw captures:

```bash
npm run aliexpress:normalize
```

4. Review `data/aliexpress/review-products.json` or `data/aliexpress/review-products.csv`.
5. Run:

```bash
npm run aliexpress:check
```

The crawler does not update `src/lib/mock-data.ts`. Products stay in review files until a separate import step is approved.

## Storefront Admin Import Handoff

Crawler and review output now maps into the internal admin workflow instead of direct catalog writes:

1. Paste a source product URL into `/en/admin/import-products`.
2. `src/pages/api/admin/import-products/preview.ts` normalizes the source URL into `ImportedProductDraft` with sample images, SKU, options, variants, specs, source SKU, warnings, and duplicate candidates.
3. Staff review the preview warnings before saving or committing a draft. Missing images, missing SKU, duplicate SKU, duplicate images, and missing option names remain explicit warning codes.
4. Drafts are edited at `/en/admin/products/[id]/edit` with manual copy polishing, variant matrix editing, sample image ordering, and alt text preparation.
5. Publish readiness is blocked while any variant SKU is missing. Draft status stays `needs_review` until warnings are cleared.
6. `/en/admin/import-history` shows import job success and failure rows using the `ImportJob` contract.

Future backend implementation should persist the same `ImportedProductDraft`, `ImportWarning`, `ImportJob`, and `AdminProductRecord` shapes that the mock API routes return today.

## Notes

- The collector uses official APIs first when configured, then Playwright as fallback/enrichment.
- Playwright only reads publicly rendered pages.
- It does not bypass login, CAPTCHA, rate limits, region gates, or other access controls.
- Without API credentials, `--provider auto` behaves like `--provider web`.
- `needsReview` marks missing title, category, price, image, or non-USD currency.
- SKU options and variants depend on AliExpress page data being present; if a page layout changes, the product remains reviewable rather than silently imported.
