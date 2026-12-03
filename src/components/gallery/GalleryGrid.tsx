import { useEffect, useRef, useState } from "react";
import { Image, X } from "lucide-react";

import { galleryImages } from "../../data/gallery";
import type { GalleryImage } from "../../data/gallery";

export default function GalleryGrid() {
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<GalleryImage | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const categories = [
    "All",
    ...new Set(galleryImages.map((item) => item.category)),
  ];

  const visible = galleryImages.filter(
    (item) => category === "All" || item.category === category
  );

  useEffect(() => {
    const dialog = dialogRef.current;

    if (selected && dialog && !dialog.open) {
      dialog.showModal();
    }

    if (!selected && dialog?.open) {
      dialog.close();
    }
  }, [selected]);

  return (
    <section className="career-section">
      <h2 className="career-section-title">Captured moments.</h2>

      <div className="module-filters">
        {categories.map((item) => (
          <button
            key={item}
            aria-pressed={category === item}
            className={category === item ? "active" : ""}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="module-empty">
          <Image size={60} strokeWidth={1} />
          <h3>Visual collection</h3>
          <p>
            Project screenshots, academic experiences
            and personal photographs will appear here.
          </p>
        </div>
      ) : (
        <div className="module-grid">
          {visible.map((item) => (
            <button
              className="gallery-item"
              key={item.id}
              onClick={() => setSelected(item)}
              aria-haspopup="dialog"
            >
              <img
                src={import.meta.env.BASE_URL + item.src}
                alt={item.alt}
                loading="lazy"
              />

              <div>
                <p className="career-eyebrow">{item.category}</p>
                <h3>{item.title}</h3>
              </div>
            </button>
          ))}
        </div>
      )}

      <dialog
        ref={dialogRef}
        className="gallery-dialog"
        aria-label={selected?.title || "Gallery preview"}
        onCancel={(event) => {
          event.preventDefault();
          setSelected(null);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setSelected(null);
          }
        }}
      >
        {selected && (
          <div>
            <button
              className="gallery-close"
              aria-label="Close preview"
              onClick={() => setSelected(null)}
            >
              <X size={25} />
            </button>

            <img
              src={import.meta.env.BASE_URL + selected.src}
              alt={selected.alt}
            />

            <h3>{selected.title}</h3>
          </div>
        )}
      </dialog>
    </section>
  );
}
