import assert from "node:assert/strict";
import test from "node:test";

import { extractSiteProductKeywordJobs } from "../lib/site-keywords.mjs";

test("extracts keyword jobs from storefront mock products", () => {
  const source = `
    {
      slug: "ceramic-landing-tray",
      categorySlug: "entryway-objects",
      name: { en: "Ceramic Landing Tray" },
      family: { en: "ceramic trays" },
      material: { en: "Speckled glazed ceramic with a felted underside" }
    },
    {
      slug: "moss-glass-bud-vase",
      categorySlug: "tabletop-vessels",
      name: { en: "Moss Glass Bud Vase" },
      family: { en: "glass vases" },
      material: { en: "Moss-tinted glass with a polished rim" }
    }
  `;

  const jobs = extractSiteProductKeywordJobs(source, { limit: 10 });

  assert.deepEqual(jobs, [
    {
      keyword: "ceramic landing tray ceramic trays home decor",
      categorySlug: "entryway-objects",
      sourceProductSlug: "ceramic-landing-tray"
    },
    {
      keyword: "moss glass bud vase glass vases home decor",
      categorySlug: "tabletop-vessels",
      sourceProductSlug: "moss-glass-bud-vase"
    }
  ]);
});

test("deduplicates keyword jobs and respects a limit", () => {
  const source = `
    { slug: "one", categorySlug: "entryway-objects", name: { en: "Ceramic Tray" }, family: { en: "ceramic trays" } },
    { slug: "two", categorySlug: "entryway-objects", name: { en: "Ceramic Tray" }, family: { en: "ceramic trays" } },
    { slug: "three", categorySlug: "desk-accents", name: { en: "Brass Paper Rail" }, family: { en: "desk organizers" } }
  `;

  const jobs = extractSiteProductKeywordJobs(source, { limit: 1 });

  assert.equal(jobs.length, 1);
  assert.equal(jobs[0].keyword, "ceramic tray ceramic trays home decor");
});
