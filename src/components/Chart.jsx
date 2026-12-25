/** Project charts. Every value is written out, so nothing depends on colour or on guessing. */
const WIDE = 5;

/** Columns of dots: one dot is one unit. */
function Bars({ data, labels }) {
  return (
    <ol className="bars">
      {data.map((v, i) => {
        const rows = Math.ceil(v / WIDE);
        return (
          <li key={labels[i]}>
            <b>{v}</b>
            <svg viewBox={`0 0 ${WIDE} ${rows}`} aria-hidden="true">
              {Array.from({ length: v }, (_, n) => (
                <circle key={n} cx={(n % WIDE) + 0.5} cy={rows - Math.floor(n / WIDE) - 0.5} r="0.38" />
              ))}
            </svg>
            <span>{labels[i]}</span>
          </li>
        );
      })}
    </ol>
  );
}

/** Points joined by a line, on a scale that starts at zero. */
function Line({ data, labels }) {
  const top = Math.max(...data) * 1.2;
  const at = data.map((v, i) => [(i / (data.length - 1)) * 100, 100 - (v / top) * 100]);
  return (
    <div className="line">
      <div className="line__plot">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline points={at.map((p) => p.join(",")).join(" ")} />
        </svg>
        <ol>
          {data.map((v, i) => (
            <li key={labels[i]} style={{ left: at[i][0] + "%", top: at[i][1] + "%" }}>
              <span className="sr-only">{labels[i]}: </span>
              <b>{v}</b>
            </li>
          ))}
        </ol>
      </div>
      <p aria-hidden="true">
        <span>{labels[0]}</span>
        <span>{labels[labels.length - 1]}</span>
      </p>
    </div>
  );
}

/** Parts of a whole: a hundred dots, one for each percent. */
function Parts({ data, labels }) {
  const kinds = data.flatMap((v, i) => Array(v).fill(i));
  return (
    <div className="parts">
      <svg viewBox="0 0 20 5" aria-hidden="true">
        {kinds.map((k, n) => (
          <circle key={n} className={"part-" + k} cx={Math.floor(n / 5) + 0.5} cy={(n % 5) + 0.5} r={k === 2 ? 0.32 : 0.38} />
        ))}
      </svg>
      <ul>
        {data.map((v, i) => (
          <li key={labels[i]}>
            <svg viewBox="0 0 1 1" aria-hidden="true">
              <circle className={"part-" + i} cx=".5" cy=".5" r={i === 2 ? 0.36 : 0.42} />
            </svg>
            <b>{v}%</b> {labels[i]}
          </li>
        ))}
      </ul>
    </div>
  );
}

const KINDS = { bar: Bars, line: Line, parts: Parts };

export default function Chart({ type, data, labels, title, sample }) {
  const Kind = KINDS[type];
  return (
    <figure className="figure">
      <figcaption>
        {title}.{sample && " Sample data."}
      </figcaption>
      <Kind data={data} labels={labels} />
    </figure>
  );
}
