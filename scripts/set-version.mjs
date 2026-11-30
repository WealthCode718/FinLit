/**
 * Set the user-facing version and the Android versionCode / iOS build number.
 *
 *   npm run version:set -- 1.2.0
 *   npm run version:set -- 1.2.0 12
 *
 * With one argument, versionCode and CURRENT_PROJECT_VERSION increment by 1.
 */
import { readFileSync, writeFileSync } from "node:fs";

const version = process.argv[2];
const codeArg = process.argv[3];
if (!/^\d+\.\d+\.\d+$/.test(version || "")) {
  console.error("Usage: npm run version:set -- <major.minor.patch> [buildNumber]");
  process.exit(1);
}

function replaceAll(text, pattern, next) {
  if (!pattern.test(text)) throw new Error(`Pattern not found: ${pattern}`);
  return text.replace(pattern, next);
}

const pkgPath = "package.json";
const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
pkg.version = version;
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");

const gradlePath = "android/app/build.gradle";
let gradle = readFileSync(gradlePath, "utf8");
const codeMatch = gradle.match(/versionCode\s*=?\s*(\d+)/);
if (!codeMatch) throw new Error("versionCode not found in android/app/build.gradle");
const code = codeArg ? String(parseInt(codeArg, 10)) : String(parseInt(codeMatch[1], 10) + 1);
if (!/^\d+$/.test(code)) throw new Error("build number must be an integer");

gradle = replaceAll(gradle, /versionCode\s*=?\s*\d+/, (m) =>
  m.includes("=") ? `versionCode = ${code}` : `versionCode ${code}`
);
gradle = replaceAll(gradle, /versionName\s*=?\s*"[^"]*"/, (m) =>
  m.includes("=") ? `versionName = "${version}"` : `versionName "${version}"`
);
writeFileSync(gradlePath, gradle);

const pbxPath = "ios/App/App.xcodeproj/project.pbxproj";
let pbx = readFileSync(pbxPath, "utf8");
if (!pbx.includes("MARKETING_VERSION")) throw new Error("MARKETING_VERSION not found in the Xcode project");
pbx = pbx.replace(/MARKETING_VERSION = [^;]+;/g, `MARKETING_VERSION = ${version};`);
pbx = pbx.replace(/CURRENT_PROJECT_VERSION = [^;]+;/g, `CURRENT_PROJECT_VERSION = ${code};`);
writeFileSync(pbxPath, pbx);

console.log(`Version ${version} (build ${code})`);
