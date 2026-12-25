import Closing from "../components/Closing.jsx";
import PageHead from "../components/PageHead.jsx";
import { content } from "../data/content.js";

export default function Services() {
  return (
    <>
      <PageHead title="How I can help">Take one of these, or all of them in a row.</PageHead>
      <section className="wrap part">
        <ul className="help">
          {content.services.map((s) => (
            <li key={s.title}>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <Closing title="Tell me what you want to know." />
    </>
  );
}
