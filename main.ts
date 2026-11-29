// main.ts — news-image-20261129 entry program (Node 22, stdlib only).
// Copies the pre-rendered front page entry.png to the output directory.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const src = new URL("./entry.png", import.meta.url).pathname;
  const dest = join(outDir, "entry.png");

  mkdirSync(outDir, { recursive: true });
  copyFileSync(src, dest);

  const bytes = readFileSync(dest);
  if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) {
    console.error("entry.png failed PNG magic check after copy");
    process.exit(1);
  }
  // The copy must be complete, not just a valid-looking prefix.
  if (bytes.length !== statSync(src).size) {
    console.error(
      `entry.png size mismatch after copy: ${bytes.length} vs ${statSync(src).size}`,
    );
    process.exit(1);
  }
  console.log(`wrote ${dest} (${bytes.length} bytes)`);
}

main();
