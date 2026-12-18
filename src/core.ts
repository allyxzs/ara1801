export interface LineInput {
  line: string;
  destination: string;
  first: string;
  last: string;
  headway_min: number;
  extra?: string[];
}
export interface BoardRequest { now: string; lines: LineInput[]; }
export interface Departure { time: string; in_min: number; }
export interface LineBoard {
  line: string; destination: string; first: string; last: string;
  headway_min: number; departures: number; span_hours: number;
  status: "running" | "ended" | "notstarted";
  next: Departure[]; max_gap_min: number; irregular_gaps: number;
}
export interface BoardResult {
  now: string; lines: LineBoard[]; total_departures: number;
  departures_per_hour: { hour: number; count: number }[];
}

export function parseTime(s: string): number {
  const m = /^(\d{1,2}):(\d{2})$/.exec(s.trim());
  if (!m) throw new Error("invalid time: " + s);
  const h = Number(m[1]), min = Number(m[2]);
  if (h > 29 || min > 59) throw new Error("invalid time: " + s);
  return h * 60 + min;
}
export function fmtTime(total: number): string {
  const h = Math.floor(total / 60), m = total % 60;
  return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
}

export function departuresOf(l: LineInput): number[] {
  const first = parseTime(l.first), last = parseTime(l.last);
  if (l.headway_min <= 0) throw new Error("line " + l.line + ": headway_min must be positive");
  if (last < first) throw new Error("line " + l.line + ": last before first");
  const out: number[] = [];
  for (let t = first; t <= last; t += l.headway_min) out.push(t);
  for (const e of l.extra ?? []) {
    const t = parseTime(e);
    if (!out.includes(t)) out.push(t);
  }
  return out.sort((x, y) => x - y);
}

export function buildBoard(req: BoardRequest): BoardResult {
  if (!req.lines || req.lines.length === 0) throw new Error("no lines provided");
  const now = parseTime(req.now);
  const perHour = new Map<number, number>();
  const lines: LineBoard[] = req.lines.map((l) => {
    const deps = departuresOf(l);
    for (const t of deps) {
      const h = Math.floor(t / 60);
      perHour.set(h, (perHour.get(h) ?? 0) + 1);
    }
    let maxGap = 0, irregular = 0;
    for (let i = 1; i < deps.length; i++) {
      const gap = deps[i] - deps[i - 1];
      if (gap > maxGap) maxGap = gap;
      if (gap !== l.headway_min) irregular++;
    }
    const first = deps[0], last = deps[deps.length - 1];
    const status = now < first ? "notstarted" : now > last ? "ended" : "running";
    const next = deps.filter((t) => t >= now).slice(0, 3)
      .map((t) => ({ time: fmtTime(t), in_min: t - now }));
    return {
      line: l.line, destination: l.destination, first: fmtTime(first), last: fmtTime(last),
      headway_min: l.headway_min, departures: deps.length,
      span_hours: Math.round(((last - first) / 60) * 10) / 10,
      status, next, max_gap_min: maxGap, irregular_gaps: irregular,
    };
  });
  lines.sort((x, y) => {
    const xn = x.next.length ? x.next[0].in_min : 1e9;
    const yn = y.next.length ? y.next[0].in_min : 1e9;
    return xn - yn || x.line.localeCompare(y.line);
  });
  const hours = [...perHour.keys()].sort((x, y) => x - y);
  return {
    now: fmtTime(now), lines,
    total_departures: lines.reduce((s, l) => s + l.departures, 0),
    departures_per_hour: hours.map((h) => ({ hour: h, count: perHour.get(h) ?? 0 })),
  };
}

export function demoRequest(): BoardRequest {
  return {
    now: "07:42",
    lines: [
      { line: "101", destination: "Centro", first: "05:30", last: "23:40", headway_min: 10 },
      { line: "204", destination: "Universidade", first: "05:45", last: "23:15", headway_min: 15 },
      { line: "310", destination: "Rodoviária", first: "06:00", last: "22:30", headway_min: 12, extra: ["07:03"] },
      { line: "412", destination: "Bairro Alto", first: "05:20", last: "23:50", headway_min: 20 },
      { line: "518", destination: "Campus", first: "06:10", last: "22:10", headway_min: 30 },
    ],
  };
}
