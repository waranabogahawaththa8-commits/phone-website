import { useState } from 'react';

const lenses = [
  {
    label: '0.6×',
    mm: 14,
    scale: 1,
    exif: 'f/2.2 · 1/30 s · ISO 160',
    desc: '14 mm ultra-wide · 122° field',
  },
  {
    label: '1×',
    mm: 23,
    scale: 1.38,
    exif: 'f/1.6 · 1/60 s · ISO 100',
    desc: '23 mm 1-inch main · Variable iris',
  },
  {
    label: '3×',
    mm: 70,
    scale: 2.1,
    exif: 'f/2.4 · 1/125 s · ISO 200',
    desc: '70 mm optical mid-tele · Dual-pixel AF',
  },
  {
    label: '5×',
    mm: 115,
    scale: 2.85,
    exif: 'f/2.8 · 1/160 s · ISO 320',
    desc: '115 mm periscope · 6-stop OIS',
  },
] as const;

const assists = [
  {
    title: 'Remove the crowd',
    tag: 'IMAGE · NPU',
    inputLabel: 'Source frame · IMG_4082.DNG',
    inputText: 'Coastal promenade captured at 23 mm, f/1.6 with seven moving background figures.',
    answer: 'Seven passers-by removed. The original is kept beside your edit.',
    chips: ['Non-destructive layer', 'Local depth mask', 'DNG preserved'],
  },
  {
    title: 'Summarise my call',
    tag: 'VOICE · LOCAL',
    inputLabel: 'Encrypted call memo · 04:18',
    inputText: 'Audio transcription processed on-device via H2 Whisper engine. Zero external packets.',
    answer: 'Dinner moved to 8 pm Friday. You agreed to book the table.',
    chips: ['Time: Fri 20:00', 'Action: Book table', 'Zero cloud upload'],
  },
  {
    title: 'Translate this menu',
    tag: 'OPTICS · OCR',
    inputLabel: 'Live viewfinder · 23 mm',
    inputText: 'Detected text: "Bar grillé, beurre de citron vert. Allergènes : poissons, lait."',
    answer: 'Grilled seabass, lime butter. Contains fish and dairy.',
    chips: ['Allergen alert: Fish', 'Allergen alert: Dairy', 'Offline pack'],
  },
] as const;

