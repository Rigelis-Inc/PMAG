import type { Sponsor } from "../data/sponsors";

interface SupportingNamesProps {
  bronzeSponsors: Sponsor[];
  brassSponsors: Sponsor[];
}

function sponsorNames(sponsors: Sponsor[]) {
  return sponsors.map((sponsor) => sponsor.name).join("  \u00B7  ");
}

export function SupportingNames({
  bronzeSponsors,
  brassSponsors,
}: SupportingNamesProps) {
  return (
    <div className="supporting-section">
      <div className="supporting-tier supporting-tier--bronze">
        <span className="sponsor-tier__label">Bronze Sponsors</span>
        <p>{sponsorNames(bronzeSponsors)}</p>
      </div>
      <div className="supporting-tier supporting-tier--brass">
        <span className="sponsor-tier__label">Brass Sponsors</span>
        <p>{sponsorNames(brassSponsors)}</p>
      </div>
    </div>
  );
}
