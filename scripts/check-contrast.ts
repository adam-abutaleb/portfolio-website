import { DEPTH_STOPS } from "../theme/depth.ts";
import type { DepthVars } from "../theme/depth.ts";

const MIN_RATIO = 4.5;

const foregrounds = [
  "--text",
  "--muted",
  "--accent",
  "--accent-soft",
] as const satisfies readonly (keyof DepthVars)[];

const backgrounds = [
  "--water",
  "--water-deep",
  "--surface",
] as const satisfies readonly (keyof DepthVars)[];

function parseHex(hex: string): [number, number, number] {
  const match = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!match) throw new Error(`Expected a 6-digit hex color, got "${hex}"`);
  const value = parseInt(match[1], 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function channel(value: number): number {
  const c = value / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
  const [r, g, b] = parseHex(hex);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrastRatio(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

type Row = { stop: string; pair: string; ratio: number; pass: boolean };

const rows: Row[] = [];
for (const [index, stop] of DEPTH_STOPS.entries()) {
  for (const fg of foregrounds) {
    for (const bg of backgrounds) {
      const ratio = contrastRatio(stop.vars[fg], stop.vars[bg]);
      rows.push({
        stop: `${index} ${stop.name}`,
        pair: `${fg} on ${bg}`,
        ratio,
        pass: ratio >= MIN_RATIO,
      });
    }
  }
}

const stopWidth = Math.max(...rows.map((row) => row.stop.length));
const pairWidth = Math.max(...rows.map((row) => row.pair.length));
const lines = rows.map(
  (row) =>
    `${row.stop.padEnd(stopWidth)}  ${row.pair.padEnd(pairWidth)}  ${row.ratio.toFixed(2).padStart(5)}  ${row.pass ? "pass" : "FAIL"}`,
);
process.stdout.write(
  `${"stop".padEnd(stopWidth)}  ${"pair".padEnd(pairWidth)}  ratio  result\n${lines.join("\n")}\n`,
);

const failures = rows.filter((row) => !row.pass);
process.stdout.write(
  failures.length === 0
    ? `\nAll ${rows.length} pairs meet ${MIN_RATIO}:1.\n`
    : `\n${failures.length} of ${rows.length} pairs are below ${MIN_RATIO}:1.\n`,
);
process.exitCode = failures.length === 0 ? 0 : 1;
