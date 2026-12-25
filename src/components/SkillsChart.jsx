import { useReveal } from "../hooks.js";
import { content } from "../data/content.js";

const groups = ["Analysis", "Visualization", "Communication"];

export default function SkillsChart({ compact = false }) {
  const [ref, shown] = useReveal();
  const list = compact ? content.skills.slice(0, 5) : content.skills;

  return (
    <div className={"skills-chart" + (shown ? " in" : "")} ref={ref}>
      {(compact ? [null] : groups).map((g) => {
        const items = g ? list.filter((s) => s.group === g) : list;
        if (!items.length) return null;
        return (
          <div className="sk-group" key={g || "all"}>
            {g && <h3 className="sk-title mono">{g}</h3>}
            {items.map((s, i) => (
              <div className="sk-row" key={s.name}>
                <div className="sk-top">
                  <strong>{s.name}</strong>
                  <span className="mono">{s.level} · {s.percent}%</span>
                </div>
                <div
                  className="sk-track"
                  role="progressbar"
                  aria-valuenow={s.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={s.name}
                >
                  <i style={{ "--w": s.percent + "%", "--d": i * 90 + "ms" }} />
                </div>
                {!compact && <p className="sk-note">{s.note}</p>}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
