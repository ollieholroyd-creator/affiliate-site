// One-click publish: deploys this site to Railway (a hosting platform that
// keeps a persistent disk, which this app needs for the products database
// and uploaded images). Wraps the Railway CLI so you only need one command:
//   npm run publish

const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");

function run(args, options = {}) {
  console.log(`\n$ npx @railway/cli ${args.join(" ")}`);
  const result = spawnSync("npx", ["--yes", "@railway/cli@latest", ...args], {
    cwd: root,
    stdio: "inherit",
    shell: process.platform === "win32",
    ...options,
  });
  return result.status === 0;
}

function hasEnvFile() {
  return fs.existsSync(path.join(root, ".env"));
}

console.log("Publishing your affiliate site to Railway...\n");

if (!hasEnvFile()) {
  console.error(
    'No .env file found. Run `npm run set-password -- "YourPassword"` first, then try publishing again.'
  );
  process.exit(1);
}

const isLinked = fs.existsSync(path.join(root, ".railway"));

if (!isLinked) {
  console.log("First-time setup: this will open your browser to log in to Railway,");
  console.log("then create a project for this site.\n");

  if (!run(["login"])) {
    console.error("Login failed or was cancelled. Run `npm run publish` again when ready.");
    process.exit(1);
  }

  if (!run(["init"])) {
    console.error("Could not create a Railway project. Run `npm run publish` again to retry.");
    process.exit(1);
  }

  console.log("\nOne more manual step before your first deploy: add a persistent Volume");
  console.log("in the Railway dashboard for this service, mounted at /app/data and");
  console.log("another mounted at /app/public/uploads - see PUBLISH.md for details.");
  console.log("Also set SESSION_SECRET, ADMIN_PASSWORD_HASH and NODE_ENV=production");
  console.log("as Variables in the Railway dashboard (copy the values from your local .env).\n");
}

if (!run(["up"])) {
  console.error("Deploy failed. See the output above for details.");
  process.exit(1);
}

console.log("\nDeployed! Run `npx @railway/cli domain` to see your live URL,");
console.log("or open the Railway dashboard to connect your own custom domain.");
