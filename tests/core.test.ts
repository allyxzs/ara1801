import { test } from "node:test";
import assert from "node:assert/strict";
import { buildBoard, demoRequest, departuresOf, parseTime, fmtTime } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("time parse/format roundtrip", () => {
  assert.equal(parseTime("07:42"), 462);
  assert.equal(fmtTime(462), "07:42");
  assert.throws(() => parseTime("7h42"));
});

test("demo board sorted by next bus, 204 first", () => {
  const res = buildBoard(demoRequest());
  assert.equal(res.lines[0].line, "204");
  assert.equal(res.lines[0].next[0].time, "07:45");
  assert.equal(res.lines[0].next[0].in_min, 3);
  // 518 departs 06:10 + 30min steps: 07:40 already gone at 07:42, next 08:10
  assert.equal(res.lines.find((l) => l.line === "518")!.next[0].time, "08:10");
  assert.equal(res.lines.find((l) => l.line === "101")!.next[0].time, "07:50");
  assert.equal(res.lines.find((l) => l.line === "101")!.next[0].in_min, 8);
});

test("departure counts and span", () => {
  const res = buildBoard(demoRequest());
  const l101 = res.lines.find((l) => l.line === "101")!;
  assert.equal(l101.departures, 110); // 05:30..23:40 every 10 = 109 steps + 1
  assert.equal(l101.span_hours, 18.2);
  assert.equal(res.total_departures, res.lines.reduce((s, l) => s + l.departures, 0));
});

test("extra departure creates irregular gaps", () => {
  const res = buildBoard(demoRequest());
  const l310 = res.lines.find((l) => l.line === "310")!;
  assert.ok(l310.irregular_gaps >= 2);
  assert.equal(departuresOf({ line: "x", destination: "y", first: "06:00", last: "07:00", headway_min: 30 }).length, 3);
});

test("status before first and after last", () => {
  const early = buildBoard({ now: "04:00", lines: demoRequest().lines });
  assert.ok(early.lines.every((l) => l.status === "notstarted"));
  const late = buildBoard({ now: "23:59", lines: demoRequest().lines });
  assert.ok(late.lines.every((l) => l.status === "ended" && l.next.length === 0));
});

test("errors", () => {
  assert.throws(() => buildBoard({ now: "07:00", lines: [] }));
  assert.throws(() => buildBoard({ now: "07:00", lines: [{ line: "1", destination: "x", first: "08:00", last: "07:00", headway_min: 10 }] }));
});

test("grafico deterministic", () => {
  const res = buildBoard(demoRequest());
  assert.equal(graficoSvg(res), graficoSvg(res));
  assert.ok(graficoSvg(res).includes("departures per hour"));
});
