import { useRef, useState, type KeyboardEvent } from "react";
import "./StepThrough.css";

type Step = {
  id: string;
  label: string;
  detail: string;
  note?: string;
};

type Props = {
  steps: Step[];
  title: string;
};

export default function StepThrough({ steps, title }: Props) {
  const [active, setActive] = useState(0);
  const nodes = useRef<Array<HTMLButtonElement | null>>([]);
  const step = steps[active];
  const last = steps.length - 1;

  const go = (i: number, focus = false) => {
    const next = Math.max(0, Math.min(last, i));
    setActive(next);
    if (focus) nodes.current[next]?.focus();
  };

  const onKey = (e: KeyboardEvent<HTMLOListElement>) => {
    const map: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: last,
    };
    if (!(e.key in map)) return;
    e.preventDefault();
    go(map[e.key], true);
  };

  return (
    <div className="st">
      <ol className="st__rail" aria-label={`${title} pipeline`} onKeyDown={onKey}>
        {steps.map((s, i) => (
          <li key={s.id} className="st__item" data-state={i < active ? "done" : i === active ? "on" : "todo"}>
            <button
              ref={(el) => {
                nodes.current[i] = el;
              }}
              type="button"
              className="st__node"
              aria-current={i === active ? "step" : undefined}
              aria-controls="st-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => go(i)}
            >
              <span className="st__num">{String(i + 1).padStart(2, "0")}</span>
              <span className="st__label">{s.label}</span>
            </button>
          </li>
        ))}
      </ol>

      <div id="st-panel" className="st__panel" aria-live="polite">
        <p className="st__count">
          Step {active + 1} of {steps.length}
        </p>
        <h3 className="st__title">{step.label}</h3>
        <p className="st__detail">{step.detail}</p>
        {step.note && <p className="st__note">{step.note}</p>}

        <div className="st__controls">
          <button type="button" className="btn btn--ghost" onClick={() => go(active - 1)} disabled={active === 0}>
            <span aria-hidden="true">←</span> Prev
          </button>
          <button type="button" className="btn btn--solid" onClick={() => go(active === last ? 0 : active + 1)}>
            {active === last ? "Restart" : "Next"} <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
