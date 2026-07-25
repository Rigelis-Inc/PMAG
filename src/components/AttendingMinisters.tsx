import type { Minister } from "../data/ministers";

interface AttendingMinistersProps {
  ministers: Minister[];
}

export function AttendingMinisters({ ministers }: AttendingMinistersProps) {
  return (
    <section
      className="people-section people-section--ministers"
      aria-labelledby="attending-ministers-title"
    >
      <div className="people-section__header">
        <span className="eyebrow">Distinguished Guests</span>
        <h2 id="attending-ministers-title">Attending Ministers</h2>
        <p>Government leaders shaping Ghana's pharmaceutical future.</p>
      </div>

      <div className="people-grid">
        {ministers.map((minister) => (
          <article className="person-card" key={minister.id}>
            <div className="person-card__portrait">
              <img src={minister.image} alt={minister.imageAlt} loading="lazy" />
            </div>
            <div className="person-card__caption">
              <h3>{minister.name}</h3>
              <p>{minister.portfolio}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
