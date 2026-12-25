import { useRef, useState } from "react";
import CvButton from "../components/CvButton.jsx";
import PageHead from "../components/PageHead.jsx";
import { content, socialLinks } from "../data/content.js";

export default function Contact() {
  const [said, setSaid] = useState("");
  const timer = useRef(0);
  const { email, location } = content.contact;

  const copy = async () => {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setSaid("Address copied.");
      timer.current = setTimeout(() => setSaid(""), 2500);
    } catch {
      setSaid("Copying is blocked here. Please select the address and copy it.");
    }
  };

  return (
    <>
      <PageHead title="Let’s talk">Have data that needs a story? Send me a message.</PageHead>
      <section className="wrap part contact">
        <a className="contact__mail" href={"mailto:" + email}>{email}</a>
        <div className="row">
          <a className="btn" href={"mailto:" + email}>Write an email</a>
          <button type="button" className="btn btn--line" onClick={copy}>Copy the address</button>
          <CvButton className="link" />
        </div>
        <p role="status" className="contact__said">{said}</p>
        <dl className="facts">
          <div>
            <dt>Based in</dt>
            <dd>{location}</dd>
          </div>
          {socialLinks.length > 0 && (
            <div>
              <dt>Elsewhere</dt>
              <dd className="row">
                {socialLinks.map((l) => (
                  <a key={l.label} className="link" href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </section>
    </>
  );
}
