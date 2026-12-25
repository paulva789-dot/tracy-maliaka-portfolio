import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { asset, content } from "../data/content.js";
import { TRACK_RATIO, dotField } from "../dotField.js";
import { still } from "../hooks.js";
import CvButton from "./CvButton.jsx";

const skills = [...content.skills].sort((a, b) => b.percent - a.percent);
const points = skills.reduce((sum, s) => sum + s.percent, 0);

export default function Hero() {
  const [clean, setClean] = useState(still);
  const box = useRef(null);
  const canvas = useRef(null);
  const list = useRef(null);
  const field = useRef(null);
  const opening = useRef(0);
  const waiting = useRef(null);

  const show = (to) => {
    waiting.current?.disconnect();
    clearTimeout(opening.current);
    setClean(to);
    field.current.go(to, still());
  };

  useEffect(() => {
    // Kept by hand: on leaving, the ref is emptied a moment before the drawing is stopped.
    const rows = list.current;
    field.current = dotField({
      box: box.current,
      canvas: canvas.current,
      list: rows,
      tracks: () => [...rows.querySelectorAll(".dots__track")],
      counts: skills.map((s) => s.percent),
    });
    // Open messy, then clear up once the visitor can see it (on a phone that is after a scroll).
    // With less motion the chart is simply there.
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      opening.current = setTimeout(() => show(true), 1000);
    }, { threshold: 0.4 });
    waiting.current = io;
    if (still()) field.current.go(true, true);
    else io.observe(rows);
    return () => {
      io.disconnect();
      clearTimeout(opening.current);
      field.current.stop();
    };
  }, []);

  return (
    <section className="hero" ref={box}>
      <canvas ref={canvas} aria-hidden="true" />
      <div className="wrap hero__grid">
        <div>
          {content.heroPhoto && <img className="portrait" src={asset(content.heroPhoto)} alt={content.name} width="120" height="120" />}
          <h1>
            {content.firstName} <span>{content.lastName}</span>
          </h1>
          <p className="hero__line">{content.tagline}</p>
          <p>
            {content.role} in {content.contact.location}. {content.available}.
          </p>
          <div className="row">
            <Link to="/projects" className="btn">See my projects</Link>
            <Link to="/contact" className="btn btn--line">Get in touch</Link>
            <CvButton className="link" />
          </div>
        </div>

        <div className={"chart" + (clean ? "" : " is-raw")}>
          <h2 className="sr-only">My skills</h2>
          <ol className="dots" ref={list}>
            {skills.map((s) => (
              <li key={s.name}>
                <span>{s.name}</span>
                <i className="dots__track" style={{ aspectRatio: TRACK_RATIO }} />
                <b>{s.percent}</b>
              </li>
            ))}
          </ol>
          <div className="chart__foot">
            <div className="switch" role="group" aria-label="Show the data">
              <button type="button" aria-pressed={!clean} onClick={() => show(false)}>Raw</button>
              <button type="button" aria-pressed={clean} onClick={() => show(true)}>Clean</button>
            </div>
            <p>{clean ? "My skills, rated by me. One dot is one point out of 100." : `${points} loose points. Press Clean to sort them.`}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
