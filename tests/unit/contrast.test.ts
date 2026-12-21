import { spawnSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { DEPTH_STOPS } from "@/theme/depth";

describe("check:contrast script", () => {
  const result = spawnSync(
    process.execPath,
    ["--experimental-strip-types", "scripts/check-contrast.ts"],
    { cwd: process.cwd(), encoding: "utf8" },
  );

  it("exits with code 0", () => {
    expect(result.status, result.stdout + result.stderr).toBe(0);
  });

  it("reports every depth stop", () => {
    for (const stop of DEPTH_STOPS) {
      expect(result.stdout).toContain(stop.name);
    }
  });

  it("reports that all pairs pass and none fail", () => {
    expect(result.stdout).toContain("pairs meet");
    expect(result.stdout).not.toContain("FAIL");
  });
});
