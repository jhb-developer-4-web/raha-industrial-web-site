// Next's static export on Windows writes page-prefetch files into nested folders
// (__next.about/__PAGE__.txt) while the browser asks for a flat name
// (__next.about.__PAGE__.txt). Flatten them. On Linux/macOS there is nothing to do.
import { readdirSync, renameSync, rmSync } from "node:fs";
import { join, relative, sep } from "node:path";

let moved = 0;

function flatten(base, dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) flatten(base, full);
    else {
      renameSync(full, join(base, relative(base, full).split(sep).join(".")));
      moved++;
    }
  }
}

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      flatten(dir, full);
      rmSync(full, { recursive: true });
    } else walk(full);
  }
}

walk("out");
if (moved) console.log(`postbuild: flattened ${moved} prefetch files`);
