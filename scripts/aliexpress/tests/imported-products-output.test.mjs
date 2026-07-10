import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

function generatedProducts() {
  const output = fs.readFileSync("src/lib/imported-products.ts", "utf8");
  return [...readGeneratedArray(output, "importedReviewProducts"), ...readGeneratedArray(output, "appendedReviewProducts")];
}

function readGeneratedArray(output, name) {
  const marker = `const ${name}: ImportedReviewProduct[] = `;
  const markerIndex = output.indexOf(marker);
  assert.notEqual(markerIndex, -1, `Missing ${name} in generated output`);

  const start = output.indexOf("[", markerIndex + marker.length);
  let end = output.indexOf("\n\nconst ", start);
  if (end === -1) {
    end = output.length;
  }

  let json = output.slice(start, end).trim();
  if (json.endsWith(";")) {
    json = json.slice(0, -1);
  }

  return JSON.parse(json);
}

function findGeneratedProduct(sku) {
  const product = generatedProducts().find((candidate) => candidate.sku === sku);
  assert.ok(product, `Missing generated product for SKU ${sku}`);
  return product;
}

function optionValueCount(options) {
  return (options || []).reduce((count, option) => count * option.values.length, 1);
}

function scalableOptionRank(optionName, value) {
  const normalizedName = String(optionName || "").toLowerCase();
  const normalizedValue = String(value || "").toLowerCase();
  const namedSizeRanks = new Map([
    ["xxs", 1],
    ["xs", 2],
    ["small", 3],
    ["s", 3],
    ["medium", 4],
    ["m", 4],
    ["large", 5],
    ["l", 5],
    ["xl", 6],
    ["xxl", 7],
    ["xxxl", 8],
    ["single", 1],
    ["pair", 2]
  ]);

  if (!/(size|capacity|volume|pack|quantity|set size|layers)/i.test(normalizedName)) {
    return null;
  }

  if (namedSizeRanks.has(normalizedValue)) {
    return namedSizeRanks.get(normalizedValue);
  }

  const dimensions = [...normalizedValue.matchAll(/(\d+(?:\.\d+)?)/g)].map((match) => Number(match[1]));
  if (dimensions.length >= 2 && /(x|cm|inch|inches|width|height)/i.test(normalizedValue)) {
    return dimensions.reduce((total, dimension) => total * dimension, 1);
  }

  if (dimensions.length > 0) {
    return dimensions[0];
  }

  return null;
}

function otherOptionKey(optionValues, excludedOptionName) {
  return Object.entries(optionValues || {})
    .filter(([name]) => name !== excludedOptionName)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([name, value]) => `${name}:${value}`)
    .join("|");
}

const singleOptionAllowedSkus = new Set(["1005006320129454", "1005011808850716"]);

test("generated imported products do not expose generic single-value style selectors", () => {
  const products = generatedProducts();
  const failures = products
    .filter((product) =>
      (product.options || []).some((option) => option.values.length <= 1 && (/^style$/i.test(option.name) || /^standard$/i.test(option.values[0] || "")))
    )
    .map((product) => `${product.sku}:${product.name?.en}`);

  assert.deepEqual(failures, []);
});

test("generated imported product variants cover each public option combination", () => {
  const products = generatedProducts();
  const failures = [];

  for (const product of products) {
    const options = product.options || [];
    const optionNames = new Set(options.map((option) => option.name));
    const variants = product.variants || [];
    const expectedVariants = optionValueCount(options);

    if (variants.length !== expectedVariants) {
      failures.push(`${product.sku}: expected ${expectedVariants} variants, found ${variants.length}`);
      continue;
    }

    for (const variant of variants) {
      const publicOptionValues = Object.entries(variant.optionValues || {}).filter(([name]) => optionNames.has(name));
      if (publicOptionValues.length !== options.length) {
        failures.push(`${variant.sku}: missing option values for ${options.map((option) => option.name).join(", ") || "single SKU"}`);
      }
    }
  }

  assert.deepEqual(failures, []);
});

test("generated imported products expose complete multi-dimensional selectors for the full catalog", () => {
  const products = generatedProducts();
  const failures = products
    .filter((product) => !singleOptionAllowedSkus.has(product.sku))
    .filter((product) => (product.options || []).length < 2 || (product.options || []).some((option) => option.values.length < 2))
    .map((product) => `${product.sku}:${product.name?.en}:${(product.options || []).map((option) => `${option.name}=${option.values.join("/")}`).join("|") || "NO_OPTIONS"}`);

  assert.deepEqual(failures, []);
});

