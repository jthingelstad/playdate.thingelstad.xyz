import { readFileSync } from "node:fs";
import { ORIGIN } from "../src/site.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {
  cacheControl,
  prepareObject,
  publicationOrder,
} from "../tools/delivery-plan.mjs";
import { PAGES } from "../src/pages.mjs";
import { games } from "../src/games.mjs";
import { analytics } from "../src/layout.mjs";

test("pages publish after the files they name", () => {
  assert.deepEqual(publicationOrder(["index.html", "style.css", "a/b.png"]), [
    "a/b.png",
    "style.css",
    "index.html",
  ]);
});

test("pages revalidate; fonts keep", () => {
  assert.match(cacheControl("index.html"), /max-age=0/);
  assert.match(cacheControl("style.css"), /max-age=0/);
  assert.match(cacheControl("fonts/LondrinaSolid-Black.woff2"), /2592000/);
});

test("unsafe or untyped keys are refused", () => {
  assert.throws(() => prepareObject("../x.html", Buffer.from("")));
  assert.throws(() => prepareObject("x.exe", Buffer.from("")));
});

test("no analytics until asked for and configured", () => {
  assert.equal(analytics(false), "");
});

// Be honest about the game: nothing promised that is not built or decided.
test("copy promises no release, price, Catalog listing or unbuilt feature", () => {
  const html = PAGES.map((p) => p.render({ tinylytics: false })).join("\n");
  const text = html.replace(/<[^>]+>/g, " ");
  for (const word of [
    /coming soon/i,
    /\bcatalog\b/i,
    /\$\d/,
    /\bprice\b/i,
    /\bbuy\b/i,
    /pre-?order/i,
    /available (now|on)/i,
    /\bdownload (it|now|here)\b/i,
  ])
    assert.doesNotMatch(text, word);
  assert.match(text, /no release date/);
  // A build to try is a test build, never a release (Jamie, 2026-11-14:
  // friends sideload it).
  assert.match(text, /test build/);
  for (const game of games) assert.notEqual(game.status, "Released");
});

test("a test build links the verified sideload archive shipped with the site", () => {
  for (const game of games.filter((g) => g.build)) {
    const { url, file, version } = game.build;
    const key = `${game.slug}/downloads/${file}`;
    assert.equal(url, `${ORIGIN}/${key}`);
    assert.ok(file.includes(version) && file.endsWith(".pdx.zip"));
    const archive = prepareObject(key, readFileSync(`public/${key}`));
    assert.equal(archive.ContentType, "application/zip");
    assert.equal(archive.Metadata.sha256, game.build.sha256);
    assert.equal(
      game.build.size,
      `${Math.round(archive.Body.length / 1024)} KB`,
    );
    const page = PAGES.find((p) => p.path === `/${game.slug}/`);
    const html = page.render({ tinylytics: false });
    assert.ok(html.includes(`href="${url}"`), "the page links the build");
  }
});

test("Throwing Wood warns before the download and shows the build's reel", () => {
  const { url, version } = games.find((g) => g.slug === "throwing-wood").build;
  const html = PAGES.find((p) => p.path === "/throwing-wood/").render({
    tinylytics: false,
  });
  const warning = html.indexOf("Finish your match before updating.");
  assert.ok(warning >= 0 && warning < html.indexOf(url));
  assert.match(html, /can’t resume a match started in 1\.7\.1/);
  assert.ok(html.includes(`/reel/throwing-wood-${version}.mp4`));
});

test("the gameplay reel plays inline on phones, from this site", () => {
  const html = PAGES.find((p) => p.path === "/throwing-wood/").render({
    tinylytics: false,
  });
  const video = html.match(/<video\b[^>]*>/)[0];
  for (const attribute of [
    "autoplay",
    "muted",
    "loop",
    "playsinline",
    "controls",
  ])
    assert.match(video, new RegExp(`\\s${attribute}\\b`), attribute);
  assert.match(video, /src="\/throwing-wood\/reel\/[^"]+\.mp4"/);
  assert.match(video, /poster="\/throwing-wood\/reel\/[^"]+-poster\.png"/);
  // The reel sits above the download.
  assert.ok(html.indexOf("<video") < html.indexOf(" download>"));
});

test("the edge function's redirect stays on this site", () => {
  const template = JSON.parse(readFileSync("infra/site.json", "utf8"));
  const handler = new Function(
    `${template.Resources.ViewerRequestFunction.Properties.FunctionCode}; return handler;`,
  )();
  const ask = (uri, querystring = {}) =>
    handler({ request: { uri, querystring } });
  assert.equal(ask("/throwing-wood").headers.location.value, "/throwing-wood/");
  assert.equal(
    ask("/throwing-wood", { a: { value: "1" } }).headers.location.value,
    "/throwing-wood/?a=1",
  );
  // "//host/x" and "/\host/x" in a Location header send a browser to host.
  assert.equal(
    ask("//example.com/x").headers.location.value,
    "/example.com/x/",
  );
  assert.equal(
    ask("/\\example.com/x").headers.location.value,
    "/example.com/x/",
  );
  assert.equal(ask("/throwing-wood/").uri, "/throwing-wood/index.html");
});
