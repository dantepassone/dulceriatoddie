import { existsSync, readdirSync, writeFileSync } from "node:fs";
import { extname, join, parse } from "node:path";

const root = process.cwd();
const galleryDirectory = join(root, "public", "images", "gallery");
const outputFile = join(root, "app", "gallery-manifest.ts");
const allowedExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

function imageAlt(filename) {
  const readableName = parse(filename).name
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const isAutomaticName =
    /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(readableName) ||
    /^(?:img|dsc|photo|image)[\s-]*\d+$/i.test(readableName);

  return readableName && !isAutomaticName
    ? `${readableName.charAt(0).toUpperCase()}${readableName.slice(1)} — Dulcería Toddie`
    : "Producto artesanal de Dulcería Toddie";
}

const images = existsSync(galleryDirectory)
  ? readdirSync(galleryDirectory, { withFileTypes: true })
      .filter(
        (entry) =>
          entry.isFile() && allowedExtensions.has(extname(entry.name).toLowerCase()),
      )
      .map((entry) => ({
        src: `/images/gallery/${encodeURIComponent(entry.name)}`,
        alt: imageAlt(entry.name),
        name: entry.name,
      }))
      .sort((a, b) => a.name.localeCompare(b.name, "es"))
  : [];

const contents = `// Este archivo se regenera automáticamente antes de compilar el sitio.
export type GalleryImage = {
  src: string;
  alt: string;
  name: string;
};

export const heroImageAvailable = ${existsSync(join(root, "public", "images", "hero.jpg"))};
export const galleryImages: GalleryImage[] = ${JSON.stringify(images, null, 2)};
`;

writeFileSync(outputFile, contents, "utf8");
console.log(`Galería preparada: ${images.length} imagen(es).`);