test("generated imported products add visually audited pattern and size selectors for linen drawstring bags", () => {
  const product = findGeneratedProduct("1005009438174110");

  assert.deepEqual(product.options, [
    { name: "Pattern", values: ["Blue Floral", "White Floral", "Gray Floral"] },
    { name: "Size", values: ["24.2 x 31.7 cm", "34.3 cm width"] }
  ]);
  assert.equal(product.variants.length, 6);
  assert.match(product.variants[0].sku, /1005009438174110-blue-floral-24-2-x-31-7-cm/);
  assert.deepEqual(product.variants[0].optionValues, {
    Pattern: "Blue Floral",
    Size: "24.2 x 31.7 cm"
  });
  assert.match(product.specifications.find((specification) => specification.name === "Size")?.value || "", /24\.2 x 31\.7 cm/);
});

test("generated imported products use pattern and size selectors for floral linen storage bags", () => {
  const product = findGeneratedProduct("1005005270910767");

  assert.deepEqual(product.options, [
    {
      name: "Pattern",
      values: ["Red Floral", "Pineapple", "Blue Fruit", "Orange Fruit", "Green Tree", "Black Grid", "Green Floral", "Pink Bunny"]
    },
    { name: "Size", values: ["Small", "Medium", "Large"] }
  ]);
  assert.equal(product.variants.length, 24);
  assert.deepEqual(new Set(product.variants.map((variant) => Object.keys(variant.optionValues).join(","))), new Set(["Pattern,Size"]));

  const redFloralVariants = product.variants.filter((variant) => variant.optionValues.Pattern === "Red Floral");
  assert.deepEqual(
    redFloralVariants.map((variant) => [variant.optionValues.Size, variant.price]),
    [
      ["Small", 26],
      ["Medium", 29],
      ["Large", 32]
    ]
  );
});

test("generated imported products use only pattern selectors for ethnic linen coin pouches", () => {
  const product = findGeneratedProduct("1005011808850716");

  assert.deepEqual(product.options, [{ name: "Pattern", values: ["Black Floral", "White Floral", "Green Leaf"] }]);
  assert.equal(product.variants.length, 3);
  assert.deepEqual(
    product.variants.map((variant) => [variant.sku, variant.optionValues, variant.price]),
    [
      ["1005011808850716-black-floral", { Pattern: "Black Floral" }, 43],
      ["1005011808850716-white-floral", { Pattern: "White Floral" }, 43],
      ["1005011808850716-green-leaf", { Pattern: "Green Leaf" }, 43]
    ]
  );
});

test("generated imported products adapt sea glass fragments away from vase content", () => {
  const product = findGeneratedProduct("1005008868993503");

  assert.equal(product.name.en, "Sea Glass Decor Pieces");
  assert.deepEqual(product.options, [
    { name: "Color Mix", values: ["Ocean Blue Mix", "Seafoam Green Mix", "Clear Frosted Mix"] },
    { name: "Pack Size", values: ["100g", "300g", "500g"] }
  ]);
  assert.equal(product.specifications.find((specification) => specification.name === "Product Type")?.value, "Decorative sea glass fragments");
  assert.equal(product.specifications.find((specification) => specification.name === "Suggested Use")?.value, "Vase filler, bowl styling, craft accents, and aquarium decor");
  assert.equal(product.variants.length, 9);
  assert.deepEqual(
    product.variants
      .filter((variant) => variant.optionValues["Color Mix"] === "Ocean Blue Mix")
      .map((variant) => [variant.optionValues["Pack Size"], variant.price]),
    [
      ["100g", 16],
      ["300g", 20],
      ["500g", 24]
    ]
  );
});

