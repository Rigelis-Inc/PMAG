import {
  brassSponsors,
  bronzeSponsors,
  goldSponsors,
  platinumSponsors,
  silverSponsors,
  titleSponsors,
} from "../data/sponsors";
import { GoldSponsors } from "./GoldSponsors";
import { PremiumSponsors } from "./PremiumSponsors";
import { SilverTicker } from "./SilverTicker";
import { SupportingNames } from "./SupportingNames";

export function SponsorStage() {
  return (
    <section className="sponsor-stage" aria-label="Sponsors and partners">
      <div className="sponsor-stage__header">
        <span className="eyebrow">In Partnership With</span>
      </div>

      <div className="sponsor-stage__body">
        <PremiumSponsors
          titleSponsors={titleSponsors}
          platinumSponsors={platinumSponsors}
        />

        <GoldSponsors sponsors={goldSponsors} />

        <SilverTicker sponsors={silverSponsors} />

        <SupportingNames
          bronzeSponsors={bronzeSponsors}
          brassSponsors={brassSponsors}
        />
      </div>
    </section>
  );
}
