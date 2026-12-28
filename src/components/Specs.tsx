import { useState } from 'react';
import { hotspots, models, ModelName, prices, specs } from '../data';

type Props = {
  onReserveModel: (model: ModelName) => void;
};

export default function Specs({ onReserveModel }: Props) {
  const [active, setActive] = useState(0);
  const current = hotspots[active];

  return (
    <section id="design" className="band-dark reveal">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-index mono">01 / Industrial Design</span>
            <h2>Built around the glass.</h2>
          </div>
          <p className="section-lead">
            A bead-blasted Grade 5 titanium frame and stepped optical housing machined to carry a
            full 1-inch sensor inside a 7.9 mm body.
          </p>
        </div>

        <div className="craft-banner">
          <div className="craft-photo">
            <img
              src="/images/hardware-macro.jpg"
              alt="Close-up studio view of the Halide One titanium rail, knurled shutter key, and variable-aperture lens housing"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="craft-notes">
            <div>
              <h3>Tactile optical mechanics</h3>
              <p>
                A dedicated two-stage diamond-knurled shutter button wakes the camera from sleep
                and locks focus on half-press, paired with a six-blade mechanical iris behind
                sapphire glass.
              </p>
            </div>
            <ul className="craft-callouts">
              <li>
                <span>Perimeter alloy</span>
                <span>Grade 5 Ti-6Al-4V</span>
              </li>
              <li>
                <span>Chassis thickness</span>
                <span>7.9 mm</span>
              </li>
              <li>
                <span>Lens cover</span>
                <span>Sapphire crystal</span>
              </li>
              <li>
                <span>Ingress seal</span>
                <span>IP68 · 1.5 m</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="architecture-grid">
          <div className="blueprint-stage">
            <div className="blueprint-canvas">
              <svg
                viewBox="0 0 360 540"
                className="blueprint-svg"
                role="img"
                aria-label="Halide One internal hardware schematic with selectable subsystem callouts"
              >
                {/* Dimension lines */}
                <line x1="61" y1="22" x2="299" y2="22" stroke="#343945" strokeWidth="1" />
                <line x1="61" y1="17" x2="61" y2="27" stroke="#343945" strokeWidth="1" />
                <line x1="299" y1="17" x2="299" y2="27" stroke="#343945" strokeWidth="1" />
                <text
                  x="180"
                  y="16"
                  textAnchor="middle"
                  fill="#6f7582"
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  73.4 MM · GRADE 5 TI
                </text>

                {/* Outer titanium frame (left rail x=61 => 17%) */}
                <rect
                  x="61"
                  y="42"
                  width="238"
                  height="456"
                  rx="30"
                  fill="#111318"
                  stroke={active === 2 ? '#c85a32' : '#4a505e'}
                  strokeWidth={active === 2 ? '2' : '1.4'}
                />
                <rect
                  x="67"
                  y="48"
                  width="226"
                  height="444"
                  rx="25"
                  fill="none"
                  stroke="#262a33"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                {/* Knurled shutter button along rail */}
                <rect
                  x="57"
                  y="246"
                  width="4"
                  height="48"
                  rx="1"
                  fill={active === 2 ? '#c85a32' : '#7b8291'}
                />

                {/* Camera module perimeter */}
                <rect
                  x="80"
                  y="64"
                  width="200"
                  height="120"
                  rx="18"
                  fill="#161920"
                  stroke="#343945"
                  strokeWidth="1.2"
                />

                {/* 01 Main 1-inch sensor assembly (x=133, y=124) */}
                <g>
                  <circle
                    cx="133"
                    cy="124"
                    r="44"
                    fill="#0d0f13"
                    stroke={active === 0 ? '#c85a32' : '#656c7a'}
                    strokeWidth={active === 0 ? '1.8' : '1.2'}
                  />
                  <circle
                    cx="133"
                    cy="124"
                    r="30"
                    fill="none"
                    stroke={active === 0 ? '#f2f0eb' : '#3a3f4b'}
                    strokeWidth="1"
                  />
                  <circle cx="133" cy="124" r="14" fill="none" stroke="#535a68" strokeWidth="1" />
                  <rect
                    x="123"
                    y="114"
                    width="20"
                    height="20"
                    rx="2"
                    fill="none"
                    stroke={active === 0 ? '#c85a32' : '#4a505e'}
                    strokeWidth="1"
                  />
                </g>

                {/* 02 Folded periscope telephoto (x=230, y=124) */}
                <g>
                  <circle
                    cx="230"
                    cy="124"
                    r="28"
                    fill="#0d0f13"
                    stroke={active === 1 ? '#c85a32' : '#656c7a'}
                    strokeWidth={active === 1 ? '1.8' : '1.2'}
                  />
                  <rect
                    x="217"
                    y="111"
                    width="26"
                    height="26"
                    rx="3"
                    fill="none"
                    stroke={active === 1 ? '#f2f0eb' : '#4a505e'}
                    strokeWidth="1"
                  />
                  <line
                    x1="217"
                    y1="137"
                    x2="243"
                    y2="111"
                    stroke={active === 1 ? '#c85a32' : '#3a3f4b'}
                    strokeWidth="1"
                  />
                </g>

                {/* 04 Silicon-carbon dual cell battery + wireless coil (center 180, 362) */}
                <g>
                  <rect
                    x="98"
                    y="250"
                    width="164"
                    height="214"
                    rx="12"
                    fill="#14171d"
                    stroke={active === 3 ? '#c85a32' : '#363b46'}
                    strokeWidth={active === 3 ? '1.8' : '1.2'}
                  />
                  <circle
                    cx="180"
                    cy="362"
                    r="46"
                    fill="none"
                    stroke={active === 3 ? '#f2f0eb' : '#2d323c'}
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx="180"
                    cy="362"
                    r="32"
                    fill="none"
                    stroke={active === 3 ? '#c85a32' : '#282c36'}
                    strokeWidth="1"
                  />
                  <text
                    x="180"
                    y="444"
                    textAnchor="middle"
                    fill="#6f7582"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    5,600 MAH SI-C CELL
                  </text>
                </g>
              </svg>

              {hotspots.map((h, i) => (
                <button
                  key={h.name}
                  type="button"
                  className="hotspot-pin"
                  style={{ left: `${h.x}%`, top: `${h.y}%` }}
                  aria-label={`${h.name}: ${h.spec}`}
                  aria-pressed={active === i}
                  onClick={() => setActive(i)}
                >
                  {h.code}
                </button>
              ))}
            </div>
          </div>

          <div className="dossier-panel">
            <div className="dossier-tabs" role="tablist" aria-label="Hardware subsystems">
              {hotspots.map((h, i) => (
                <button
                  key={h.name}
                  type="button"
                  role="tab"
                  className="dossier-tab"
                  aria-selected={active === i}
                  onClick={() => setActive(i)}
                >
                  <span className="dossier-tab-code">{h.code}</span>
                  <span>{h.name}</span>
                </button>
              ))}
            </div>

            <div className="dossier-body" aria-live="polite">
              <span className="dossier-spec mono">
                Subsystem {current.code} · {current.spec}
              </span>
              <h3>{current.name}</h3>
              <p>{current.text}</p>
            </div>

            <div className="dossier-footer mono">
              <span>Orthographic internal layout</span>
              <span>Select pin 01–04</span>
            </div>
          </div>
        </div>

        <div className="matrix-wrap" tabIndex={0} role="region" aria-label="Model comparison">
          <table className="spec-table">
            <thead>
              <tr>
                <td aria-hidden="true" />
                {models.map((m, i) => (
                  <th key={m} scope="col">
                    {m}
                    <small>From {prices[i]}</small>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {specs.map(([label, standard, pro]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{standard}</td>
                  <td>{pro}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td aria-hidden="true" />
                {models.map((m) => (
                  <td key={m}>
                    <button
                      type="button"
                      className="matrix-reserve-link"
                      onClick={() => onReserveModel(m)}
                    >
                      Reserve {m}
                    </button>
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </section>
  );
}
