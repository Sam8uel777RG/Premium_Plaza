import { existsSync } from "node:fs";
import { join } from "node:path";

/**
 * Convierte rutas copiadas desde el proyecto en URL públicas para Home, Servicios, Marcas y Eventos.
 * Una ruta relativa sin prefijo se interpreta desde public. Se conserva el nombre exacto del archivo.
 */
export function availableImage(source) {
  if (!source || source.startsWith("//") || /^[a-z][a-z0-9+.-]*:/i.test(source)) return source || null;

  const publicDirectory = join(process.cwd(), "public") + "/";
  const path = source.startsWith(publicDirectory)
    ? source.slice(publicDirectory.length)
    : source.replace(/^\/?(?:\.\/)?(?:frontend\/)?public\//, "").replace(/^\//, "");

  if (path.split("/").includes("..") || path.includes("\\")) return null;
  return path && existsSync(join(process.cwd(), "public", path)) ? `/${path}` : null;
}
