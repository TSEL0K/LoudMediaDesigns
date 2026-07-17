"use client";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Campaign Dashboard Refresh",
    category: "UI Direction",
    text: "A full landing-page redesign with lighter dark surfaces, simplified nav, and stronger CTA focus.",
  },
  {
    title: "Creator Launch System",
    category: "Brand Rollout",
    text: "Reusable templates and launch assets designed to keep every channel aligned from day one.",
  },
  {
    title: "Studio Growth Site",
    category: "Web Experience",
    text: "A conversion-led website structure with cleaner storytelling and more trustworthy visual rhythm.",
  },
  {
    title: "Hospitality Content Kit",
    category: "Content Design",
    text: "High-end visuals and campaign layouts tailored for premium service businesses and local brands.",
  },
];

export default function Portfolio() {
  return (
    <section className="section" id="portfolio">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Selected work</p>
          <h2>Layouts and systems that feel more intentional from the first screen onward.</h2>
        </div>
        <a className="text-link" href="#contact">
          Start your project
        </a>
      </div>

      <motion.div className="project-grid" initial="hidden" whileInView="visible" viewport={{ once: true }}>
        {projects.map((project) => (
          <motion.article className="project-card" key={project.title} whileHover={{ y: -5 }}>
            <div>
              <div className="meta">
                <span>{project.category}</span>
                <span className="tag">Case Study</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.text}</p>
            </div>
            <div className="results">
              <strong>Outcome:</strong> clearer hierarchy, brighter feel, smoother user flow.
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
