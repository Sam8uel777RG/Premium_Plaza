"use server";

import { createHash, randomUUID, timingSafeEqual } from "node:crypto";
import { link, mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { imageCategories } from "./image-categories";

const MAX_BYTES = 8 * 1024 * 1024;
const formats = { ".jpg": "jpeg", ".jpeg": "jpeg", ".png": "png", ".webp": "webp" };

/** Compara resúmenes de longitud fija sin revelar la clave configurada. */
function matchesPassword(value, expected) {
  const digest = (text) => createHash("sha256").update(text).digest();
  return typeof value === "string" && timingSafeEqual(digest(value), digest(expected));
}

/**
 * Valida la clave, la carpeta, el nombre y la imagen. Recodifica el archivo
 * para comprobar que se puede decodificar y publicar solo datos de imagen.
 * @param {object} previousState Estado anterior del formulario, enviado por React.
 * @param {FormData} form Campos de la carga.
 * @returns {Promise<{message: string, url?: string, accessDenied?: boolean}>} Resultado para mostrar en el panel.
 */
export async function uploadImage(previousState, form) {
  const password = process.env.IMAGE_ADMIN_PASSWORD;
  if (!password) return { message: "La carga de imágenes todavía no está habilitada.", accessDenied: true };
  if (!matchesPassword(form.get("password"), password)) return { message: "Clave incorrecta.", accessDenied: true };

  const category = form.get("category");
  const file = form.get("image");
  const requestedName = form.get("filename");
  if (typeof category !== "string" || !Object.hasOwn(imageCategories, category)) {
    return { message: "Selecciona una carpeta válida." };
  }
  if (!(file instanceof File) || !file.size || file.size > MAX_BYTES) {
    return { message: "Selecciona una imagen de hasta 8 MB." };
  }

  const filename = (typeof requestedName === "string" && requestedName.trim()) || file.name;
  if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,99}\.(jpe?g|png|webp)$/i.test(filename)) {
    return { message: "Usa un nombre con letras, números, guiones o guiones bajos y extensión JPG, PNG o WebP." };
  }
  const extension = filename.slice(filename.lastIndexOf(".")).toLowerCase();
  const format = formats[extension];
  let image;
  try {
    const source = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 24_000_000 });
    if ((await source.metadata()).format !== format) {
      return { message: "La extensión del nombre debe coincidir con el formato de la imagen." };
    }
    image = await source.rotate().toFormat(format).toBuffer();
  } catch {
    return { message: "No se pudo leer la imagen. Comprueba el formato y que no supere los 24 megapíxeles." };
  }

  const directory = join(process.cwd(), "public", "images", category);
  const temporaryFile = join(directory, `.upload-${randomUUID()}.tmp`);
  try {
    await mkdir(directory, { recursive: true });
    // El enlace publica el archivo completo y falla si otra carga usó el mismo nombre.
    await writeFile(temporaryFile, image, { flag: "wx" });
    await link(temporaryFile, join(directory, filename));
    return { message: "Imagen guardada.", url: `/images/${category}/${filename}` };
  } catch (error) {
    return { message: error.code === "EEXIST" ? "Ya existe una imagen con ese nombre en esta carpeta." : "No se pudo guardar la imagen." };
  } finally {
    await rm(temporaryFile, { force: true }).catch(() => {});
  }
}
