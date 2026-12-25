import Closing from "../components/Closing.jsx";
import PageHead from "../components/PageHead.jsx";
import Project from "../components/Project.jsx";
import { content } from "../data/content.js";

export default function Projects() {
  return (
    <>
      <PageHead title="Projects">What was asked, what I did and what changed.</PageHead>
      <div className="wrap projects">
        {content.projects.map((p) => (
          <Project key={p.title} project={p} />
        ))}
      </div>
      <Closing title="Want an answer like these?" />
    </>
  );
}
