import type { Sponsor } from "../data/sponsors";

interface GoldSponsorsProps {
  sponsors: Sponsor[];
}

function GoldCard({ sponsor }: { sponsor: Sponsor }) {
  return (
    <article
      className={`gold-card ${sponsor.logo ? "gold-card--logo" : ""} gold-card--${sponsor.id}`}
    >
      {sponsor.logo ? (
        <img src={sponsor.logo} alt={sponsor.alt} className="gold-card__logo" />
      ) : (
        <div className="gold-card__name">{sponsor.name}</div>
      )}
    </article>
  );
}

export function GoldSponsors({ sponsors }: GoldSponsorsProps) {
  return (
    <div className="sponsor-tier sponsor-tier--gold">
      <span className="sponsor-tier__label">Gold Sponsors</span>
      <div className="gold-sponsors">
        {sponsors.map((sponsor) => (
          <GoldCard key={sponsor.id} sponsor={sponsor} />
        ))}
      </div>
    </div>
  );
}
