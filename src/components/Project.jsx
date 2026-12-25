import Chart from "./Chart.jsx";

export default function Project({ project: p }) {
  return (
    <article className="project">
      <div>
        <h2>{p.title}</h2>
        <p className="project__result">{p.result}</p>
        <p>{p.summary}</p>
        <p className="soft">
          Made with {p.tag.replace(" + ", " and ")}.{p.sample && " A sample project, to show how I work."}
        </p>
      </div>
      <Chart type={p.chart} data={p.data} labels={p.labels} title={p.chartTitle} sample={p.sample} />
    </article>
  );
}
