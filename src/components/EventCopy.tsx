interface EventCopyProps {
  leadQuestion: string;
  supportingQuestion: string;
  statement: string;
  theme: string;
  socialTag: string;
  venue: string;
  venueMapUrl: string;
}

export function EventCopy({
  leadQuestion,
  supportingQuestion,
  statement,
  theme,
  socialTag,
  venue,
  venueMapUrl,
}: EventCopyProps) {
  return (
    <div className="event-copy">
      <div className="event-copy__headline-block">
        <span className="event-copy__kicker">National Readiness Forum</span>
        <h1>{leadQuestion}</h1>
        <p className="event-copy__supporting">{supportingQuestion}</p>
      </div>

      <div className="event-copy__lead-block">
        <p className="event-copy__statement">{statement}</p>
      </div>

      <div className="theme-card">
        <span className="eyebrow" id="theme-heading">
          Official Theme
        </span>
        <p>{theme}</p>
      </div>

      <div className="event-copy__footer">
        <p className="event-copy__tag">{socialTag}</p>

        <div className="event-details-strip">
          <span>Tuesday, 28 July 2026</span>
          <span className="event-details-strip__sep">·</span>
          <span>9:00 AM</span>
          <span className="event-details-strip__sep">·</span>
          <a
            href={venueMapUrl}
            target="_blank"
            rel="noreferrer"
            className="event-details-strip__link"
          >
            {venue}
          </a>
        </div>
      </div>
    </div>
  );
}
