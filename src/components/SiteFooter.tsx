export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span className="site-footer__year">© 2026</span>
      <span className="site-footer__divider" aria-hidden="true">
        |
      </span>
      <a
        href="https://www.rigelisinc.com/"
        target="_blank"
        rel="noreferrer"
        aria-label="Visit Rigelis Inc"
        className="site-footer__link"
      >
        <img
          src="/assets/brand/powered-by-rigelis-inc-white.png"
          alt="Powered by Rigelis Inc"
          className="site-footer__logo"
        />
      </a>
    </footer>
  );
}
