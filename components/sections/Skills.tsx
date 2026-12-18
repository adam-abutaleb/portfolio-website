import { SkillTags } from "@/components/SkillTags";
import { content } from "@/content";

export function Skills() {
  return <SkillTags categories={content.skills} />;
}
