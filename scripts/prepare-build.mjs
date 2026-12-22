import { join, resolve } from "node:path";
import { existsSync, readdirSync, realpathSync, unlinkSync } from "node:fs";

// OneDrive reports directories as reparse points. Next cannot reliably remove
// them here, but it will serve stale HTML if its runtime route files survive.
const root = realpathSync(process.cwd());
const cache = resolve(root, ".next/server/route-cache");
if (
  process.platform === "win32" &&
  /[\\/]OneDrive([\\/]| - )/i.test(root) &&
  existsSync(cache) &&
  realpathSync(cache) === cache
) {
  clearResponses(cache);
}
function clearResponses(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isSymbolicLink() || realpathSync(file) !== file) continue;
    if (entry.isDirectory()) clearResponses(file);
    else if (entry.isFile()) unlinkSync(file);
  }
}
