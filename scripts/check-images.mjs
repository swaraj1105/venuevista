import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const venuesPath = fileURLToPath(new URL('../src/data/venues.ts', import.meta.url));
const content = await readFile(venuesPath, 'utf8');

const urlPattern = /https:\/\/images\.unsplash\.com\/[^\s'"]+/g;
const urls = content.match(urlPattern) ?? [];

if (urls.length === 0) {
  console.error('No Unsplash image URLs found in src/data/venues.ts');
  process.exit(1);
}

const placeholders = urls.filter((url) => url.includes('REPLACE_WITH'));
if (placeholders.length > 0) {
  for (const url of placeholders) {
    console.error(`PLACEHOLDER ${url}`);
  }
  console.error(`Found ${placeholders.length} unreplaced placeholder URL(s).`);
  process.exit(1);
}

let hasFailure = false;

for (const url of urls) {
  try {
    const response = await fetch(url, {
      method: 'HEAD',
      signal: AbortSignal.timeout(10_000),
    });
    console.log(`${response.status} ${url}`);
    if (response.status !== 200) {
      hasFailure = true;
    }
  } catch (error) {
    const reason = error instanceof Error ? error.name : 'FETCH_ERROR';
    console.error(`ERR (${reason}) ${url}`);
    hasFailure = true;
  }
}

if (hasFailure) {
  process.exit(1);
}