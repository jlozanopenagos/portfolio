import AstroIcon from "@/components/icons/AstroLogo.astro";
import Tailwind from "@/components/icons/Tailwind.astro";
import CSS from "@/components/icons/CSS.astro";
import HTML5 from "@/components/icons/HTML5.astro";
import JavaScript from "@/components/icons/JavaScript.astro";
import TypeScript from "@/components/icons/TypeScript.astro";
import Python from "@/components/icons/Python.astro";
import type { ProjectTag } from "@/types/project";

export const PROJECT_TAGS: Record<string, ProjectTag> = {
  ASTRO: { name: "Astro", color: "bg-[#FAA275] text-gray-950", icon: AstroIcon },
  TAILWIND: { name: "Tailwind CSS", color: "bg-[#003159] text-white", icon: Tailwind },
  CSS: { name: "CSS", color: "bg-[#306A67] text-white", icon: CSS },
  HTML: { name: "HTML5", color: "bg-[#334195] text-white", icon: HTML5 },
  JAVASCRIPT: { name: "JavaScript", color: "bg-[#2F2F2F] text-white", icon: JavaScript },
  TYPESCRIPT: { name: "TypeScript", color: "bg-[#1E3A8A] text-white", icon: TypeScript },
  PYTHON: { name: "Python", color: "bg-[#885A5A] text-white", icon: Python },
  JAVA: { name: "Java", color: "bg-red-800 text-white" },
  SPRING: { name: "Spring Boot", color: "bg-green-800 text-white" },
  MYSQL: { name: "MySQL", color: "bg-sky-900 text-white" },
  SELENIUM: { name: "Selenium", color: "bg-emerald-900 text-white" },
  POSTMAN: { name: "Postman", color: "bg-orange-800 text-white" },
  COMFYUI: { name: "ComfyUI", color: "bg-violet-800 text-white" },
  APPS_SCRIPT: { name: "Google Apps Script", color: "bg-blue-900 text-white" },
  GOOGLE_SHEETS: { name: "Google Sheets", color: "bg-green-800 text-white" },
  GEMINI: { name: "Gemini", color: "bg-indigo-800 text-white" },
  PWA: { name: "PWA", color: "bg-teal-900 text-white" },
  YOUTUBE_SHORTS: { name: "YouTube Shorts", color: "bg-red-800 text-white" },
  FFMPEG: { name: "FFmpeg", color: "bg-lime-900 text-white" },
};

export const resolveProjectTags = (keys: string[]): ProjectTag[] => {
  return keys
    .map((key) => PROJECT_TAGS[key])
    .filter((tag): tag is ProjectTag => Boolean(tag));
};
