// Verifica la cartella dist dopo la compilazione. Nessuna richiesta a servizi esterni.
import { readFileSync, readdirSync, copyFileSync } from "node:fs";
import { strict as assert } from "node:assert";
import { join, sep } from "node:path";

const read = (file) => readFileSync(join("dist", file), "utf8");
const expected = JSON.parse(readFileSync(new URL("./routes.json", import.meta.url), "utf8"));
const files = readdirSync("dist", { recursive: true }).map((name) => name.split(sep).join("/"));
const routes = files
  .filter((f) => /(^|\/)index\.html$/.test(f))
  .map((f) => "/" + f.slice(0, -10))
  .sort();
assert.deepEqual(routes, expected, "Controllare gli indirizzi rispetto a scripts/routes.json");
assert(!files.some((f) => /area-riservata|ReservedArea/i.test(f)));
const pages = new Map(routes.map((route) => [route, read(route + "index.html")]));
const origin = "https://gigio-code.github.io";
let links = 0;
for (const [route, html] of pages) {
  assert(!/Contenuto in costruzione|area-riservata|ReservedArea/i.test(html), route);
  for (const tag of ["main", "footer", "h1"]) {
    assert.equal(html.split("</" + tag + ">").length, 2, route + " " + tag);
  }
  assert(html.includes('rel="canonical" href="' + origin + route + '"'), route);
  assert(html.includes('class="shell footer-legal"'), route);
  assert((html.match(/class="shell care-note"/g) || []).length <= 1, route);
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
    const url = new URL(href, origin + route);
    if (url.origin !== origin) continue;
    const dest = pages.get(url.pathname.replace(/\/?$/, "/"));
    assert(dest, route + " → " + href);
    if (url.hash)
      assert(dest.includes('id="' + decodeURIComponent(url.hash.slice(1)) + '"'), route + " → " + href);
    links++;
  }
  for (const [, asset] of html.matchAll(/(?:src|href|component-url|renderer-url)="\/(.+?)"/g)) {
    if (asset.startsWith("_astro/")) assert(files.includes(asset), asset);
  }
}
assert(!pages.get("/").includes("<iframe"), "Caricare Spotify soltanto su richiesta");
assert.equal((pages.get("/i-cinque-anni/").match(/year-entry/g) || []).length, 5);
const sitemap = read("sitemap-0.xml");
for (const route of routes) assert(sitemap.includes("<loc>" + origin + route + "</loc>"), route);
copyFileSync("dist/sitemap-0.xml", "dist/sitemap.xml");
console.log(routes.length + " pagine verificate, " + links + " collegamenti interni.");

for (const [url, count] of [
  ["/mito-e-sacro/sacro-profano/", 8],
  ["/dio-coscienza-liberta/coscienza/", 10],
]) {
  const gallery = pages.get(url);
  const illustrations = [...gallery.matchAll(/<img\b[^>]*src="\/((?:scene|coscienza)\/[^"]+)"[^>]*>/g)];
  assert.equal(new Set(illustrations.map((match) => match[1])).size, count);
  for (const [image, file] of illustrations) {
    assert(files.includes(file), file);
    assert(/alt="[^"]+"/.test(image), file);
  }
}
