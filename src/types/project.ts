import type AstroLogo from "@/components/icons/AstroLogo.astro";

export type ImageFit = "cover" | "contain";
export type ProjectTagIcon = typeof AstroLogo;

export interface RawProject {
  id?: string;
  title: string;
  summary: string;
  description: string;
  image?: string;
  images?: string[];
  imageFit?: ImageFit;
  tags: string[];
  link?: string;
  github?: string;
  channels?: boolean;
}

export interface ProjectTag {
  name: string;
  color: string;
  icon?: ProjectTagIcon;
}

export interface ResolvedProject {
  id?: string;
  title: string;
  summary: string;
  description: string;
  images: string[];
  imageFit: ImageFit;
  tags: ProjectTag[];
  link?: string;
  github?: string;
  showChannels: boolean;
}