test("generated imported products keep glass jar capacity and pack selectors clean", () => {
  const output = fs.readFileSync("src/lib/imported-products.ts", "utf8");
  const start = output.indexOf('"targetSlug": "arched-oak-wall-hook"');
  assert.notEqual(start, -1);

  const nextProduct = output.indexOf("\n  },\n  {", start);
  const block = output.slice(start, nextProduct === -1 ? output.length : nextProduct);

  assert.match(block, /"name": "Capacity"[\s\S]*"5g"[\s\S]*"100g"/);
  assert.match(block, /"name": "Pack Size"[\s\S]*"10 pcs"[\s\S]*"50 pcs"/);
  assert.equal((block.match(/"optionValues":/g) || []).length, 18);
  assert.match(block, /1005005881589297-5g-10-pcs/);
  assert.match(block, /1005005881589297-100g-50-pcs/);
  assert.doesNotMatch(block, /S684eb4c656904a14849a94f52ad6536cI/);
  assert.doesNotMatch(block, /Sdb588590a99c4c06855cfbf40998c268b/);
  assert.doesNotMatch(block, /S92dd8c745401408ba7f6501a199f6736u/);
  assert.match(block, /"localGalleryImages": \[\s*"\/images\/imported\/aliexpress\/arched-oak-wall-hook\/detail-1\.avif",\s*"\/images\/imported\/aliexpress\/arched-oak-wall-hook\/detail-fallback-1\.jpg"\s*\]/);
  assert.doesNotMatch(block, /detail-1\.webp/);
  assert.doesNotMatch(block, /detail-2\.webp/);
});

test("generated imported products add visually audited color variants for multi-color ceramic trays", () => {
  const output = fs.readFileSync("src/lib/imported-products.ts", "utf8");
  const start = output.indexOf('"targetSlug": "ceramic-landing-tray"');
  assert.notEqual(start, -1);

  const nextProduct = output.indexOf("\n  },\n  {", start);
  const block = output.slice(start, nextProduct === -1 ? output.length : nextProduct);

  assert.match(block, /"name": "Color"[\s\S]*"Pink"[\s\S]*"Blue"[\s\S]*"White"[\s\S]*"Dark"[\s\S]*"Green"/);
  assert.equal((block.match(/"optionValues":/g) || []).length, 10);
  assert.match(block, /1005002726349730-pink/);
  assert.match(block, /1005002726349730-blue/);
  assert.match(block, /1005002726349730-white/);
  assert.match(block, /1005002726349730-dark/);
  assert.match(block, /1005002726349730-green/);
});

test("generated imported products use color instead of animal selectors for cat ceramic trays", () => {
  const product = findGeneratedProduct("1005009496331862");

  assert.deepEqual(product.options, [
    { name: "Color", values: ["Green", "Black"] },
    { name: "Size", values: ["Small", "Large"] }
  ]);
  assert.equal(product.variants.length, 4);
  assert.deepEqual(new Set(product.variants.map((variant) => Object.keys(variant.optionValues).join(","))), new Set(["Color,Size"]));
  assert.deepEqual(
    product.variants.map((variant) => [variant.sku, variant.optionValues, variant.price]),
    [
      ["1005009496331862-green-small", { Color: "Green", Size: "Small" }, 26],
      ["1005009496331862-green-large", { Color: "Green", Size: "Large" }, 29],
      ["1005009496331862-black-small", { Color: "Black", Size: "Small" }, 26],
      ["1005009496331862-black-large", { Color: "Black", Size: "Large" }, 29]
    ]
  );
  assert.equal(product.specifications.find((specification) => specification.name === "Color")?.value, "Green, Black");
  assert.equal(product.specifications.some((specification) => specification.name === "Animal"), false);
});

test("generated imported products add all visually audited colors for eyeglass storage bags", () => {
  const product = findGeneratedProduct("1005006320129454");

  assert.equal(product.name.en, "Eyeglass Storage Bag");
  assert.equal(product.localImage, "/images/imported/aliexpress/opal-glass-table-lamp/detail-1.avif");
  assert.deepEqual(product.localGalleryImages, ["/images/imported/aliexpress/opal-glass-table-lamp/detail-2.avif"]);
  assert.equal(
    [product.localImage, ...product.localGalleryImages, ...product.variants.map((variant) => variant.image)].includes(
      "/images/imported/aliexpress/opal-glass-table-lamp/main.avif"
    ),
    false
  );
  assert.deepEqual(product.options, [
    { name: "Color", values: ["Gray", "Pink", "Beige", "Lavender", "Blue", "Green"] }
  ]);
  assert.equal(product.variants.length, 6);
  assert.deepEqual(new Set(product.variants.map((variant) => Object.keys(variant.optionValues).join(","))), new Set(["Color"]));
  assert.deepEqual(product.variants.map((variant) => variant.sku), [
    "1005006320129454-gray",
    "1005006320129454-pink",
    "1005006320129454-beige",
    "1005006320129454-lavender",
    "1005006320129454-blue",
    "1005006320129454-green"
  ]);
  assert.equal(product.specifications.find((specification) => specification.name === "Product Type")?.value, "Eyeglass pouch");
  assert.equal(product.specifications.find((specification) => specification.name === "Material")?.value, "Soft linen-look fabric");
});

