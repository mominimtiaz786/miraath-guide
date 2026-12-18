/**
 * Submit URLs to IndexNow (Bing, Yandex, Seznam, Naver and others share one
 * endpoint). Bing feeds ChatGPT and Copilot search, so this speeds up both.
 *
 * Usage:
 *   node scripts/indexnow.mjs                 # every URL in public/sitemap.xml
 *   node scripts/indexnow.mjs /learn/awl ...  # only these paths or full URLs
 *   node scripts/indexnow.mjs --dry-run       # print the payload, send nothing
 *
 * Submit only new or changed URLs after the first run; re-sending unchanged
 * pages again and again gets ignored. The key file must already be live on
 * production (public/<key>.txt), so run this after the deploy, not before.
 */
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const KEY = '78dcc70737cd4a01b8f94311c9d7c2d4';
const HOST = 'miraath-guide.islamictools.app';
const SITE_URL = `https://${HOST}`;
const KEY_LOCATION = `${SITE_URL}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const workspaceRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const requested = args.filter((arg) => !arg.startsWith('--'));

const sitemapUrls = () => {
  const sitemap = readFileSync(resolve(workspaceRoot, 'public/sitemap.xml'), 'utf8');
  return [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim());
};

const toUrl = (value) => {
  const url = new URL(value, SITE_URL);
  if (url.host !== HOST) throw new Error(`${value} is not on ${HOST}`);
  return url.href;
};

const urlList = [...new Set(requested.length ? requested.map(toUrl) : sitemapUrls())];
if (!urlList.length) throw new Error('No URLs to submit.');

const payload = { host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList };

if (dryRun) {
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}

const keyResponse = await fetch(KEY_LOCATION, { cache: 'no-store' });
const keyText = keyResponse.ok ? (await keyResponse.text()).trim() : '';
if (keyText !== KEY) {
  console.error(`Key file not live at ${KEY_LOCATION} (HTTP ${keyResponse.status}). Deploy first.`);
  process.exit(1);
}

const response = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});
const body = await response.text();

// 200 = accepted, 202 = accepted while the key is being verified (normal on first use).
if (response.status === 200 || response.status === 202) {
  console.log(`IndexNow accepted ${urlList.length} URL(s): HTTP ${response.status}`);
} else {
  console.error(`IndexNow rejected the submission: HTTP ${response.status} ${body}`);
  process.exit(1);
}
