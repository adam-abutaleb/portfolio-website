import { z } from "zod";

const text = z.string().trim().min(1, "Must not be empty");
const url = z.url("Must be a valid URL");

export const learnedFromValues = [
  "Coursework",
  "Internship",
  "Project",
  "Self-taught",
] as const;

const siteSchema = z.object({
  name: text,
  tagline: text,
  eyebrow: text.optional(),
  highlights: z.array(text).optional(),
  email: z.email("Must be a valid email address"),
  github: url,
  linkedin: url,
  resumePath: text,
  status: z.object({
    text,
    location: text,
    timezone: text,
  }),
  stats: z.array(z.object({ value: text, label: text })).min(1),
});

const storySchema = z.object({
  paragraphs: z.array(text).min(1),
  targetRoles: z.array(text).min(1),
});

const projectSchema = z.object({
  slug: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Must be a lowercase kebab-case slug"),
  title: text,
  outcome: text,
  tags: z.array(text).min(1),
  year: text,
  facts: z.array(z.object({ label: text, value: text })).optional(),
  repoUrl: url,
  demoUrl: url.optional(),
});

const experienceSchema = z.object({
  role: text,
  org: text,
  start: text,
  end: text,
  bullets: z.array(text).min(1),
});

const educationSchema = z.object({
  degree: text,
  school: text,
  start: text,
  end: text,
  courses: z.array(text).min(1),
  honors: z.array(text),
});

const skillSchema = z.object({
  name: text,
  learnedFrom: z.enum(learnedFromValues),
});

const skillCategorySchema = z.object({
  category: text,
  items: z.array(skillSchema).min(1),
});

export const contentSchema = z.object({
  site: siteSchema,
  story: storySchema,
  projects: z.array(projectSchema).min(1).max(4),
  experience: z.array(experienceSchema).min(1),
  education: z.array(educationSchema).min(1),
  skills: z.array(skillCategorySchema).min(1),
});

export type Content = z.infer<typeof contentSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Skill = z.infer<typeof skillSchema>;
export type SkillCategory = z.infer<typeof skillCategorySchema>;
