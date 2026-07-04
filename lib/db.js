const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "..", "data", "products.json");

const PLATFORMS = ["youtube", "tiktok", "instagram", "facebook", "pinterest"];

function readAll() {
  if (!fs.existsSync(DB_PATH)) return [];
  const raw = fs.readFileSync(DB_PATH, "utf8").trim();
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch (err) {
    console.error("Failed to parse products.json, starting fresh.", err);
    return [];
  }
}

function writeAll(products) {
  fs.writeFileSync(DB_PATH, JSON.stringify(products, null, 2));
}

function getAll() {
  return readAll().sort((a, b) => b.createdAt - a.createdAt);
}

function getByPlatform(platform) {
  return getAll().filter((p) => p.platform === platform);
}

function getById(id) {
  return readAll().find((p) => p.id === id);
}

function add(product) {
  const products = readAll();
  products.push(product);
  writeAll(products);
  return product;
}

function remove(id) {
  const products = readAll();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;
  const [removed] = products.splice(index, 1);
  writeAll(products);
  return removed;
}

module.exports = { PLATFORMS, getAll, getByPlatform, getById, add, remove };
