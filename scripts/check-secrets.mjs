import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";

const MAX_FILE_BYTES = 1024 * 1024;
const IGNORED_FILES = new Set([
  "package-lock.json",
  ".env.example",
  "scripts/check-secrets.mjs",
]);

function hasSecretPattern(line) {
  if (/(?:postgres|postgresql):\/\//i.test(line) && !line.includes("YOUR_")) {
    return true;
  }
  if (/neon\.tech/i.test(line)) {
    return true;
  }
  if (line.includes("BEGIN PRIVATE KEY")) {
    return true;
  }
  if (line.includes("SECRET") && /[0-9a-fA-F]{64,}/.test(line)) {
    return true;
  }
  if (line.includes("dangerouslySetInnerHTML")) {
    return true;
  }
  return false;
}

const rawList = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" });
const trackedFiles = rawList.split("\0").filter(Boolean);
const violations = [];

for (const file of trackedFiles) {
  const normalized = file.replaceAll("\\", "/");
  if (IGNORED_FILES.has(normalized)) {
    continue;
  }

  let stats;
  try {
    stats = statSync(file);
  } catch {
    continue;
  }

  if (!stats.isFile() || stats.size > MAX_FILE_BYTES) {
    continue;
  }

  const buffer = readFileSync(file);
  if (buffer.includes(0)) {
    continue;
  }

  const lines = buffer.toString("utf8").split(/\r?\n/);
  for (let i = 0; i < lines.length; i += 1) {
    if (hasSecretPattern(lines[i])) {
      violations.push(`${normalized}:${i + 1}`);
    }
  }
}

if (violations.length > 0) {
  for (const entry of violations) {
    process.stderr.write(`${entry}\n`);
  }
  process.exit(1);
}