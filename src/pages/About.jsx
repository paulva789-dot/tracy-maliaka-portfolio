import Closing from "../components/Closing.jsx";
import PageHead from "../components/PageHead.jsx";
import { asset, content } from "../data/content.js";

export default function About() {
  return (
    <>
      <PageHead title="About me">{content.tagline}</PageHead>
      <section className="wrap part about">
        <div>
          {content.heroPhoto && <img className="portrait portrait--big" src={asset(content.heroPhoto)} alt={content.name} width="280" height="280" />}
          {content.fullBio.map((p, i) => (
            <p className="big" key={i}>{p}</p>
          ))}
        </div>
        <dl className="facts">
          {content.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Closing />
    </>
  );
}
