import { finishes, Finish } from '../data';

type Props = {
  finish: Finish;
};

export default function Phone({ finish }: Props) {
  return (
    <figure className="phone-plate">
      <div className="phone-viewport">
        {finishes.map((item) => (
          <img
            key={item.id}
            src={item.image}
            alt={`Rear studio view of Halide One in ${item.name} (${item.note})`}
            className={`phone-render${item.id === finish.id ? ' active' : ''}`}
            loading="eager"
            decoding="async"
            aria-hidden={item.id !== finish.id}
          />
        ))}
      </div>
      <figcaption className="plate-meta mono">
        <span className="plate-meta-status">
          <span className="plate-swatch-dot" aria-hidden="true" />
          {finish.code} · {finish.name}
        </span>
        <span>1:1 Studio Plate</span>
      </figcaption>
    </figure>
  );
}
