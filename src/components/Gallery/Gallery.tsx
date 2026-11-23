import { useState } from "react";
import type { GalleryImage } from "../../types/proposal";
import "./Gallery.css";

interface GalleryProps {
  images: readonly GalleryImage[];
}

export function Gallery({ images }: GalleryProps) {
  const [failedImages, setFailedImages] = useState<ReadonlySet<string>>(
    () => new Set(),
  );

  const visibleImages = images.filter((image) => !failedImages.has(image.src));

  const handleImageError = (source: string) => {
    setFailedImages((current) => {
      const next = new Set(current);
      next.add(source);
      return next;
    });
  };

  return (
    <section className="gallery" aria-labelledby="gallery-title">
      <h2 className="sr-only" id="gallery-title">
        As nossas fotografias
      </h2>

      {visibleImages.length > 0 ? (
        <div className="gallery__grid">
          {visibleImages.map((image, index) => (
            <figure
              className="gallery__item"
              key={image.src}
              style={{ animationDelay: `${180 + index * 110}ms` }}
            >
              <img
                className="gallery__image"
                src={image.src}
                alt={image.alt}
                width={1200}
                height={1500}
                loading="lazy"
                decoding="async"
                onError={() => handleImageError(image.src)}
              />
            </figure>
          ))}
        </div>
      ) : (
        <p className="gallery__empty">
          As fotografias ainda estão a caminho.
        </p>
      )}
    </section>
  );
}
