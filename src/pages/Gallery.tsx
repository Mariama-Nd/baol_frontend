import { useState } from "react";
import { galleryImages } from "../data/catalog";

export default function Gallery() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="galerie" className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-accent">Galerie</h1>
        <p className="text-gray-700">Un aperçu de nos activités et produits.</p>
      </header>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
        {galleryImages.map((src, i) => (
          <button key={i} className="group aspect-[4/3] overflow-hidden rounded-xl2 border"
                  onClick={() => setOpen(src)}>
            <img src={src} alt={`gal-${i}`} className="w-full h-full object-cover group-hover:scale-105 transition" />
          </button>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
             onClick={() => setOpen(null)}>
          <img src={open} alt="preview" className="max-h-[80vh] max-w-[90vw] rounded-xl2 border bg-white" />
        </div>
      )}
    </section>
  );
}
