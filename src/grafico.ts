import type { BoardResult } from "./core.ts";

export function graficoSvg(res: BoardResult): string {
  const max = Math.max(...res.departures_per_hour.map((h) => h.count), 1);
  const bw = 620 / Math.max(res.departures_per_hour.length, 1);
  let bars = "";
  res.departures_per_hour.forEach((h, i) => {
    const bh = (h.count / max) * 240;
    const x = 70 + i * bw;
    bars += `<rect x="${x.toFixed(1)}" y="${(330 - bh).toFixed(1)}" width="${(bw * 0.68).toFixed(1)}" height="${bh.toFixed(1)}" rx="6" fill="#38bdf8"/>`;
    bars += `<text x="${(x + bw * 0.34).toFixed(1)}" y="356" fill="#c8d6e4" font-size="13" text-anchor="middle">${h.hour}h</text>`;
    bars += `<text x="${(x + bw * 0.34).toFixed(1)}" y="${(318 - bh).toFixed(1)}" fill="#eef4fb" font-size="13" font-weight="bold" text-anchor="middle">${h.count}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 390" font-family="sans-serif"><rect width="760" height="390" fill="#0b1220"/><text x="32" y="44" fill="#eef4fb" font-size="24" font-weight="bold">ARA 1801 · departures per hour</text>${bars}</svg>\n`;
}
