import { useReducedMotion } from "motion/react";
import { BrandHeader } from "./components/BrandHeader";
import { EventCopy } from "./components/EventCopy";
import { SpeakerComposition } from "./components/SpeakerComposition";
import { SponsorStage } from "./components/SponsorStage";
import { ProgramOverview } from "./components/ProgramOverview";
import { SiteFooter } from "./components/SiteFooter";
import { eventContent } from "./data/event";
import { speakers } from "./data/speakers";

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = Boolean(prefersReducedMotion);

  return (
    <div className="app-shell">
      <div className="app-background" aria-hidden="true">
        <div className="bg-orb bg-orb--one" />
        <div className="bg-orb bg-orb--two" />
      </div>

      <main className="poster-shell">
        <section className="hero-panel">
          <div className="hero-copy">
            <div>
              <BrandHeader
                organiser={eventContent.organiser}
                eventName={eventContent.eventName}
              />
            </div>

            <div>
              <EventCopy
                leadQuestion={eventContent.leadQuestion}
                supportingQuestion={eventContent.supportingQuestion}
                statement={eventContent.statement}
                theme={eventContent.theme}
                socialTag={eventContent.socialTag}
                venue={eventContent.details.venue}
                venueMapUrl={eventContent.details.venueMapUrl}
              />
            </div>
          </div>

          <SpeakerComposition speakers={speakers} reducedMotion={reducedMotion} />
        </section>

        <section className="program-section">
          <ProgramOverview />
        </section>

        <section className="sponsor-section">
          <SponsorStage />
        </section>

        <SiteFooter />
      </main>
    </div>
  );
}
