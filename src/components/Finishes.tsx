import { finishes, Finish } from '../data';

type Props = {
  value: Finish;
  onChange: (finish: Finish) => void;
};

export default function Finishes({ value, onChange }: Props) {
  return (
    <fieldset className="finishes">
      <legend className="sr">Choose a chassis finish</legend>
      <div className="finishes-head mono">
        <span className="finishes-title">Chassis Finish</span>
        <span className="finishes-code">{value.code}</span>
      </div>
      <div className="finishes-row">
        {finishes.map((f) => {
          const selected = value.id === f.id;
          return (
            <label key={f.id} className="finish-option" data-selected={selected} title={f.name}>
              <input
                type="radio"
                name="finish"
                value={f.id}
                checked={selected}
                onChange={() => onChange(f)}
              />
              <span className="swatch" style={{ background: f.swatch }} aria-hidden="true" />
              <span className="finish-label">{f.name}</span>
            </label>
          );
        })}
      </div>
      <p className="finishes-note" aria-live="polite">
        <strong>{value.name}</strong> — {value.note}
      </p>
    </fieldset>
  );
}
