interface BrandHeaderProps {
  organiser: string;
  eventName: string;
}

export function BrandHeader({ organiser, eventName }: BrandHeaderProps) {
  return (
    <div className="brand-header" aria-label="Organiser and event identity">
      <div className="brand-header__identity">
        <div className="brand-header__organiser">
          <div className="brand-header__organiser-tile">
            <img
              src="/assets/brand/pmag-logo.png"
              alt={`${organiser} logo`}
              className="brand-header__organiser-logo"
            />
          </div>
          <div className="brand-header__organiser-copy">
            <span className="eyebrow">Organised by</span>
            <p>{organiser}</p>
          </div>
        </div>

        <div className="brand-header__event-lockup">
          <img
            src="/assets/brand/pmag-day-logo.svg"
            alt={`${eventName} logo`}
            className="brand-header__event-logo"
          />
        </div>
      </div>
    </div>
  );
}
