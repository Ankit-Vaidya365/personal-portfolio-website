import { useState } from "react";
import { CONTACTS } from "../data/content.js";

export default function Contact() {
  const [copied, setCopied] = useState("");

  async function copy(label, text) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(""), 1400);
    } catch {
      window.prompt("Copy this:", text);
    }
  }

  return (
    <section className="block" id="contact">
      <div className="wrap">
        <h2>Contact</h2>
        <p className="contact-lede">Open to cybersecurity and IT opportunities. The fastest way to reach me is email.</p>
        <ul className="contact-list">
          {CONTACTS.map((c) => (
            <li key={c.label}>
              <span className="k">{c.label}</span>
              {c.href
                ? <a className="v" href={c.href} target="_blank" rel="noopener noreferrer">{c.value}</a>
                : <span className="v">{c.value}</span>}
              {c.copy && (
                <button className="copy" type="button" onClick={() => copy(c.label, c.copy)}>
                  {copied === c.label ? "Copied" : "Copy"}
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
