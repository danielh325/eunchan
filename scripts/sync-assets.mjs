// Copies every image referenced by a src/**/*.asset.json pointer into public/,
// so the site does not depend on Lovable's asset storage.
// Run: npm run sync-assets   (only needed after adding images inside Lovable)
import { mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_DIR = path.join(ROOT, "src");
const PUBLIC_DIR = path.join(ROOT, "public");
const ASSET_HOST = process.env.ASSET_HOST ?? "https://eunchan.lovable.app";
const POINTER_SUFFIX = ".asset.json";
const ASSET_URL_PREFIX = "/__l5e/assets-v1/";
const CONCURRENCY = 8;

async function findPointers(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) return findPointers(full);
      return entry.name.endsWith(POINTER_SUFFIX) ? [full] : [];
    }),
  );
  return nested.flat();
}

async function hasExpectedSize(file, size) {
  try {
    return (await stat(file)).size === size;
  } catch {
    return false;
  }
}

async function syncOne(pointerPath) {
  const pointer = JSON.parse(await readFile(pointerPath, "utf8"));
  if (typeof pointer.url !== "string" || !pointer.url.startsWith(ASSET_URL_PREFIX) || pointer.url.includes("..")) {
    throw new Error(`Unexpected asset url in ${pointerPath}: ${pointer.url}`);
  }
  const target = path.join(PUBLIC_DIR, pointer.url);
  if (await hasExpectedSize(target, pointer.size)) return "kept";

  const response = await fetch(ASSET_HOST + pointer.url);
  if (!response.ok) throw new Error(`${response.status} for ${pointer.url}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length !== pointer.size) {
    throw new Error(`Size mismatch for ${pointer.url}: got ${bytes.length}, expected ${pointer.size}`);
  }
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, bytes);
  return "downloaded";
}

async function main() {
  const pointers = await findPointers(SOURCE_DIR);
  const counts = { kept: 0, downloaded: 0 };
  const failures = [];
  for (let i = 0; i < pointers.length; i += CONCURRENCY) {
    const batch = pointers.slice(i, i + CONCURRENCY);
    const results = await Promise.allSettled(batch.map(syncOne));
    results.forEach((result, index) => {
      if (result.status === "fulfilled") counts[result.value] += 1;
      else failures.push(`${path.relative(ROOT, batch[index])}: ${result.reason.message}`);
    });
  }
  console.log(`${pointers.length} assets: ${counts.downloaded} downloaded, ${counts.kept} already present`);
  if (failures.length > 0) {
    console.error(`${failures.length} failed:\n${failures.join("\n")}`);
    process.exit(1);
  }
}

await main();
