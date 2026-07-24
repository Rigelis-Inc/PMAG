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
      <div className="supporting-tier">
        <p>{sponsorNames(bronzeSponsors)}</p>
      </div>
      <div className="supporting-tier">
        <p>{sponsorNames(brassSponsors)}</p>
      </div>
    </div>
  );
}
