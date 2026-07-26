import { useState } from "react";
import type { Sponsor } from "../data/sponsors";

interface SilverTickerProps {
  sponsors: Sponsor[];
}

const sequence = (sponsors: Sponsor[]) => [...sponsors, ...sponsors];

function SilverCard({ sponsor }: { sponsor: Sponsor }) {
  return (
    <article className={`silver-card ${sponsor.logo ? "silver-card--logo" : ""}`}>
      {sponsor.logo ? (
        <img src={sponsor.logo} alt={sponsor.alt} className="silver-card__logo" />
      ) : (
        <div className="silver-card__name">{sponsor.name}</div>
      )}
    </article>
  );
}

export function SilverTicker({ sponsors }: SilverTickerProps) {
  const repeatedSponsors = sequence(sponsors);
  const [isInteracting, setIsInteracting] = useState(false);

  return (
    <div className="sponsor-tier sponsor-tier--silver silver-section">
      <span className="sponsor-tier__label">Silver Sponsors</span>
      <div
        className={`silver-ticker ${isInteracting ? "is-interacting" : ""}`}
        tabIndex={0}
        role="region"
        aria-label="Supporting sponsor logos"
        onPointerDown={() => setIsInteracting(true)}
        onPointerUp={() => setIsInteracting(false)}
        onPointerCancel={() => setIsInteracting(false)}
        onPointerLeave={() => setIsInteracting(false)}
      >
        <div className="silver-ticker__track">
          {repeatedSponsors.map((sponsor, index) => (
            <SilverCard
              key={`${sponsor.id}-${index}`}
              sponsor={sponsor}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
