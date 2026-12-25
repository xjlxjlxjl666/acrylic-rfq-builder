const VERSIONS = [
  { label: 'Vanilla', href: '../../index.html' },
  { label: 'React', href: './index.html', current: true },
  { label: 'Vue 3', href: '../vue3/index.html' },
  { label: 'Vue 2', href: '../vue2/index.html' }
];

export default function Layout({ children }) {
  return (
    <>
      <header className="topbar">
        <div className="wrap topbar-inner">
          <div className="brand">
            <span className="brand-mark">JAYI</span>
            <span className="brand-text">
              ACRYLIC INDUSTRY LIMITED
              <span className="brand-sub">Acrylic games &amp; components since 2004</span>
            </span>
          </div>
          <nav className="version-switch" aria-label="Build">
            {VERSIONS.map((item) =>
              item.current ? (
                <span className="current" key={item.label}>
                  {item.label}
                </span>
              ) : (
                <a href={item.href} key={item.label}>
                  {item.label}
                </a>
              )
            )}
            <a href="https://github.com/xjlxjlxjl666/acrylic-rfq-builder" target="_blank" rel="noopener noreferrer">
              Source
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero stack-hero wrap">
          <p className="eyebrow">Free tool for importers, distributors and game brands</p>
          <h1>Acrylic RFQ Builder</h1>
          <p className="lede">
            A rough idea, a photo or a drawing is enough to start - but a supplier can only quote accurately
            when the specification is complete. Fill the form and this tool writes a structured, factory-ready
            request for quotation: item, finishing, packaging, order terms, and the ten questions every acrylic
            supplier should be answering on the first reply.
          </p>
          <p className="app-note">
            This build runs on React. The same enquiry logic also ships as vanilla JavaScript, Vue 3, Vue 2, a
            Flutter app and a Windows desktop build.
          </p>
        </section>

        {children}
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <p>MIT licensed. Fork it, retitle it for your own product category, keep the attribution.</p>
          <p className="credit">Developed by the JayiAcrylicGames team.</p>
        </div>
      </footer>
    </>
  );
}
