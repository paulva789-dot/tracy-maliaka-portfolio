import { asset, content } from "../data/content.js";

export default function CvButton({ className = "btn btn--line" }) {
  if (!content.cvFile) return <span className="soon">CV coming soon</span>;
  return (
    <a className={className} href={asset(content.cvFile)} target="_blank" rel="noreferrer">
      View my CV
    </a>
  );
}
