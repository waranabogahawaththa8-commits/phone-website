import { FormEvent, forwardRef, useState } from 'react';
import { finishes, Finish, models, ModelName, prices } from '../data';

type Props = {
  finish: Finish;
  model: ModelName;
  onFinishChange: (finish: Finish) => void;
  onModelChange: (model: ModelName) => void;
};

const Reserve = forwardRef<HTMLDialogElement, Props>(
  ({ finish, model, onFinishChange, onModelChange }, ref) => {
    const [done, setDone] = useState<{ email: string; model: ModelName; finishName: string } | null>(
      null,
    );
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    async function submit(e: FormEvent<HTMLFormElement>) {
      e.preventDefault();
      const form = e.currentTarget;
      const fd = new FormData(form);
      const email = String(fd.get('email') ?? '').trim();
      const chosenModel = (String(fd.get('model') ?? model) as ModelName) || model;
      const payload = {
        name: String(fd.get('name') ?? '').trim(),
        email,
        model: chosenModel,
        finish: finish.id,
      };

      setBusy(true);
      setError('');
      try {
        const res = await fetch('/api/reservations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(10000),
        });
        const body = await res.json().catch(() => ({}));
        if (!res.ok || !body.ok) throw new Error(body.error);
        setDone({ email, model: chosenModel, finishName: finish.name });
        form.reset();
      } catch (err) {
        setError(
          (err instanceof Error && err.name === 'Error' && err.message) ||
            'Could not reach the server. Try again.',
        );
      } finally {
        setBusy(false);
      }
    }

    return (
      <dialog
        ref={ref}
        className="reserve-dialog"
        aria-labelledby="reserve-title"
        onClose={() => {
          setDone(null);
          setError('');
        }}
      >
        <div className="dialog-head">
          <div>
            <span className="mono" style={{ color: 'var(--ink-dim)' }}>
              Spring 2027 Allocation
            </span>
            <h2 id="reserve-title">{done ? 'Reservation noted' : 'Reserve your Halide'}</h2>
          </div>
          <form method="dialog">
            <button className="dialog-close" aria-label="Close">
              ×
            </button>
          </form>
        </div>

        <div className="dialog-body">
          {done ? (
            <div className="reserve-done" role="status">
              <p>We have your reservation request for {done.email}.</p>
              <div className="reserve-receipt">
                <div>
                  <span>Model</span>
                  <strong>{done.model}</strong>
                </div>
                <div>
                  <span>Finish</span>
                  <strong>{done.finishName}</strong>
                </div>
                <div>
                  <span>Deposit due today</span>
                  <strong>$0</strong>
                </div>
              </div>
              <form method="dialog">
                <button className="btn btn-primary" style={{ width: '100%' }}>
                  Done
                </button>
              </form>
            </div>
          ) : (
            <form onSubmit={submit} className="fields">
              <div className="reserve-summary">
                <span className="swatch" style={{ background: finish.swatch }} aria-hidden="true" />
                <p className="reserve-summary-text">
                  Finish: <strong>{finish.name}</strong> ({finish.code}). No payment today.
                </p>
              </div>

              <label className="field">
                <span>Model</span>
                <select
                  name="model"
                  value={model}
                  onChange={(e) => onModelChange(e.target.value as ModelName)}
                >
                  {models.map((m, i) => (
                    <option key={m} value={m}>
                      {m}, from {prices[i]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>Chassis finish</span>
                <select
                  aria-label="Chassis finish"
                  value={finish.id}
                  onChange={(e) => {
                    const next = finishes.find((f) => f.id === e.target.value);
                    if (next) onFinishChange(next);
                  }}
                >
                  {finishes.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name} — {f.note}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span>Name</span>
                <input name="name" required autoComplete="name" pattern=".*\S.*" />
              </label>

              <label className="field">
                <span>Email</span>
                <input name="email" type="email" required autoComplete="email" />
              </label>

              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className="btn btn-primary" disabled={busy}>
                {busy ? 'Reserving…' : 'Reserve phone'}
              </button>
            </form>
          )}
        </div>
      </dialog>
    );
  },
);

export default Reserve;
