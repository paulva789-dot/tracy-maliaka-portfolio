import { Link } from "react-router-dom";
import Section from "../components/Section.jsx";
import SkillsChart from "../components/SkillsChart.jsx";
import CvButton from "../components/CvButton.jsx";

export default function Skills() {
  return (
    <Section label="Skills" title="What I work with" intro="Tools and methods I use most often, with how confident I am in each.">
      <div className="card chart-card"><SkillsChart /></div>
      <div className="btn-row">
        <CvButton className="btn btn-gold" />
        <Link to="/projects" className="btn btn-ghost">See them in projects</Link>
      </div>
    </Section>
  );
}
