import projectsEn from "@/data/projects.en.json";
import projectsEs from "@/data/projects.es.json";
import projectsFr from "@/data/projects.fr.json";
import { resolveProjectTags } from "@/data/projectTags";
import type { Locale } from "@/i18n/config";
import type { RawProject, ResolvedProject } from "@/types/project";
import { resolveProjectImages } from "@/utils/projectImages";

const HIDDEN_PROJECT_IDS = new Set(["portfolio"]);

const CONTAIN_IMAGES = new Set([
  "/projects/titos-lingoverse.webp",
  "/projects/portfolio.webp",
]);

const PROJECTS_BY_LOCALE: Record<Locale, RawProject[]> = {
  en: projectsEn,
  es: projectsEs,
  fr: projectsFr,
};

export const getProjectsByLocale = (locale: Locale): ResolvedProject[] => {
  return PROJECTS_BY_LOCALE[locale]
    .filter((project) => !project.id || !HIDDEN_PROJECT_IDS.has(project.id))
    .map((project) => ({
      id: project.id ?? (project.image === "/projects/pocket_professor.webp" ? "pocket-professor" : undefined),
      title: project.title,
      summary: project.summary,
      description: project.description,
      images: resolveProjectImages(project),
      imageFit: project.imageFit ?? (project.image && CONTAIN_IMAGES.has(project.image) ? "contain" : "cover"),
      tags: resolveProjectTags(project.tags),
      link: project.link,
      github: project.github,
      showChannels: Boolean(project.channels),
    }));
};
