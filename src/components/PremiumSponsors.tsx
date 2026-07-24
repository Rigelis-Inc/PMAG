import type { Sponsor } from "../data/sponsors";

interface PremiumSponsorsProps {
  titleSponsors: Sponsor[];
  platinumSponsors: Sponsor[];
}

function FeaturedCard({ sponsor, variant = "primary" }: { sponsor: Sponsor; variant?: "primary" | "secondary" }) {
  const hasLogo = Boolean(sponsor.logo);
  const isLogoLockup = variant === "primary" && hasLogo;

  return (
    <article
      className={`featured-card ${variant === "secondary" ? "featured-card--secondary" : ""} ${
        hasLogo ? "featured-card--logo" : ""
      } ${isLogoLockup ? "featured-card--lockup" : ""}`}
    >
      <div className="featured-card__content">
        {sponsor.logo ? (
          <img src={sponsor.logo} alt={sponsor.alt} className="featured-card__logo" />
        ) : (
          <div className="featured-card__name">{sponsor.name}</div>
        )}
        {sponsor.note && <p className="featured-card__note">{sponsor.note}</p>}
      </div>
    </article>
  );
}

export function PremiumSponsors({
  titleSponsors,
  platinumSponsors,
}: PremiumSponsorsProps) {
  return (
    <div className="featured-sponsors">
      {titleSponsors.map((sponsor) => (
        <FeaturedCard key={sponsor.id} sponsor={sponsor} variant="primary" />
      ))}

      {platinumSponsors.map((sponsor) => (
        <FeaturedCard key={sponsor.id} sponsor={sponsor} variant="secondary" />
      ))}
    </div>
  );
}
