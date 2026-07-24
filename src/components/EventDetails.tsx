import { CalendarDays, Clock3, MapPin } from "lucide-react";

interface EventDetailsProps {
  date: string;
  time: string;
  venue: string;
  attendance: string;
  venueMapUrl?: string;
}

export function EventDetails({
  date,
  time,
  venue,
  attendance,
  venueMapUrl,
}: EventDetailsProps) {
  return (
    <div className="event-details-panel">
      <div className="event-details-grid" aria-label="Event details">
        <div className="detail-chip">
          <CalendarDays aria-hidden="true" size={18} />
          <div>
            <span className="detail-chip__label">Date</span>
            <strong>{date}</strong>
          </div>
        </div>

        <div className="detail-chip">
          <Clock3 aria-hidden="true" size={18} />
          <div>
            <span className="detail-chip__label">Time</span>
            <strong>{time}</strong>
          </div>
        </div>

        <div className="detail-chip">
          <MapPin aria-hidden="true" size={18} />
          <div>
            <span className="detail-chip__label">Venue</span>
            {venueMapUrl ? (
              <a href={venueMapUrl} target="_blank" rel="noreferrer">
                {venue}
              </a>
            ) : (
              <strong>{venue}</strong>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
