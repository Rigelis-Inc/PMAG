import type { BoardMember } from "../data/board";

interface GoverningBoardProps {
  members: BoardMember[];
}

export function GoverningBoard({ members }: GoverningBoardProps) {
  return (
    <section
      className="people-section people-section--board"
      aria-labelledby="governing-board-title"
    >
      <div className="people-section__header">
        <span className="eyebrow">Leadership</span>
        <h2 id="governing-board-title">Governing Board</h2>
        <p>The leadership guiding PMAG's work and advocacy.</p>
      </div>

      <div className="people-grid">
        {members.map((member) => (
          <article className="person-card" key={member.id}>
            <div className="person-card__portrait">
              <img src={member.image} alt={member.imageAlt} loading="lazy" />
            </div>
            <div className="person-card__caption">
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
