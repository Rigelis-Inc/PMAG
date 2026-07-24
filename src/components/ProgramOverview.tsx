import { eventContent } from "../data/event";

const sessions = [
  {
    number: "01",
    title: "Opening Ceremony",
    time: "8:00 AM",
    endTime: "11:30 AM",
    description:
      "Keynote address by H.E. John Dramani Mahama, special awards, and the official launch of the exhibition.",
  },
  {
    number: "02",
    title: "Panel Discussions",
    time: "12:30 PM",
    endTime: "2:30 PM",
    description:
      "Three thematic panels exploring innovation, skills development, and industrial value chains for pharmaceutical sovereignty.",
  },
  {
    number: "03",
    title: "B2B Matchmaking",
    time: "3:30 PM",
    endTime: "5:00 PM",
    description:
      "Industry networking, sponsor pitches, and closing remarks with refreshments.",
  },
];

export function ProgramOverview() {
  return (
    <section className="program-overview" aria-label="Event programme">
      <div className="program-overview__header">
        <span className="eyebrow">Programme</span>
        <p className="program-overview__subtitle">
          Tuesday, 28 July 2026 ·{" "}
          <a
            href={eventContent.details.venueMapUrl}
            target="_blank"
            rel="noreferrer"
            className="program-overview__venue-link"
          >
            {eventContent.details.venue}
          </a>
        </p>
      </div>

      <div className="program-flow">
        <div className="program-flow__line" aria-hidden="true" />

        {sessions.map((session, index) => (
          <article key={index} className="program-item">
            <div className="program-item__number">{session.number}</div>
            <div className="program-item__content">
              <div className="program-item__header">
                <h3 className="program-item__title">{session.title}</h3>
                <div className="program-item__time">
                  <span>{session.time}</span>
                  <span className="program-item__time-sep">—</span>
                  <span>{session.endTime}</span>
                </div>
              </div>
              <p className="program-item__description">{session.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
