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

  it("rejects more than three projects", () => {
    const data = clone();
    data.projects = [
      data.projects[0],
      data.projects[0],
      data.projects[0],
      data.projects[0],
    ];
    expect(contentSchema.safeParse(data).success).toBe(false);
  });

  it("rejects a skill with an unknown learnedFrom value", () => {
    const data = clone();
    data.skills[0].items[0].learnedFrom = "Magic" as never;
    expect(issuePaths(data)).toContain("skills.0.items.0.learnedFrom");
  });
});
