// Runtime entry for make.fun news-image-20261204 (Node 22 stdlib only).
// Copies the pre-rendered broadsheet image deterministically to $MAKEFUN_OUTPUT_DIR/entry.png
// and verifies PNG/JPEG format, dimensions, and byte limits locally.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1_048_576;
const MAX_WIDTH = 1024;
const MAX_HEIGHT = 1024;

interface ImageDims {
  kind: 'PNG' | 'JPEG';
  width: number;
  height: number;
}

function inspectImageHeader(buf: Buffer): ImageDims | null {
  const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (buf.length >= 24 && buf.subarray(0, 8).equals(pngMagic) && buf.toString('ascii', 12, 16) === 'IHDR') {
    return {
      kind: 'PNG',
      width: buf.readUInt32BE(16),
      height: buf.readUInt32BE(20),
    };
  }

  if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    let cursor = 2;
    while (cursor + 9 <= buf.length && buf[cursor] === 0xff) {
      const marker = buf[cursor + 1]!;
      if (marker === 0xff) {
        cursor += 1;
      } else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
        cursor += 2;
      } else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return {
          kind: 'JPEG',
          width: buf.readUInt16BE(cursor + 7),
          height: buf.readUInt16BE(cursor + 5),
        };
      } else if (marker === 0xd9 || marker === 0xda) {
        return null;
      } else {
        cursor += 2 + buf.readUInt16BE(cursor + 2);
      }
    }
  }

  return null;
}

function validateEntryFile(filePath: string): string[] {
  const problems: string[] = [];
  const stats = statSync(filePath);
  if (stats.size > MAX_BYTES) {
    problems.push(`byte cap exceeded: ${stats.size} > ${MAX_BYTES}`);
  }
  const bytes = readFileSync(filePath);
  const dims = inspectImageHeader(bytes);
  if (!dims) {
    problems.push('invalid image signature: expected PNG or JPEG');
  } else {
    if (dims.width < 1 || dims.height < 1) {
      problems.push(`invalid dimensions: ${dims.width}x${dims.height}`);
    }
    if (dims.width > MAX_WIDTH || dims.height > MAX_HEIGHT) {
      problems.push(`dimensions exceed limit: ${dims.width}x${dims.height} > ${MAX_WIDTH}x${MAX_HEIGHT}`);
    }
    if (dims.kind === 'PNG' && !bytes.subarray(Math.max(0, bytes.length - 12)).includes(Buffer.from('IEND'))) {
      problems.push('truncated PNG: missing IEND trailer chunk');
    }
    if (dims.kind === 'JPEG' && (bytes[bytes.length - 2] !== 0xff || bytes[bytes.length - 1] !== 0xd9)) {
      problems.push('truncated JPEG: missing EOI marker');
    }
  }
  return problems;
}

const repoRoot = dirname(fileURLToPath(import.meta.url));
const sourceImage = join(repoRoot, 'entry.png');
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const targetImage = join(targetDir, 'entry.png');

mkdirSync(targetDir, { recursive: true });
copyFileSync(sourceImage, targetImage);

const issues = validateEntryFile(sourceImage);
if (issues.length > 0) {
  console.error(`Gate validation warnings for entry.png:\n  - ${issues.join('\n  - ')}`);
}
