// Run before a store upload: npm run release:check
// Fails while a Google test AdMob number is left, the four numbers don't belong together,
// or a generated copy of index.html is out of date. Another folder can be checked with
// `node scripts/release-check.js <folder>`.
const fs = require("fs");
const path = require("path");

const root = path.resolve(process.argv[2] || path.join(__dirname, ".."));
const TEST_PUBLISHER = "3940256099942544";
const COPIES = [
  "www/index.html",
  "android/app/src/main/assets/public/index.html",
  "ios/App/App/public/index.html",
];
const NUMBERS = [
  { name: "Android app ID", platform: "Android", kind: "app", file: "android/app/src/main/res/values/strings.xml", key: "admob_app_id",
    find: /<string name="admob_app_id">([^<]*)<\/string>/g },
  { name: "Android ad unit", platform: "Android", kind: "unit", file: "index.html", key: "ADMOB_REWARD_AD_UNIT_ANDROID",
    find: /\bvar\s+ADMOB_REWARD_AD_UNIT_ANDROID\s*=\s*["']([^"']*)["']/g },
  { name: "iOS app ID", platform: "iOS", kind: "app", file: "ios/App/App/Info.plist", key: "GADApplicationIdentifier",
    find: /<key>GADApplicationIdentifier<\/key>\s*<string>([^<]*)<\/string>/g },
  { name: "iOS ad unit", platform: "iOS", kind: "unit", file: "index.html", key: "ADMOB_REWARD_AD_UNIT_IOS",
    find: /\bvar\s+ADMOB_REWARD_AD_UNIT_IOS\s*=\s*["']([^"']*)["']/g },
];
const FORMATS = {
  app: { re: /^ca-app-pub-(\d{16})~\d{10}$/, text: "ca-app-pub-<16 digits>~<10 digits>" },
  unit: { re: /^ca-app-pub-(\d{16})\/\d{10}$/, text: "ca-app-pub-<16 digits>/<10 digits>" },
};

const errors = [];
function read(file) {
  try { return fs.readFileSync(path.join(root, file)); } catch (e) { return null; }
}

for (const n of NUMBERS) {
  const where = `${n.name} (${n.file}, ${n.key})`;
  const text = read(n.file);
  if (text === null) { errors.push(`${where}: the file is missing.`); continue; }
  const found = [...text.toString("utf8").replace(/<!--[\s\S]*?-->/g, "").matchAll(n.find)];
  if (found.length !== 1) { errors.push(`${where}: expected one value, found ${found.length}.`); continue; }
  n.value = found[0][1].trim();
  if (n.value.includes(TEST_PUBLISHER)) errors.push(`${where}: still Google's test number, ${n.value}`);
  const match = FORMATS[n.kind].re.exec(n.value);
  if (match) n.publisher = match[1];
  else errors.push(`${where}: "${n.value}" is not in the form ${FORMATS[n.kind].text}`);
}

const known = NUMBERS.filter((n) => n.publisher);
if (new Set(known.map((n) => n.publisher)).size > 1)
  errors.push("The numbers belong to different AdMob publishers:\n" + known.map((n) => `      ${n.name}: ${n.publisher}`).join("\n"));

for (const kind of ["app", "unit"]) {
  const [android, ios] = ["Android", "iOS"].map((p) => NUMBERS.find((n) => n.platform === p && n.kind === kind));
  if (android.value && android.value === ios.value)
    errors.push(`${android.name} and ${ios.name} are the same number, ${ios.value}: each platform needs its own.`);
}

const source = read("index.html");
for (const file of COPIES) {
  const copy = read(file);
  if (copy === null) errors.push(`${file} is missing: run npm run cap:sync`);
  else if (source && !source.equals(copy)) errors.push(`${file} differs from index.html: run npm run cap:sync`);
}

if (errors.length) {
  console.error(`Not ready for release, ${errors.length} problem(s):\n` + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}
console.log("Ready for release: the AdMob numbers and the generated copies are in order.");
