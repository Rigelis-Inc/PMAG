import type { Speaker } from "../data/speakers";

interface SpeakerLabelProps {
  speaker: Speaker;
}

export function SpeakerLabel({ speaker }: SpeakerLabelProps) {
  return (
    <figcaption className="speaker-label">
      <span className="speaker-label__role">{speaker.role}</span>
      <div className="speaker-label__body">
        <strong className="speaker-label__name">{speaker.name}</strong>
        <span className="speaker-label__title">{speaker.title}</span>
      </div>
    </figcaption>
  );
}
