import CvButton from "../components/CvButton.jsx";
import PageHead from "../components/PageHead.jsx";
import { content } from "../data/content.js";

export default function Experience() {
  const list = content.experience;
  return (
    <>
      <PageHead title="Experience">
        {list.some((e) => e.sample) ? "Sample entries for now. The real roles and names will follow." : "Where I have worked and studied."}
      </PageHead>
      <section className="wrap part">
        <ol className="time">
          {list.map((e, i) => (
            <li key={i}>
              <p className="time__when">{e.period}</p>
              <div>
                <h2>{e.title}</h2>
                <p className="soft">{e.place}</p>
                <ul>
                  {e.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <div className="row">
          <CvButton className="btn" />
        </div>
      </section>
    </>
  );
}
