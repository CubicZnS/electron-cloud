// Build an offline copy without changing the standalone page or its CDN fallback.
import { readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";

const [deps, dest] = process.argv.slice(2);
const require = createRequire(join(deps, "package.json"));
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const head = html.indexOf('<script type="importmap">');
const moduleTag = '<script type="module">';
const start = html.indexOf(moduleTag);
const end = html.lastIndexOf("</script>");
const source = html.slice(start + moduleTag.length, end);
const loader = source.indexOf("const BASES_CDN =");
const ready = source.indexOf("const OrbitControls = THREE.OrbitControls;");
if (!(head > 0 && start > head && end > start && loader > 0 && ready > loader)
    || !source.includes("openMolRelayCube(file)")) throw new Error("Rebuild Electron Cloud first");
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
const policy = "default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; img-src data: blob:; connect-src 'none'; base-uri 'none'; form-action 'none'";
const prefix = html.slice(0, head).replace("<head>", '<head><meta http-equiv="Content-Security-Policy" content="' + policy + '">');
writeFileSync(join(dest, "index.html"), prefix + '<script defer src="viewer.js">' + html.slice(end));
copyFileSync(join(deps, "node_modules/three/LICENSE"), join(dest, "three-LICENSE.txt"));
copyFileSync(new URL("../LICENSE", import.meta.url), join(dest, "LICENSE.txt"));
