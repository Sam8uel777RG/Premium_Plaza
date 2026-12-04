import { constants } from "node:fs";
import { open } from "node:fs/promises";
import { join } from "node:path";

// Solo estas carpetas admiten lectura inmediata de nuevas cargas publicadas.
const directories = new Set(["bannerbrands", "bannerhero"]);
const contentTypes = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp" };

export const dynamic = "force-dynamic";

/**
 * Sirve banners recién subidos con la misma URL que los archivos públicos.
 * En producción, Next.js puede registrar los archivos de public al iniciar.
 * Esta ruta lee las altas posteriores y limita el acceso a imágenes de la carpeta.
 */
export async function GET(_request, { params }) {
  const { category, filename } = await params;
  if (!directories.has(category)) return new Response(null, { status: 404 });
  const extension = /^[a-z0-9][a-z0-9_-]{0,99}\.(jpe?g|png|webp)$/i.exec(filename)?.[1]?.toLowerCase();
  if (!extension) return new Response(null, { status: 404 });

  let file;
  try {
    const path = join(process.cwd(), "public", "images", category, filename);
    file = await open(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
    if (!(await file.stat()).isFile()) return new Response(null, { status: 404 });
    return new Response(await file.readFile(), {
      headers: {
        "Content-Type": contentTypes[extension],
        "Cache-Control": "public, max-age=0, must-revalidate",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    if (["ENOENT", "ELOOP", "ENOTDIR"].includes(error.code)) return new Response(null, { status: 404 });
    throw error;
  } finally {
    await file?.close();
  }
}
