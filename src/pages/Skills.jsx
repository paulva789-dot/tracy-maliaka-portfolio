import { Link } from "react-router-dom";
import CvButton from "../components/CvButton.jsx";
import PageHead from "../components/PageHead.jsx";
import SkillsPlot from "../components/SkillsPlot.jsx";

export default function Skills() {
  return (
    <>
      <PageHead title="What I work with">
        The tools and methods I use most, and how confident I am in each, from 0 to 100. I rated them myself.
      </PageHead>
      <section className="wrap part">
        <SkillsPlot />
        <div className="row">
          <Link to="/projects" className="btn">See them in projects</Link>
          <CvButton />
        </div>
      </section>
    </>
  );
}
