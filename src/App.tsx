import { useEffect, useRef, useState } from 'react';
import Phone from './components/Phone';
import Finishes from './components/Finishes';
import Specs from './components/Specs';
import { Camera, Display, Assist } from './components/Features';
import Reserve from './components/Reserve';
import { finishes, Finish, models, ModelName } from './data';

const NAV_LINKS = [
  ['design', 'Design'],
  ['camera', 'Camera'],
  ['display', 'Display'],
  ['ai', 'Assist'],
] as const;

export default function App() {
  const [finish, setFinish] = useState<Finish>(finishes[1]);
  const [model, setModel] = useState<ModelName>(models[0]);
  const [menuOpen, setMenuOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  const openReserve = (preferredModel?: ModelName) => {
    if (preferredModel) setModel(preferredModel);
    setMenuOpen(false);
    dialog.current?.showModal();
  };

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -40px 0px' },
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div style={{ ['--tone' as string]: finish.color }}>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="header-inner">
          <a href="#main" className="brand-mark">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.6" />
              <circle cx="12" cy="12" r="4" stroke="#c85a32" strokeWidth="1.6" />
              <circle cx="12" cy="12" r="1.25" fill="currentColor" />
            </svg>
            <span>halide</span>
            <span className="brand-series">One</span>
          </a>

          <nav className="main-nav" aria-label="Main">
            {NAV_LINKS.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button type="button" className="btn btn-primary btn-sm" onClick={() => openReserve()}>
              Reserve
            </button>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                {menuOpen ? (
                  <path d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5" stroke="currentColor" strokeWidth="1.5" />
                ) : (
                  <path d="M2 5H14M2 11H14" stroke="currentColor" strokeWidth="1.5" />
                )}
              </svg>
            </button>
          </div>
        </div>

        <nav id="mobile-nav" className={`mobile-nav${menuOpen ? ' open' : ''}`} aria-label="Mobile">
          {NAV_LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main id="main">
        <div className="hero-band">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow mono">
                <span className="eyebrow-dot" aria-hidden="true" />
                Series 01 · Camera-First Flagship
              </p>
              <h1>Halide One sees in the dark.</h1>
              <p className="hero-lead">
                A 1-inch sensor and a variable aperture, in a 7.9 mm titanium body. From $899,
                shipping spring 2027.
              </p>

              <dl className="hero-metrics">
                <div className="hero-metric">
                  <dt>Main sensor</dt>
                  <dd>50 MP · 1-inch CMOS</dd>
                </div>
                <div className="hero-metric">
                  <dt>Aperture</dt>
                  <dd>f/1.6 – f/4.0 Iris</dd>
                </div>
                <div className="hero-metric">
                  <dt>Chassis</dt>
                  <dd>7.9 mm Grade 5 Ti</dd>
                </div>
              </dl>

              <div className="hero-actions">
                <button type="button" className="btn btn-primary" onClick={() => openReserve()}>
                  Reserve Halide One
                </button>
                <a className="btn btn-secondary" href="#design">
                  Explore hardware
                </a>
              </div>

              <Finishes value={finish} onChange={setFinish} />
            </div>

            <Phone finish={finish} />
          </div>
        </div>

        <Specs onReserveModel={(selected) => openReserve(selected)} />
        <Camera />
        <Display />
        <Assist />
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <div className="brand-mark">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="12" cy="12" r="4" stroke="#c85a32" strokeWidth="1.6" />
                <circle cx="12" cy="12" r="1.25" fill="currentColor" />
              </svg>
              <span>halide</span>
            </div>
            <p className="footer-note">
              Halide is a fictional brand. Specs and prices are placeholders.
            </p>
          </div>

          <nav className="footer-links" aria-label="Footer">
            {NAV_LINKS.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>

          <a className="footer-top" href="#main">
            Back to top ↑
          </a>
        </div>
      </footer>

      <Reserve
        ref={dialog}
        finish={finish}
        model={model}
        onFinishChange={setFinish}
        onModelChange={setModel}
      />
    </div>
  );
}
