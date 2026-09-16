import { systems } from "./systems";

export const projects = systems.map((work) => ({
  id: work.id, slug: work.slug, title: work.title, description: work.hook,
  stack: work.stack, githubUrl: work.repoUrl, featured: work.featured,
  detail: { problem: work.hook, systemDesign: work.detail.overview,
    keyDecisions: work.detail.sections.flatMap((section) => section.paragraphs) },
}));
export type Project = typeof projects[number];
