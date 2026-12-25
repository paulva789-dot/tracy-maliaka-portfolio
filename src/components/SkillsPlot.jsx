import { useLayoutEffect, useRef, useState } from "react";
import { content } from "../data/content.js";
import { still, useSeen } from "../hooks.js";

const SORTS = [
  ["Strongest first", (a, b) => b.percent - a.percent],
  ["By type", (a, b) => a.group.localeCompare(b.group) || b.percent - a.percent],
  ["A to Z", (a, b) => a.name.localeCompare(b.name)],
];

export default function SkillsPlot() {
  const [sort, setSort] = useState(0);
  const [ref, seen] = useSeen();
  const before = useRef(new Map());
  const rows = [...content.skills].sort(SORTS[sort][1]);

  const choose = (i) => {
    for (const li of ref.current.children) before.current.set(li.dataset.name, li.getBoundingClientRect().top);
    setSort(i);
  };

  // Each row travels from its old place to its new one, so the eye can follow it.
  useLayoutEffect(() => {
    if (!before.current.size || still()) return;
    for (const li of ref.current.children) {
      const from = before.current.get(li.dataset.name) - li.getBoundingClientRect().top;
      if (from) li.animate([{ transform: `translateY(${from}px)` }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.2,.8,.2,1)" });
    }
  }, [sort]);

  return (
    <div>
      <div className="switch" role="group" aria-label="Sort the skills">
        {SORTS.map(([label], i) => (
          <button key={label} type="button" aria-pressed={sort === i} onClick={() => choose(i)}>{label}</button>
        ))}
      </div>
      <ol className={"plot" + (seen ? " is-seen" : "")} ref={ref}>
        {rows.map((s) => (
          <li key={s.name} data-name={s.name}>
            <div>
              <h2>{s.name}</h2>
              <p>{s.note}</p>
            </div>
            <div className="plot__track" style={{ "--v": s.percent }}>
              <i>
                <b>{s.percent}</b>
              </i>
            </div>
            <p className="plot__level">
              {s.level}
              <span>{s.group}</span>
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
