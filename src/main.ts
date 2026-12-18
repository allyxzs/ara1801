import { readFileSync, writeFileSync } from "node:fs";
import { buildBoard, demoRequest, type BoardRequest, type BoardResult } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

function printBoard(res: BoardResult): void {
  console.log("reference time " + res.now + " · " + res.lines.length + " lines · " + res.total_departures + " departures/day");
  for (const l of res.lines) {
    const next = l.next.map((d) => d.time + " (in " + d.in_min + " min)").join(" · ") || "—";
    console.log(l.line.padEnd(5) + l.destination.padEnd(16) + "next " + next +
      " · first " + l.first + " last " + l.last + " every " + l.headway_min + " min · " +
      l.departures + " departures · span " + l.span_hours + "h · " + l.status +
      (l.irregular_gaps ? " · " + l.irregular_gaps + " irregular gaps (max " + l.max_gap_min + " min)" : ""));
  }
}

const cmd = process.argv[2] ?? "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1801 1.0.0");
  else if (cmd === "demo") {
    console.log("ARA 1801 — Bus Stop Departure Board (demo, 2026-12-18)");
    printBoard(buildBoard(demoRequest()));
  } else if (cmd === "board") {
    const file = process.argv[3];
    if (!file) { console.error("usage: ara1801 board exemplo/partidas.json"); process.exit(2); }
    printBoard(buildBoard(JSON.parse(readFileSync(file, "utf8")) as BoardRequest));
  } else if (cmd === "grafico") {
    const svg = graficoSvg(buildBoard(demoRequest()));
    if (process.argv[3]) { writeFileSync(process.argv[3], svg); console.log("grafico written to " + process.argv[3]); }
    else process.stdout.write(svg);
  } else if (cmd === "serve") serve();
  else { console.error("usage: ara1801 [demo|board <file>|grafico [path]|serve|--version]"); process.exit(2); }
} catch (e) {
  console.error(e instanceof Error ? e.message : String(e));
  process.exit(1);
}
