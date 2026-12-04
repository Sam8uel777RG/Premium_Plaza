import UploadForm from "./upload-form";

/** Entrada directa al panel de carga, disponible en /admin. */
export default function AdminPage() {
  return (
    <main className="min-h-screen bg-surface px-4 py-12 text-ink">
      <section className="mx-auto max-w-xl rounded-card border border-slate-blue bg-white p-6 md:p-8">
        <h1 className="text-3xl font-bold text-brand-blue">Admin de imágenes</h1>
        <p className="mt-2 mb-6 text-sm">Agrega fotos en varias tandas y súbelas cuando termines. JPG, PNG o WebP, hasta 8 MB por archivo.</p>
        <UploadForm />
      </section>
    </main>
  );
}
