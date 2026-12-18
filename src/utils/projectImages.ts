import { existsSync, readdirSync, statSync } from "node:fs";
import { extname, basename, posix, resolve } from "node:path";
import type { RawProject } from "@/types/project";
import { withBase } from "@/i18n/utils";

const PUBLIC_DIR = resolve("public");
const IMAGE_EXTENSIONS = new Set([".webp", ".avif", ".png", ".jpg", ".jpeg"]);
const NATURAL_COLLATOR = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

const escapeRegex = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const normalizePublicPath = (publicPath: string): string => {
  return publicPath.startsWith("/") ? publicPath : `/${publicPath}`;
};

const toFsPath = (publicPath: string): string => {
  return resolve(PUBLIC_DIR, `.${normalizePublicPath(publicPath)}`);
};

const isImageFile = (fileName: string): boolean => {
  return IMAGE_EXTENSIONS.has(extname(fileName).toLowerCase());
};

const publicFileExists = (publicPath: string): boolean => {
  const target = toFsPath(publicPath);
  return existsSync(target) && statSync(target).isFile();
};

const toEncodedUrlPath = (publicPath: string): string => {
  return normalizePublicPath(publicPath)
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
};

const listFolderImages = (folderPublicPath: string): string[] => {
  const folderFsPath = toFsPath(folderPublicPath);
  if (!existsSync(folderFsPath) || !statSync(folderFsPath).isDirectory()) {
    return [];
  }

  return readdirSync(folderFsPath)
    .filter(isImageFile)
    .sort((a, b) => {
      const baseCompare = NATURAL_COLLATOR.compare(
        basename(a, extname(a)),
        basename(b, extname(b)),
      );
      return baseCompare !== 0 ? baseCompare : NATURAL_COLLATOR.compare(a, b);
    })
    .map((file) => posix.join(folderPublicPath, file));
};

const listSiblingImages = (dirPublicPath: string, baseName: string): string[] => {
  const dirFsPath = toFsPath(dirPublicPath);
  if (!existsSync(dirFsPath) || !statSync(dirFsPath).isDirectory()) {
    return [];
  }

  const pattern = new RegExp(`^${escapeRegex(baseName)}(?:[-_]\\d+)?$`, "i");
  const exactPattern = new RegExp(`^${escapeRegex(baseName)}$`, "i");

  return readdirSync(dirFsPath)
    .filter((file) => isImageFile(file) && pattern.test(basename(file, extname(file))))
    .sort((a, b) => {
      const aBase = basename(a, extname(a));
      const bBase = basename(b, extname(b));
      const aExact = exactPattern.test(aBase);
      const bExact = exactPattern.test(bBase);
      if (aExact !== bExact) return aExact ? -1 : 1;
      return NATURAL_COLLATOR.compare(a, b);
    })
    .map((file) => posix.join(dirPublicPath, file));
};

const discoverFromBaseImage = (imagePath: string): string[] => {
  const normalized = normalizePublicPath(imagePath);
  const dir = posix.dirname(normalized);
  const baseName = posix.basename(normalized, extname(normalized));
  const folderCandidates = listFolderImages(posix.join(dir, baseName));
  const siblingCandidates = listSiblingImages(dir, baseName);

  const uniquePaths = new Set<string>([...folderCandidates, ...siblingCandidates]);
  if (uniquePaths.size === 0 && publicFileExists(normalized)) {
    uniquePaths.add(normalized);
  }

  return Array.from(uniquePaths);
};

/** Resolve existing image URLs for a project, supporting explicit arrays and numbered/folder discovery. */
export const resolveProjectImages = (project: Pick<RawProject, "image" | "images">): string[] => {
  if (project.images?.length) {
    return Array.from(new Set(project.images.map(normalizePublicPath)))
      .filter(publicFileExists)
      .map((path) => withBase(toEncodedUrlPath(path)));
  }

  if (!project.image) {
    return [];
  }

  return discoverFromBaseImage(project.image).map((path) => withBase(toEncodedUrlPath(path)));
};
