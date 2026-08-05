import { useCallback, useEffect, useState } from "react";
import { Link } from "../router/Router";
import { SiteFooter } from "../components/SiteFooter";
import { galleryImages } from "../data/gallery";

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i - 1 + galleryImages.length) % galleryImages.length)),
    [],
  );
  const showNext = useCallback(
    () => setActiveIndex((i) => (i === null ? null : (i + 1) % galleryImages.length)),
    [],
  );

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, close, showPrev, showNext]);

  const activeImage = activeIndex === null ? null : galleryImages[activeIndex];

  return (
    <div className="gallery-page">
      <header className="gallery-page__header">
        <Link className="gallery-page__back" to="/">
          <span aria-hidden="true">←</span>
          <span>Back to PMAG Day</span>
        </Link>
        <h1>Event Gallery</h1>
        <p>{galleryImages.length} photos from PMAG Day.</p>
      </header>

      <div className="gallery-page__grid">
        {galleryImages.map((image, index) => (
          <button
            key={image.id}
            type="button"
            className="gallery-page__item"
            onClick={() => setActiveIndex(index)}
            aria-label={`Open ${image.alt}`}
          >
            <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>

      <SiteFooter />

      {activeImage && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt}
          onClick={close}
        >
          <button
            type="button"
            className="gallery-lightbox__close"
            onClick={close}
            aria-label="Close"
          >
            ✕
          </button>

          <button
            type="button"
            className="gallery-lightbox__nav gallery-lightbox__nav--prev"
            onClick={(event) => {
              event.stopPropagation();
              showPrev();
            }}
            aria-label="Previous photo"
          >
            ‹
          </button>

          <img
            className="gallery-lightbox__image"
            src={activeImage.src}
            alt={activeImage.alt}
            onClick={(event) => event.stopPropagation()}
          />

          <button
            type="button"
            className="gallery-lightbox__nav gallery-lightbox__nav--next"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Next photo"
          >
            ›
          </button>

          <span className="gallery-lightbox__counter">
            {activeIndex! + 1} / {galleryImages.length}
          </span>
        </div>
      )}
    </div>
  );
}
