// Build an offline copy without changing the standalone page or its CDN fallback.
import { readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";

const [deps, dest] = process.argv.slice(2);
const require = createRequire(join(deps, "package.json"));
const fragment = name => readFileSync(new URL("../parts/" + name, import.meta.url), "utf8");
const source = ["02_data.js", "03_core.js", "03b_cube.js", "04_glsl.js", "05_render.js", "molrelay.js"]
  .map(fragment).join("\n");
const loader = source.indexOf("const BASES_CDN =");
const ready = source.indexOf("const OrbitControls = THREE.OrbitControls;");
if (loader < 0 || ready <= loader) throw new Error("Unexpected three.js loader");
const addons = [...source.slice(loader, ready).matchAll(/"(\/examples\/jsm\/[^"]+\.js)"/g)];
if (!addons.length) throw new Error("No three.js addons found");
const imports = ['import * as core from "three";',
  ...addons.map(([_, path], i) => 'import * as addon' + i + ' from "three' + path + '";'),
  'const THREE = Object.assign({}, core,' + addons.map((_, i) => 'addon' + i).join(",") + ');'];
const js = source.slice(0, loader) + imports.join("\n") + source.slice(ready);
require("esbuild").buildSync({
  stdin: { contents: js, resolveDir: deps }, bundle: true, format: "iife", target: "safari16",
  outfile: join(dest, "viewer.js"), minify: true,
});
writeFileSync(join(dest, "index.html"), fragment("molrelay.html"));
copyFileSync(join(deps, "node_modules/three/LICENSE"), join(dest, "three-LICENSE.txt"));
copyFileSync(new URL("../LICENSE", import.meta.url), join(dest, "LICENSE.txt"));
