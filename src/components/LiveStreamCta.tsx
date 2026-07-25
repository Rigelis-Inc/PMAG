export function LiveStreamCta() {
  return (
    <section className="live-stream-cta" aria-label="Live stream">
      <div className="live-stream-cta__copy">
        <span className="live-stream-cta__signal" aria-hidden="true" />
        <div>
          <span className="live-stream-cta__eyebrow">Live coverage</span>
          <h2>Watch PMAG Day live</h2>
        </div>
      </div>

      <a
        className="live-stream-cta__link"
        href="https://psgh90.com/live"
        target="_blank"
        rel="noreferrer"
      >
        <span>Watch Live</span>
        <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
