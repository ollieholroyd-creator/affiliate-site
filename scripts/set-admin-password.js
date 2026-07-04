// Usage: npm run set-password -- "YourNewPassword"
// Hashes the given password with bcrypt and writes it into .env as
// ADMIN_PASSWORD_HASH. Also makes sure a SESSION_SECRET exists.

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const bcrypt = require("bcryptjs");

const envPath = path.join(__dirname, "..", ".env");
const examplePath = path.join(__dirname, "..", ".env.example");

const password = process.argv[2];

if (!password || password.length < 6) {
  console.error(
    "Please provide a password of at least 6 characters:\n" +
      '  npm run set-password -- "YourNewPassword"'
  );
  process.exit(1);
}

let envContents = fs.existsSync(envPath)
  ? fs.readFileSync(envPath, "utf8")
  : fs.readFileSync(examplePath, "utf8");

const hash = bcrypt.hashSync(password, 12);

function upsert(contents, key, value) {
  const line = `${key}=${value}`;
  const regex = new RegExp(`^${key}=.*$`, "m");
  if (regex.test(contents)) {
    return contents.replace(regex, line);
  }
  return `${contents.trim()}\n${line}\n`;
}

envContents = upsert(envContents, "ADMIN_PASSWORD_HASH", hash);

if (!/^SESSION_SECRET=.+$/m.test(envContents)) {
  const secret = crypto.randomBytes(48).toString("hex");
  envContents = upsert(envContents, "SESSION_SECRET", secret);
}

if (!/^NODE_ENV=.+$/m.test(envContents)) {
  envContents = upsert(envContents, "NODE_ENV", "development");
}

if (!/^PORT=.+$/m.test(envContents)) {
  envContents = upsert(envContents, "PORT", "3000");
}

fs.writeFileSync(envPath, envContents);
console.log("Admin password updated. Restart the server for it to take effect.");
