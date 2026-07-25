export function EventMaterials() {
  return (
    <section className="event-materials" aria-labelledby="event-materials-title">
      <div className="event-materials__copy">
        <span className="eyebrow">Plan your day</span>
        <h2 id="event-materials-title">Event materials</h2>
        <p>Download the official brochure and programme agenda.</p>
      </div>

      <div className="event-materials__actions">
        <a
          className="event-materials__link event-materials__link--primary"
          href="/assets/documents/pmag-day-2026-agenda.pdf"
          download="PMAG-Day-2026-Agenda.pdf"
        >
          <span>Download Agenda</span>
          <span aria-hidden="true">↓</span>
        </a>
        <a
          className="event-materials__link"
          href="/assets/documents/pmag-day-2026-brochure.pdf"
          download="PMAG-Day-2026-Brochure.pdf"
        >
          <span>Download Brochure</span>
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
