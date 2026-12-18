import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pageHTML } from "../src/pagina.ts";

test("page has EN/PT/ES selector and saved preference", () => {
  for (const frag of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "ara1801-lang", '"en":{', '"pt":{', '"es":{']) {
    assert.ok(pageHTML.includes(frag), frag);
  }
});

test("every i18n key exists in all 3 languages", () => {
  const seg = pageHTML.split("const I18N=")[1].split(";\nlet lang")[0];
  for (const key of ["title", "subtitle", "hero", "board", "line", "destination", "next", "away", "minutes", "first", "last", "headway", "departures", "span", "status", "running", "ended", "notstarted", "now", "try", "tryhint", "run", "ok", "err", "limits"]) {
    assert.equal(seg.split('"' + key + '":').length - 1, 3, key);
  }
});

test("readmes exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(f, "utf8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif", "assets/print.png", "assets/grafico.svg"]) {
      assert.ok(txt.includes(link), f + " missing " + link);
    }
  }
});
