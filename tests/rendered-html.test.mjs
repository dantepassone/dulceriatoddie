import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the finished Toddie landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Dulcería Toddie/);
  assert.match(html, /Ese momento/);
  assert.match(html, /5492245409371/);
  assert.match(html, /dulceria\.toddie/);
  assert.match(html, /alexiamendoza460@gmail\.com/);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /Versiones veganas/);
  assert.match(html, /Opciones saladas/);
  assert.match(html, /muchas variedades más/);
  assert.doesNotMatch(
    html,
    /Alfajor brownie|Alfacookies|El Nazareno|Empolvados/,
  );
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|Lorem ipsum/);
});

test("keeps contact data centralized and the gallery build-generated", async () => {
  const [config, page, manifest, packageJson] = await Promise.all([
    readFile(new URL("../lib/site-config.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/gallery-manifest.ts", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(config, /whatsappNumber: "5492245409371"/);
  assert.match(config, /instagramHandle: "@dulceria\.toddie"/);
  assert.match(page, /galleryImages\.length > 0/);
  assert.match(manifest, /galleryImages: GalleryImage\[\]/);
  assert.match(packageJson, /"prebuild": "node scripts\/generate-gallery\.mjs"/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});
