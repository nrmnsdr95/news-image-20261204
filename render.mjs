// Renders broadsheet.html to a deterministic 1024x1024 lossless entry.png using headless Chrome.
import { spawnSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const rootDir = dirname(fileURLToPath(import.meta.url));
const htmlPath = join(rootDir, 'broadsheet.html');
const outPath = join(rootDir, 'entry.png');

if (!existsSync(CHROME_PATH)) {
  throw new Error(`Chrome binary not found at ${CHROME_PATH}`);
}
if (!existsSync(htmlPath)) {
  throw new Error(`Missing broadsheet source at ${htmlPath}`);
}

const fileUrl = pathToFileURL(htmlPath).href;
const chromeArgs = [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
  '--window-size=1024,1024',
  `--screenshot=${outPath}`,
  fileUrl,
];

const res = spawnSync(CHROME_PATH, chromeArgs, { stdio: 'inherit' });
if (res.status !== 0) {
  throw new Error(`Chrome render exited with status ${res.status}`);
}

const sizeBytes = statSync(outPath).size;
console.log(`Rendered ${outPath} (${sizeBytes.toLocaleString('en-US')} bytes)`);
