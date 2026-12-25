import { Link } from "react-router-dom";

export default function Closing({ title = "Have data that needs a story?" }) {
  return (
    <section className="closing">
      <div className="wrap">
        <h2>{title}</h2>
        <Link to="/contact" className="btn">Get in touch</Link>
      </div>
    </section>
  );
}
