// On Windows, Next's static export writes page data as "__next.a/b/__PAGE__.txt", but the browser
// requests "__next.a.b.__PAGE__.txt", so links fail. Flatten them. Does nothing where names are right.
import { readdirSync, renameSync, rmSync } from "node:fs";
import { join, relative, sep } from "node:path";

const dirs = readdirSync("out", { recursive: true, withFileTypes: true })
  .filter((d) => d.isDirectory() && d.name.startsWith("__next."))
  .map((d) => join(d.parentPath, d.name));

for (const dir of dirs) {
  for (const f of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (f.isFile()) renameSync(join(f.parentPath, f.name), `${dir}.${relative(dir, join(f.parentPath, f.name)).split(sep).join(".")}`);
  }
  rmSync(dir, { recursive: true });
}
