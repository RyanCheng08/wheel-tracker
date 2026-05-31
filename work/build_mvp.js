const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = process.cwd();
const htmlPath = fs.existsSync(path.join(root, "index.html"))
  ? path.join(root, "index.html")
  : path.join(root, "outputs", "nvda-wheel-mvp", "index.html");

if (!fs.existsSync(htmlPath)) {
  throw new Error(`Missing MVP HTML: ${htmlPath}`);
}

const html = fs.readFileSync(htmlPath, "utf8");
const requiredFragments = [
  "NVDA Wheel MVP",
  "data-action=\"load-demo\"",
  "Wheel Cycles",
  "Trade Ledgers",
  "Reviews",
  "localStorage",
  "generateNotifications",
  "cycleMetrics"
];

for (const fragment of requiredFragments) {
  if (!html.includes(fragment)) {
    throw new Error(`Build check failed: missing "${fragment}"`);
  }
}

const scriptMatch = html.match(/<script>([\s\S]*)<\/script>/);
if (!scriptMatch) {
  throw new Error("Build check failed: inline script was not found");
}

new vm.Script(scriptMatch[1], { filename: "index.inline.js" });

const report = {
  builtAt: new Date().toISOString(),
  html: path.relative(root, htmlPath),
  bytes: Buffer.byteLength(html),
  type: "static-html-mvp"
};

const reportPath = path.join(root, "work", "build-report.json");
fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`);

console.log(`Build ok: ${report.html} (${report.bytes} bytes)`);
