import { useEffect, useRef, useState } from "react";
import { CONTACTS } from "../data/content.js";
import SaveContact from "./SaveContact.jsx";
import SkillIcon from "./SkillIcon.jsx";
import LocalTime from "./LocalTime.jsx";

export default function Contact() {
  const [copied, setCopied] = useState("");
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy(label, text) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(""), 1800);
    } catch {
      window.prompt("Copy this:", text);
    }
  }

  const email = CONTACTS.find((c) => c.label === "Email");

  return (
    <section className="band" id="contact">
      <div className="wrap">
        <header className="head" data-reveal>
          <h2>Contact</h2>
          <p>The fastest way to reach me is email</p>
        </header>
        <div className="glass panel" data-reveal>
          <div className="pitch">
            <h3>Let's work together</h3>
            <p className="muted">Open to cybersecurity and IT opportunities.</p>
            <div className="actions">
              <a className="btn primary" href={email.href}>Email me</a>
              <SaveContact />
            </div>
          </div>
          <ul className="contact-list">
            {CONTACTS.map((c) => (
              <li key={c.label}>
                <span className="tile"><SkillIcon name={c.label} /></span>
                <div>
                  <span className="k">{c.label}</span>
                  {c.href
                    ? <a className="v" href={c.href} {...(c.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>{c.value}</a>
                    : <span className="v">{c.value}</span>}
                  {c.label === "Location" && <LocalTime />}
                </div>
                {c.copy && (
                  <button className="copy" type="button" onClick={() => copy(c.label, c.copy)}>
                    {copied === c.label ? "Copied" : "Copy"}<span className="sr"> {c.label}</span>
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
        <p className="sr" role="status">{copied && `${copied} copied`}</p>
      </div>
    </section>
  );
}