export function Camera() {
  const [i, setI] = useState(1);
  const [guides, setGuides] = useState(true);
  const current = lenses[i];

  return (
    <section id="camera" className="band-paper reveal">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-index mono">02 / Optical System</span>
            <h2>Four lengths, one look.</h2>
          </div>
          <p className="section-lead">
            Colour and grain stay matched as you move from wide to long. White balance, tone
            curve, and micro-contrast stay locked across all sensors.
          </p>
        </div>

        <div className="viewfinder-shell">
          <div className="viewfinder-frame">
            <img
              src="/images/camera-scene.jpg"
              alt="Blue-hour coastal concrete observatory photographed through Halide One optical focal lengths"
              className="viewfinder-photo"
              style={{ transform: `scale(${current.scale})` }}
              loading="lazy"
              decoding="async"
            />
            <div className={`viewfinder-guides${guides ? ' visible' : ''}`} aria-hidden="true">
              <span className="vf-corner vf-tl" />
              <span className="vf-corner vf-tr" />
              <span className="vf-corner vf-bl" />
              <span className="vf-corner vf-br" />
              <span className="vf-crosshair" />
            </div>
          </div>

          <div className="viewfinder-bar">
            <div className="focal-controls" role="group" aria-label="Camera focal lengths">
              {lenses.map((lens, k) => (
                <button
                  key={lens.label}
                  type="button"
                  className="focal-btn"
                  aria-pressed={i === k}
                  onClick={() => setI(k)}
                >
                  <span>{lens.label}</span>
                  <small>{lens.mm} mm</small>
                </button>
              ))}
            </div>

            <div className="focal-meta">
              <output className="focal-output" aria-live="polite">
                {current.mm} mm equivalent
              </output>
              <span className="focal-exif">{current.exif}</span>
              <button
                type="button"
                className="guide-toggle"
                aria-pressed={guides}
                onClick={() => setGuides((g) => !g)}
              >
                Framelines
              </button>
            </div>
          </div>
        </div>

        <div className="lens-strip">
          {lenses.map((lens) => (
            <div key={lens.label} className="lens-item">
              <strong>
                {lens.label} · {lens.mm} mm
              </strong>
              <span>{lens.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const displayPresets = [
  { label: '1 nit · Darkroom', value: 1 },
  { label: '180 nits · Studio', value: 180 },
  { label: '1,600 nits · Overcast', value: 1600 },
  { label: '3,200 nits · Noon sun', value: 3200 },
] as const;

export function Display() {
  const [nits, setNits] = useState(1600);
  const ratio = nits / 3200;
  // Perceptual luminance curve so 1 nit remains legible against true darkroom black
  const perceptualBrightness = 0.14 + Math.pow(ratio, 0.42) * 0.98;
  const perceptualContrast = 0.92 + ratio * 0.14;

  const environment =
    nits <= 20
      ? 'Darkroom / Bedside'
      : nits <= 400
        ? 'Indoor Calibrated'
        : nits <= 1800
          ? 'Open Shade'
          : 'Direct Noon Sun';

  return (
    <section id="display" className="band-dark reveal">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-index mono">03 / LTPO OLED</span>
            <h2>Readable at noon.</h2>
          </div>
          <p className="section-lead">
            Up to 3,200 nits outdoors, down to 1 nit in bed. Hardware DC dimming holds accurate
            shadow gradations without low-frequency flicker.
          </p>
        </div>

        <div className="display-stage">
          <div className="display-hardware">
            <div className="display-screen">
              <img
                src="/images/display-scene.jpg"
                alt="High-contrast alpine peak photograph demonstrating OLED luminance from 1 to 3,200 nits"
                className="display-photo"
                style={{
                  filter: `brightness(${perceptualBrightness.toFixed(3)}) contrast(${perceptualContrast.toFixed(3)})`,
                }}
                loading="lazy"
                decoding="async"
              />
              <div className="display-hud mono">
                <div className="display-hud-row">
                  <span>09:41 · P3 10-BIT</span>
                  <span>{nits.toLocaleString()} CD/M²</span>
                </div>
                <div className="display-hud-row">
                  <span>{environment}</span>
                  <span>1–144 HZ LTPO</span>
                </div>
              </div>
            </div>
          </div>

          <div className="display-console">
            <div>
              <div className="nits-readout">
                <span className="nits-value tabular" aria-live="polite">
                  {nits.toLocaleString()} nits
                </span>
                <span className="nits-env mono">{environment}</span>
              </div>

              <div className="slider-control" style={{ marginTop: '1.25rem' }}>
                <label htmlFor="brightness-range">
                  <span>Simulated luminance</span>
                  <span className="mono">1 – 3,200 cd/m²</span>
                </label>
                <input
                  id="brightness-range"
                  className="range-input"
                  type="range"
                  min={1}
                  max={3200}
                  value={nits}
                  onChange={(e) => setNits(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="preset-row" role="group" aria-label="Brightness presets">
              {displayPresets.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  className="preset-btn"
                  aria-pressed={nits === p.value}
                  onClick={() => setNits(p.value)}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <ul className="display-specs">
              <li>
                <span>Peak HDR luminance</span>
                <span className="mono">3,200 nits</span>
              </li>
              <li>
                <span>Nighttime minimum</span>
                <span className="mono">1 nit</span>
              </li>
              <li>
                <span>Dimming method</span>
                <span className="mono">Hardware DC</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Assist() {
  const [i, setI] = useState(0);
  const current = assists[i];

  return (
    <section id="ai" className="band-graphite reveal">
      <div className="container">
        <div className="assist-layout">
          <div>
            <span className="section-index mono">04 / On-Device Silicon</span>
            <h2>Help that stays on your phone.</h2>
            <p className="hero-lead" style={{ marginTop: '1rem' }}>
              Halide Assist runs these on the H2 chip, so nothing is uploaded.
            </p>

            <div className="assist-tabs" role="group" aria-label="On-device Assist tasks">
              {assists.map((item, k) => (
                <button
                  key={item.title}
                  type="button"
                  className="assist-tab"
                  aria-pressed={i === k}
                  onClick={() => setI(k)}
                >
                  <span className="assist-tab-title">{item.title}</span>
                  <span className="assist-tab-tag">{item.tag}</span>
                </button>
              ))}
            </div>

            <div className="privacy-bar">
              <div className="privacy-stat">
                <strong>0 KB</strong>
                <span>Network egress</span>
              </div>
              <div className="privacy-stat">
                <strong>H2 NPU</strong>
                <span>Dedicated enclave</span>
              </div>
              <div className="privacy-stat">
                <strong>&lt; 180 ms</strong>
                <span>Local response</span>
              </div>
            </div>
          </div>

          <div className="assist-device" aria-live="polite">
            <div className="assist-device-bar mono">
              <span className="assist-status-pill">
                <span className="eyebrow-dot" aria-hidden="true" />
                Halide Assist · Local Mode
              </span>
              <span>{current.tag}</span>
            </div>

            <div className="assist-device-body">
              <div className="assist-preview-box">
                <div className="assist-preview-label mono">{current.inputLabel}</div>
                <p className="assist-quote">{current.inputText}</p>
              </div>

              <div className="assist-answer-box">
                <div className="mono">Result</div>
                <p className="assist-answer">{current.answer}</p>
              </div>

              <div className="assist-actions-row">
                {current.chips.map((chip) => (
                  <span key={chip} className="assist-chip">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
