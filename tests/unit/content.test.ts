import { describe, expect, it } from "vitest";
import raw from "@/content/content.json";
import { contentSchema, type Content } from "@/content/schema";

function clone(): Content {
  return structuredClone(raw) as Content;
}

function issuePaths(input: unknown): string[] {
  const result = contentSchema.safeParse(input);
  if (result.success) return [];
  return result.error.issues.map((issue) => issue.path.join("."));
}

describe("content schema", () => {
  it("accepts the real content.json", () => {
    const result = contentSchema.safeParse(raw);
    expect(result.success).toBe(true);
  });

  it("rejects a missing required field and names it", () => {
    const data = clone();
    delete (data.site as Partial<Content["site"]>).name;
    expect(issuePaths(data)).toContain("site.name");
  });

  it("rejects a malformed URL with a readable message", () => {
    const data = clone();
    data.site.github = "not a url";
    const result = contentSchema.safeParse(data);
    expect(result.success).toBe(false);
    if (!result.success) {
      const issue = result.error.issues.find(
        (i) => i.path.join(".") === "site.github",
      );
      expect(issue?.message).toBe("Must be a valid URL");
    }
  });

  it("rejects a wrong type", () => {
    const data = clone();
    data.projects[0].tags = "python" as unknown as string[];
    expect(issuePaths(data)).toContain("projects.0.tags");
  });

  it("rejects an invalid email address", () => {
    const data = clone();
    data.site.email = "nobody";
    expect(issuePaths(data)).toContain("site.email");
  });

  it("rejects an empty string for a required text field", () => {
    const data = clone();
    data.site.tagline = "   ";
    expect(issuePaths(data)).toContain("site.tagline");
  });

  it("rejects a project slug that is not kebab-case", () => {
    const data = clone();
    data.projects[0].slug = "Not A Slug";
    expect(issuePaths(data)).toContain("projects.0.slug");
  });

  it("rejects more than four projects", () => {
    const data = clone();
    data.projects = Array.from({ length: 5 }, () => data.projects[0]);
    expect(contentSchema.safeParse(data).success).toBe(false);
  });

  it("rejects a project missing its year", () => {
    const data = clone();
    delete (data.projects[0] as Partial<Content["projects"][number]>).year;
    expect(issuePaths(data)).toContain("projects.0.year");
  });

  it("rejects a malformed facts entry", () => {
    const data = clone();
    data.projects[0].facts = [
      { label: "Trading days" },
    ] as unknown as Content["projects"][number]["facts"];
    expect(issuePaths(data)).toContain("projects.0.facts.0.value");
  });

  it("rejects a missing status field", () => {
    const data = clone();
    delete (data.site.status as Partial<Content["site"]["status"]>).location;
    expect(issuePaths(data)).toContain("site.status.location");
  });

  it("rejects an empty stats list", () => {
    const data = clone();
    data.site.stats = [];
    expect(issuePaths(data)).toContain("site.stats");
  });

  it("rejects a skill with an unknown learnedFrom value", () => {
    const data = clone();
    data.skills[0].items[0].learnedFrom = "Magic" as never;
    expect(issuePaths(data)).toContain("skills.0.items.0.learnedFrom");
  });
});
