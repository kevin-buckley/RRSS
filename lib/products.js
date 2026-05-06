import fs from "node:fs";
import path from "node:path";

const PRODUCTS_DIR = path.join(process.cwd(), "content", "products");

function parseFrontmatter(raw) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(raw);
  if (!match) return { data: {}, content: raw };
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    } else if (value === "true") {
      value = true;
    } else if (value === "false") {
      value = false;
    } else if (value !== "" && !isNaN(Number(value))) {
      value = Number(value);
    }
    data[key] = value;
  }
  return { data, content: match[2] };
}

let cache = null;

function loadProducts() {
  if (cache) return cache;
  const files = fs
    .readdirSync(PRODUCTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .sort();
  cache = files.map((file) => {
    const raw = fs.readFileSync(path.join(PRODUCTS_DIR, file), "utf8");
    const { data, content } = parseFrontmatter(raw);
    return { ...data, content };
  });
  return cache;
}

export function getAllProducts() {
  return loadProducts();
}

export function getProduct(slug) {
  return loadProducts().find((p) => p.slug === slug) || null;
}

export function getAllProductSlugs() {
  return loadProducts().map((p) => p.slug);
}

export function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}
