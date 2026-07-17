"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Can we keep the dark theme without making the page feel flat?",
    a: "Yes. The refresh uses layered charcoal surfaces, brighter text contrast, and soft purple glow instead of pure black everywhere.",
  },
  {
    q: "Will this layout still work on smaller screens?",
    a: "Yes. The hero, dashboard, and stat blocks stack into a cleaner mobile flow while preserving the visual hierarchy.",
  },
  {
    q: "Can this structure support future sections or campaigns?",
    a: "Yes. The updated cards and spacing system are modular, so new sections can match the same visual language easily.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section" id="faq">
      <div className="section-heading">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2>Common questions about the redesign direction.</h2>
        </div>
      </div>

      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div key={faq.q} className="about-card faq-card">
            <button type="button" onClick={() => setOpen(open === index ? null : index)}>
              <strong>{faq.q}</strong>
              <span>{open === index ? "−" : "+"}</span>
            </button>
            {open === index && <div className="faq-answer">{faq.a}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}
