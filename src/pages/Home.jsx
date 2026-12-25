import { Link } from "react-router-dom";
import Closing from "../components/Closing.jsx";
import Hero from "../components/Hero.jsx";
import Project from "../components/Project.jsx";
import { content } from "../data/content.js";

export default function Home() {
  const [first, ...others] = content.projects;
  return (
    <>
      <Hero />
      <section className="wrap part intro">
        <h2>What I do</h2>
        <div>
          <p className="big">{content.shortBio}</p>
          <p className="row">
            <Link to="/about" className="link">More about me</Link>
            <Link to="/services" className="link">How I can help</Link>
          </p>
        </div>
      </section>
      <section className="part wash">
        <div className="wrap">
          <Project project={first} />
          <ul className="more">
            {others.map((p) => (
              <li key={p.title}>
                <Link to="/projects">
                  <strong>{p.title}</strong>
                  <span>{p.result}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Closing />
    </>
  );
}
