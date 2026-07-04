const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const fs = require("fs");
const express = require("express");
const session = require("express-session");
const rateLimit = require("express-rate-limit");
const multer = require("multer");
const bcrypt = require("bcryptjs");
const { v4: uuidv4 } = require("uuid");

const db = require("./lib/db");
const { requireAdmin } = require("./lib/require-admin");
const csrf = require("./lib/csrf");
const icons = require("./lib/icons");

const app = express();
app.locals.icons = icons;
const PORT = process.env.PORT || 3000;
const IS_PROD = process.env.NODE_ENV === "production";

if (!process.env.SESSION_SECRET || !process.env.ADMIN_PASSWORD_HASH) {
  console.error(
    "Missing SESSION_SECRET or ADMIN_PASSWORD_HASH in .env. Run `npm run set-password -- \"YourPassword\"` first."
  );
  process.exit(1);
}

const PLATFORM_INFO = {
  youtube: { label: "YouTube", icon: "youtube" },
  tiktok: { label: "TikTok", icon: "tiktok" },
  instagram: { label: "Instagram", icon: "instagram" },
  facebook: { label: "Facebook", icon: "facebook" },
  pinterest: { label: "Pinterest", icon: "pinterest" },
};

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.set("trust proxy", 1);

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
    name: "sid",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: IS_PROD,
      maxAge: 1000 * 60 * 60 * 4, // 4 hours
    },
  })
);

app.use(csrf.ensureToken);

app.use((req, res, next) => {
  res.locals.isAdmin = Boolean(req.session.isAdmin);
  res.locals.csrfToken = req.session.csrfToken;
  next();
});

// --- Image upload setup ---
const uploadDir = path.join(__dirname, "public", "uploads");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp", "image/gif": ".gif" }[
      file.mimetype
    ];
    cb(null, `${uuidv4()}${ext || ""}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ok = ["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.mimetype);
    cb(ok ? null : new Error("Only JPG, PNG, WEBP, or GIF images are allowed."), ok);
  },
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: "Too many login attempts. Please try again in 15 minutes.",
});

// --- Public routes ---

app.get("/", (req, res) => {
  res.render("index", { title: "Where did you find us?" });
});

app.get("/platform/:platform", (req, res) => {
  const platform = req.params.platform;
  if (!db.PLATFORMS.includes(platform)) {
    return res.status(404).render("404", { title: "Platform not found" });
  }
  const products = db.getByPlatform(platform);
  res.render("platform", {
    title: PLATFORM_INFO[platform].label + " Picks",
    platform,
    platformLabel: PLATFORM_INFO[platform].label,
    products,
  });
});

// --- Admin auth ---

app.get("/admin/login", (req, res) => {
  if (req.session.isAdmin) return res.redirect("/admin");
  res.render("admin-login", { title: "Admin Login", error: null });
});

app.post("/admin/login", loginLimiter, csrf.verifyToken, async (req, res) => {
  const { password } = req.body;
  const valid = password && (await bcrypt.compare(password, process.env.ADMIN_PASSWORD_HASH));
  if (!valid) {
    return res.status(401).render("admin-login", {
      title: "Admin Login",
      error: "Incorrect password. Please try again.",
    });
  }
  req.session.regenerate((err) => {
    if (err) return res.status(500).render("admin-login", { title: "Admin Login", error: "Something went wrong." });
    req.session.isAdmin = true;
    res.redirect("/admin");
  });
});

app.post("/admin/logout", (req, res) => {
  req.session.destroy(() => res.redirect("/"));
});

// --- Admin dashboard ---

app.get("/admin", requireAdmin, (req, res) => {
  res.render("admin-dashboard", {
    title: "Admin Dashboard",
    products: db.getAll(),
    platforms: db.PLATFORMS,
    platformInfo: PLATFORM_INFO,
    error: null,
    formValues: {},
  });
});

app.post("/admin/products", requireAdmin, (req, res, next) => {
  upload.single("image")(req, res, (err) => {
    if (err) {
      return res.status(400).render("admin-dashboard", {
        title: "Admin Dashboard",
        products: db.getAll(),
        platforms: db.PLATFORMS,
        platformInfo: PLATFORM_INFO,
        error: err.message,
        formValues: req.body,
      });
    }
    next();
  });
}, csrf.verifyToken, (req, res) => {
  const { name, affiliateLink, rating, platform } = req.body;
  const errors = [];

  if (!name || !name.trim()) errors.push("Product name is required.");
  if (!affiliateLink || !/^https:\/\//i.test(affiliateLink.trim())) {
    errors.push("Affiliate link must be a valid https:// URL.");
  }
  if (!db.PLATFORMS.includes(platform)) errors.push("Please choose a valid platform.");
  const ratingNum = parseFloat(rating);
  if (Number.isNaN(ratingNum) || ratingNum < 0 || ratingNum > 5) errors.push("Rating must be between 0 and 5.");
  if (!req.file) errors.push("Please upload a product image.");

  if (errors.length) {
    if (req.file) fs.unlink(req.file.path, () => {});
    return res.status(400).render("admin-dashboard", {
      title: "Admin Dashboard",
      products: db.getAll(),
      platforms: db.PLATFORMS,
      platformInfo: PLATFORM_INFO,
      error: errors.join(" "),
      formValues: req.body,
    });
  }

  db.add({
    id: uuidv4(),
    name: name.trim(),
    imageUrl: `/uploads/${req.file.filename}`,
    affiliateLink: affiliateLink.trim(),
    rating: Math.round(ratingNum * 2) / 2,
    platform,
    createdAt: Date.now(),
  });

  res.redirect("/admin");
});

app.post("/admin/products/:id/delete", requireAdmin, csrf.verifyToken, (req, res) => {
  const removed = db.remove(req.params.id);
  if (removed && removed.imageUrl && removed.imageUrl.startsWith("/uploads/")) {
    const filePath = path.join(__dirname, "public", removed.imageUrl);
    fs.unlink(filePath, () => {});
  }
  res.redirect("/admin");
});

// --- Errors ---

app.use((req, res) => {
  res.status(404).render("404", { title: "Page not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render("error", { title: "Something went wrong", message: "An unexpected error occurred." });
});

app.listen(PORT, () => {
  console.log(`Affiliate site running at http://localhost:${PORT}`);
});
