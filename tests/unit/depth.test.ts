import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  DEFAULT_DEPTH,
  DEPTH_STOPS,
  DEPTH_STORAGE_KEY,
  MAX_DEPTH,
  applyDepth,
  buildDepthInitScript,
  clampDepth,
  readStoredDepth,
  storeDepth,
} from "@/theme/depth";

type FakeRoot = {
  style: { setProperty: (name: string, value: string) => void };
  setAttribute: (name: string, value: string) => void;
  props: Record<string, string>;
  attrs: Record<string, string>;
};

function fakeRoot(): FakeRoot {
  const props: Record<string, string> = {};
  const attrs: Record<string, string> = {};
  return {
    props,
    attrs,
    style: {
      setProperty: (name, value) => {
        props[name] = value;
      },
    },
    setAttribute: (name, value) => {
      attrs[name] = value;
    },
  };
}

function stubStorage(initial: Record<string, string> = {}) {
  const data = { ...initial };
  const storage = {
    getItem: (key: string) => (key in data ? data[key] : null),
    setItem: (key: string, value: string) => {
      data[key] = value;
    },
  };
  vi.stubGlobal("window", { localStorage: storage });
  return data;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("clampDepth", () => {
  it("clamps below the range", () => {
    expect(clampDepth(-3)).toBe(0);
  });
  it("clamps above the range", () => {
    expect(clampDepth(99)).toBe(MAX_DEPTH);
  });
  it("rounds non-integers", () => {
    expect(clampDepth(1.4)).toBe(1);
    expect(clampDepth(2.6)).toBe(3);
  });
  it("falls back to the default for NaN and Infinity", () => {
    expect(clampDepth(Number.NaN)).toBe(DEFAULT_DEPTH);
    expect(clampDepth(Number.POSITIVE_INFINITY)).toBe(DEFAULT_DEPTH);
  });
});

describe("applyDepth", () => {
  it("sets every token and data-depth for each stop", () => {
    for (const [index, stop] of DEPTH_STOPS.entries()) {
      const root = fakeRoot();
      const applied = applyDepth(index, root as unknown as HTMLElement);
      expect(applied).toBe(index);
      expect(root.props).toEqual(stop.vars);
      expect(root.attrs["data-depth"]).toBe(String(index));
    }
  });

  it("clamps out-of-range input", () => {
    const root = fakeRoot();
    expect(applyDepth(42, root as unknown as HTMLElement)).toBe(MAX_DEPTH);
    expect(root.attrs["data-depth"]).toBe(String(MAX_DEPTH));
  });
});

describe("stored depth", () => {
  it("returns null when nothing is stored", () => {
    stubStorage();
    expect(readStoredDepth()).toBeNull();
  });

  it("round-trips a stored value", () => {
    const data = stubStorage();
    storeDepth(2);
    expect(data[DEPTH_STORAGE_KEY]).toBe("2");
    expect(readStoredDepth()).toBe(2);
  });

  it.each(["garbage", "9", "-1", "1.5", "", " 2"])(
    "returns null for corrupt value %j",
    (value) => {
      stubStorage({ [DEPTH_STORAGE_KEY]: value });
      expect(readStoredDepth()).toBeNull();
    },
  );

  it("does not throw when localStorage throws", () => {
    vi.stubGlobal("window", {
      localStorage: {
        getItem: () => {
          throw new Error("denied");
        },
        setItem: () => {
          throw new Error("denied");
        },
      },
    });
    expect(readStoredDepth()).toBeNull();
    expect(() => storeDepth(1)).not.toThrow();
  });

  it("clamps what it stores", () => {
    const data = stubStorage();
    storeDepth(99);
    expect(data[DEPTH_STORAGE_KEY]).toBe(String(MAX_DEPTH));
  });
});

describe("stop 4 matches the night values in globals.css", () => {
  it("keeps :root and the deep end in sync", () => {
    const css = readFileSync("app/globals.css", "utf8");
    const block = /:root\s*\{([^}]*)\}/.exec(css);
    expect(block).not.toBeNull();
    const declared: Record<string, string> = {};
    for (const match of (block?.[1] ?? "").matchAll(
      /(--[a-z-]+)\s*:\s*([^;]+);/g,
    )) {
      declared[match[1]] = match[2].trim().toLowerCase();
    }
    const night = DEPTH_STOPS[MAX_DEPTH].vars;
    for (const [name, value] of Object.entries(night)) {
      expect(declared[name], name).toBe(value.toLowerCase());
    }
  });
});

describe("buildDepthInitScript", () => {
  const script = buildDepthInitScript();

  it("is valid JavaScript", () => {
    expect(() => new Function(script)).not.toThrow();
  });

  it("contains every value of every stop", () => {
    for (const stop of DEPTH_STOPS) {
      for (const [name, value] of Object.entries(stop.vars)) {
        expect(script).toContain(JSON.stringify(name));
        expect(script).toContain(JSON.stringify(value));
      }
    }
  });

  function run(stored: string | null, prefersDark: boolean) {
    const root = fakeRoot();
    new Function("localStorage", "window", "document", script)(
      { getItem: () => stored },
      { matchMedia: () => ({ matches: prefersDark }) },
      { documentElement: root },
    );
    return root;
  }

  it("applies a stored depth", () => {
    const root = run("1", true);
    expect(root.attrs["data-depth"]).toBe("1");
    expect(root.props).toEqual(DEPTH_STOPS[1].vars);
  });

  it("falls back to the colour scheme for missing or corrupt values", () => {
    expect(run(null, true).attrs["data-depth"]).toBe(String(MAX_DEPTH));
    expect(run(null, false).attrs["data-depth"]).toBe("0");
    expect(run("garbage", false).attrs["data-depth"]).toBe("0");
    expect(run("9", true).attrs["data-depth"]).toBe(String(MAX_DEPTH));
  });
});
