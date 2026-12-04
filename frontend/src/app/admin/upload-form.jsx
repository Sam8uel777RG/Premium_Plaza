"use client";

import { useActionState } from "react";
import { imageCategories } from "./image-categories";
import { uploadImage } from "./upload-image";

const inputStyle = "mt-1 w-full rounded-lg border border-slate-blue px-3 py-2";

/** Envía la carga al servidor y muestra la ruta que se puede usar en el Home. */
export default function UploadForm() {
  const [result, action, pending] = useActionState(uploadImage, null);

  return (
    <form action={action} className="grid gap-5" aria-busy={pending}>
      <label className="block font-semibold">
        Carpeta
        <select name="category" defaultValue="banners" className={inputStyle}>
          {Object.entries(imageCategories).map(([value, name]) => <option key={value} value={value}>{name}</option>)}
        </select>
      </label>
      <label className="block font-semibold">
        Imagen
        <input type="file" name="image" accept="image/jpeg,image/png,image/webp" required className={inputStyle} />
      </label>
      <label className="block font-semibold">
        Nombre de destino (opcional)
        <input type="text" name="filename" placeholder="banner-1.jpg" maxLength={105} className={inputStyle} />
      </label>
      <label className="block font-semibold">
        Clave de carga
        <input type="password" name="password" autoComplete="current-password" required className={inputStyle} />
      </label>
      <button disabled={pending} className="rounded-lg bg-brand-blue px-5 py-3 font-bold text-white disabled:opacity-60">
        {pending ? "Subiendo…" : "Subir imagen"}
      </button>
      <div role="status" className="break-all text-sm">
        {result?.message}
        {result?.url && <a href={result.url} target="_blank" rel="noreferrer" className="mt-2 block font-semibold text-brand-blue underline">{result.url}</a>}
      </div>
    </form>
  );
}
