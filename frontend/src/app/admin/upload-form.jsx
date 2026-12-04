"use client";

import { useRef, useState } from "react";
import { imageCategories } from "./image-categories";
import { uploadImage } from "./upload-image";

const inputStyle = "mt-1 w-full rounded-lg border border-slate-blue px-3 py-2";

/** Conserva las selecciones sucesivas y envía cada foto con la carpeta elegida al agregarla. */
export default function UploadForm() {
  const [category, setCategory] = useState("banners");
  const [photos, setPhotos] = useState([]);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const nextId = useRef(0);
  const uploading = useRef(false);
  const remaining = photos.filter((photo) => !photo.url);

  function addPhotos(event) {
    const additions = Array.from(event.target.files, (file) => ({
      id: nextId.current++,
      file,
      category,
      filename: "",
    }));
    setPhotos((current) => [...current, ...additions]);
    // Permite volver a escoger un archivo que se retiró de la lista.
    event.target.value = "";
    setMessage("");
  }

  function updatePhoto(id, changes) {
    setPhotos((current) => current.map((photo) => photo.id === id ? { ...photo, ...changes } : photo));
  }

  async function uploadPhotos(event) {
    event.preventDefault();
    if (uploading.current || !remaining.length) return;

    const form = event.currentTarget;
    const password = new FormData(form).get("password");
    uploading.current = true;
    setPending(true);

    let saved = 0;
    try {
      // Cada petición conserva el límite de 8 MB por foto sin ampliar el límite del servidor.
      for (const [index, photo] of remaining.entries()) {
        setMessage(`Subiendo ${index + 1} de ${remaining.length}…`);
        const data = new FormData();
        data.set("category", photo.category);
        data.set("image", photo.file);
        data.set("filename", photo.filename);
        data.set("password", password);

        let result;
        try {
          result = await uploadImage(null, data);
        } catch {
          result = { message: "Se interrumpió la carga. Puedes volver a intentarlo." };
        }

        updatePhoto(photo.id, { ...result });
        if (result.accessDenied) {
          setMessage(result.message);
          return;
        }
        if (result.url) saved++;
      }

      setMessage(`Fotos guardadas en este intento: ${saved} de ${remaining.length}.`);
      if (saved === remaining.length) form.reset();
    } finally {
      uploading.current = false;
      setPending(false);
    }
  }

  return (
    <form onSubmit={uploadPhotos} className="grid gap-5" aria-busy={pending}>
      <fieldset disabled={pending} className="grid min-w-0 gap-5">
        <label className="block font-semibold">
          Carpeta para las próximas fotos
          <select value={category} onChange={(event) => setCategory(event.target.value)} className={inputStyle}>
            {Object.entries(imageCategories).map(([value, name]) => <option key={value} value={value}>{name}</option>)}
          </select>
        </label>
        <label className="block font-semibold">
          Agregar fotos
          <input type="file" multiple accept="image/jpeg,image/png,image/webp" onChange={addPhotos} className={inputStyle} />
        </label>
        {photos.length > 0 && (
          <ul aria-label="Fotos seleccionadas" className="grid gap-3">
            {photos.map((photo) => (
              <li key={photo.id} className="min-w-0 rounded-lg border border-slate-blue/50 p-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="break-all font-semibold">{photo.file.name}</p>
                    <p className="text-sm text-muted">{imageCategories[photo.category]}</p>
                  </div>
                  <button type="button" aria-label={`Quitar ${photo.file.name} de la lista`}
                    className="shrink-0 text-sm font-semibold text-brand-blue underline"
                    onClick={() => setPhotos((current) => current.filter((item) => item.id !== photo.id))}>
                    Quitar de la lista
                  </button>
                </div>
                {photo.url ? (
                  <a href={photo.url} target="_blank" rel="noreferrer" className="mt-2 block break-all text-sm font-semibold text-brand-blue underline">
                    {photo.url}
                  </a>
                ) : (
                  <label className="mt-2 block text-sm">
                    Nombre de destino (opcional)
                    <input type="text" maxLength={105} placeholder={photo.file.name} value={photo.filename}
                      onChange={(event) => updatePhoto(photo.id, { filename: event.target.value, message: "" })} className={inputStyle} />
                  </label>
                )}
                {photo.message && <p className="mt-2 text-sm">{photo.message}</p>}
              </li>
            ))}
          </ul>
        )}
        <label className="block font-semibold">
          Clave de carga
          <input type="password" name="password" autoComplete="current-password" required className={inputStyle} />
        </label>
        <button disabled={!remaining.length || pending} className="rounded-lg bg-brand-blue px-5 py-3 font-bold text-white disabled:opacity-60">
          {pending ? "Subiendo…" : `Subir fotos (${remaining.length})`}
        </button>
      </fieldset>
      <p role="status" className="text-sm">{message}</p>
    </form>
  );
}