test("generated imported products remove near-duplicate gallery images without changing the main product image", () => {
  const ceramicTray = findGeneratedProduct("1005002726349730");
  assert.equal(ceramicTray.localImage, "/images/imported/aliexpress/ceramic-landing-tray/main.avif");
  assert.deepEqual(ceramicTray.localGalleryImages, ["/images/imported/aliexpress/ceramic-landing-tray/detail-1.webp"]);

  const shellTray = findGeneratedProduct("1005012546984052");
  assert.equal(
    shellTray.localImage,
    "/images/imported/aliexpress/conch-shell-ceramic-key-storage-tray-nautical-trinket-jewelry-coin-organizer-for-entryway-desk-t/main.webp"
  );
  assert.deepEqual(shellTray.localGalleryImages, [
    "/images/imported/aliexpress/conch-shell-ceramic-key-storage-tray-nautical-trinket-jewelry-coin-organizer-for-entryway-desk-t/detail-2.avif"
  ]);
});

test("generated imported products keep visually audited titles aligned to the main image subject", () => {
  assert.equal(findGeneratedProduct("1005010246703433").name.en, "Linen Fabric Roll");
  assert.equal(findGeneratedProduct("1005012226523566").name.en, "Wooden Hydroponic Vase Set");
});

test("generated imported products remove listings with obvious supplier watermarks", () => {
  const output = fs.readFileSync("src/lib/imported-products.ts", "utf8");
  const removedSkus = [
    "1005004686667238",
    "1005005983069143",
    "1005007221093843",
    "1005007991913414",
    "1005008146651358",
    "1005009637796482",
    "1005009669015232",
    "1005012092796559",
    "32593981462"
  ];
  const removedOverrideSlugs = ["linen-catchall-box", "slate-door-bowl"];
  const products = generatedProducts();

  assert.deepEqual(
    products.filter((product) => removedSkus.includes(product.sku)).map((product) => product.sku),
    []
  );

  for (const slug of removedOverrideSlugs) {
    assert.match(output, new RegExp(`removedWatermarkedProductSlugs[\\s\\S]*"${slug}"`));
  }
});

test("generated imported product prices increase with larger size, capacity, or quantity options", () => {
  const failures = [];

  for (const product of generatedProducts()) {
    const variants = product.variants || [];

    for (const option of product.options || []) {
      const rankedValues = (option.values || [])
        .map((value) => ({ value, rank: scalableOptionRank(option.name, value) }))
        .filter((item) => item.rank !== null)
        .sort((left, right) => left.rank - right.rank);

      if (rankedValues.length < 2) {
        continue;
      }

      const variantsByOtherOptions = new Map();
      for (const variant of variants) {
        const optionValue = variant.optionValues?.[option.name];
        const rank = scalableOptionRank(option.name, optionValue);
        if (rank === null) {
          continue;
        }

        const key = otherOptionKey(variant.optionValues, option.name);
        const group = variantsByOtherOptions.get(key) || [];
        group.push({ rank, price: variant.price, sku: variant.sku });
        variantsByOtherOptions.set(key, group);
      }

      for (const group of variantsByOtherOptions.values()) {
        const sorted = group.sort((left, right) => left.rank - right.rank);
        for (let index = 1; index < sorted.length; index += 1) {
          if (sorted[index].rank > sorted[index - 1].rank && !(sorted[index].price > sorted[index - 1].price)) {
            failures.push(`${product.sku}:${option.name}:${sorted[index - 1].sku}=${sorted[index - 1].price}->${sorted[index].sku}=${sorted[index].price}`);
          }
        }
      }
    }
  }

  assert.deepEqual(failures, []);
});
