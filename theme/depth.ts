export const DEPTH_STORAGE_KEY = "depth";

export type DepthVars = {
  "--water": string;
  "--water-deep": string;
  "--surface": string;
  "--text": string;
  "--muted": string;
  "--accent": string;
  "--accent-soft": string;
  "--stars": string;
};

export type DepthStop = {
  name: string;
  vars: DepthVars;
};

export const DEPTH_STOPS: readonly DepthStop[] = [
  {
    name: "Shallow end",
    vars: {
      "--water": "#fbf5e4",
      "--water-deep": "#f0e6cc",
      "--surface": "#f7efdb",
      "--text": "#1b1a4a",
      "--muted": "#4a4880",
      "--accent": "#a8402a",
      "--accent-soft": "#82321f",
      "--stars": "0",
    },
  },
  {
    name: "Shallows",
    vars: {
      "--water": "#f1e4d6",
      "--water-deep": "#dccfd8",
      "--surface": "#ebdfd5",
      "--text": "#1b1a4a",
      "--muted": "#46447c",
      "--accent": "#963720",
      "--accent-soft": "#7a2d1a",
      "--stars": "0",
    },
  },
  {
    name: "Midwater",
    vars: {
      "--water": "#d8c6de",
      "--water-deep": "#b3a8d6",
      "--surface": "#cfc1dc",
      "--text": "#11123a",
      "--muted": "#2f2d6e",
      "--accent": "#6a2210",
      "--accent-soft": "#541a0d",
      "--stars": "0",
    },
  },
  {
    name: "Deep water",
    vars: {
      "--water": "#3a2f86",
      "--water-deep": "#1f2158",
      "--surface": "#26276a",
      "--text": "#f4eedd",
      "--muted": "#c4c0e0",
      "--accent": "#ffb7a0",
      "--accent-soft": "#ffd3c0",
      "--stars": "0.5",
    },
  },
  {
    name: "Deep end",
    vars: {
      "--water": "#2b1f6b",
      "--water-deep": "#11123a",
      "--surface": "#17184a",
      "--text": "#f2ecdb",
      "--muted": "#b9b5d9",
      "--accent": "#ffb7a0",
      "--accent-soft": "#ffd3c0",
      "--stars": "1",
    },
  },
];

export const MAX_DEPTH = DEPTH_STOPS.length - 1;
export const DEFAULT_DEPTH = MAX_DEPTH;

export function clampDepth(n: number): number {
  if (!Number.isFinite(n)) return DEFAULT_DEPTH;
  return Math.min(MAX_DEPTH, Math.max(0, Math.round(n)));
}

export function depthFromColorScheme(prefersDark: boolean): number {
  return prefersDark ? MAX_DEPTH : 0;
}

export function applyDepth(index: number, root: HTMLElement): number {
  const depth = clampDepth(index);
  const { vars } = DEPTH_STOPS[depth];
  for (const [name, value] of Object.entries(vars)) {
    root.style.setProperty(name, value);
  }
  root.setAttribute("data-depth", String(depth));
  return depth;
}

export function readStoredDepth(): number | null {
  try {
    const raw = window.localStorage.getItem(DEPTH_STORAGE_KEY);
    if (raw === null || !/^\d$/.test(raw)) return null;
    const depth = Number(raw);
    return depth <= MAX_DEPTH ? depth : null;
  } catch {
    return null;
  }
}

export function storeDepth(index: number): void {
  try {
    window.localStorage.setItem(DEPTH_STORAGE_KEY, String(clampDepth(index)));
  } catch {
    return;
  }
}

export function buildDepthInitScript(): string {
  const stops = JSON.stringify(DEPTH_STOPS.map((stop) => stop.vars));
  const key = JSON.stringify(DEPTH_STORAGE_KEY);
  return [
    "(function(){",
    `var stops=${stops};`,
    "var d=null;",
    `try{var raw=localStorage.getItem(${key});`,
    `if(raw!==null&&/^\\d$/.test(raw)&&Number(raw)<=${MAX_DEPTH}){d=Number(raw);}}catch(e){}`,
    `if(d===null){d=window.matchMedia("(prefers-color-scheme: dark)").matches?${MAX_DEPTH}:0;}`,
    "var r=document.documentElement;var v=stops[d];",
    "for(var k in v){r.style.setProperty(k,v[k]);}",
    'r.setAttribute("data-depth",String(d));',
    "})();",
  ].join("");
}
