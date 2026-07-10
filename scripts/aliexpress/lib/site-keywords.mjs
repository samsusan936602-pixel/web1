import fs from "node:fs/promises";
import path from "node:path";

export async function readSiteProductKeywordJobs({
  catalogPath = "src/lib/mock-data.ts",
  root = process.cwd(),
  limit = 24
} = {}) {
  const source = await fs.readFile(path.resolve(root, catalogPath), "utf8");
  return extractSiteProductKeywordJobs(source, { limit });
}

export function extractSiteProductKeywordJobs(source, { limit = 24 } = {}) {
  const products = extractProductBlocks(String(source ?? ""));
  const jobs = [];
  const seen = new Set();

  for (const block of products) {
    const slug = readStringField(block, "slug");
    const categorySlug = readStringField(block, "categorySlug") || "needs-category";
    const name = readLocalizedField(block, "name");
    const family = readLocalizedField(block, "family");

    if (!name) {
      continue;
    }

    const keyword = normalizeKeyword([name, family, "home decor"].filter(Boolean).join(" "));
    if (!keyword || seen.has(keyword)) {
      continue;
    }

    seen.add(keyword);
    jobs.push({
      keyword,
      categorySlug,
      sourceProductSlug: slug
    });

    if (jobs.length >= limit) {
      break;
    }
  }

  return jobs;
}

function extractProductBlocks(source) {
  const blocks = [];
  const productSection = source.match(/export const products:[\s\S]*?=\s*\[([\s\S]*?)\];/m)?.[1] ?? source;

  for (let index = 0; index < productSection.length; index += 1) {
    if (productSection[index] !== "{") {
      continue;
    }

    const tail = productSection.slice(index, index + 120);
    if (!/^\{\s*(?:id|slug):\s*"[^"]+"/.test(tail)) {
      continue;
    }

    const endIndex = findMatchingBrace(productSection, index);
    if (endIndex > index) {
      blocks.push(productSection.slice(index, endIndex + 1));
      index = endIndex;
    }
  }

  return blocks;
}

function findMatchingBrace(source, startIndex) {
  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let index = startIndex; index < source.length; index += 1) {
    const char = source[index];

    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (char === '"') {
        inString = false;
      }
      continue;
    }

    if (char === '"') {
      inString = true;
    } else if (char === "{") {
      depth += 1;
    } else if (char === "}") {
      depth -= 1;
      if (depth === 0) {
        return index;
      }
    }
  }

  return -1;
}

function readStringField(block, field) {
  return normalizeText(block.match(new RegExp(`${field}:\\s*"([^"]+)"`))?.[1] ?? "");
}

function readLocalizedField(block, field) {
  return normalizeText(block.match(new RegExp(`${field}:\\s*\\{\\s*en:\\s*"([^"]+)"\\s*\\}`))?.[1] ?? "");
}

function normalizeKeyword(value) {
  return normalizeText(value)
    .replace(/&/g, " and ")
    .replace(/[^a-zA-Z0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function normalizeText(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}
