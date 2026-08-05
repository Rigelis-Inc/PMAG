import { Link } from "../router/Router";

export function GalleryCta() {
  return (
    <section className="gallery-cta" aria-labelledby="gallery-cta-title">
      <div className="gallery-cta__copy">
        <span className="eyebrow">Relive the moments</span>
        <h2 id="gallery-cta-title">Event gallery</h2>
        <p>Browse photos from PMAG Day.</p>
      </div>

      <Link className="gallery-cta__link" to="/gallery">
        <span>View Gallery</span>
        <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
