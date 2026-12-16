import raw from "@/content/content.json";
import { contentSchema, type Content } from "@/content/schema";

function parseContent(input: unknown): Content {
  const result = contentSchema.safeParse(input);
  if (!result.success) {
    const details = result.error.issues
      .map(
        (issue) => `  - ${issue.path.join(".") || "(root)"}: ${issue.message}`,
      )
      .join("\n");
    throw new Error(`Invalid content/content.json:\n${details}`);
  }
  return result.data;
}

export const content: Content = parseContent(raw);
