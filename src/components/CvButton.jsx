import { content } from "../data/content.js";

export default function CvButton({ className = "btn btn-ghost", download = false }) {
  const file = content.cvFile;
  if (!file) {
    return (
      <span className={className + " is-disabled"} aria-disabled="true" title="CV file not added yet">
        CV coming soon
      </span>
    );
  }
  const href = import.meta.env.BASE_URL + file;
  return (
    <a
      className={className}
      href={href}
      {...(download ? { download: true } : { target: "_blank", rel: "noreferrer" })}
    >
      {download ? "Download CV" : "View CV"}
    </a>
  );
}
