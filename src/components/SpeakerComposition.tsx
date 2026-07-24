import { motion } from "motion/react";
import type { Speaker } from "../data/speakers";
import { SpeakerLabel } from "./SpeakerLabel";

interface SpeakerCompositionProps {
  speakers: Speaker[];
  reducedMotion: boolean;
}

const speakerOrder = ["tobbin", "mahama"];

export function SpeakerComposition({
  speakers,
  reducedMotion,
}: SpeakerCompositionProps) {
  const orderedSpeakers = speakerOrder
    .map((id) => speakers.find((speaker) => speaker.id === id))
    .filter((speaker): speaker is Speaker => Boolean(speaker));

  return (
    <section className="speaker-composition" aria-label="Featured personalities">
      <div className="speaker-stage">
        {orderedSpeakers.map((speaker, index) => (
          <motion.figure
            key={speaker.id}
            className={`speaker-figure speaker-figure--${speaker.id} speaker-figure--${speaker.priority}`}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0.18 : 0.55,
              delay: reducedMotion ? 0 : 0.45 + index * 0.12,
              ease: "easeOut",
            }}
          >
            <div className="speaker-figure__image-wrap">
              <img src={speaker.image} alt={speaker.imageAlt} />
            </div>
            <SpeakerLabel speaker={speaker} />
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
