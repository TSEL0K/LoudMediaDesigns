"use client";
import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyChoose from "./components/WhyChoose";
import Portfolio from "./components/Portfolio";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import SiteFooter from "./components/SiteFooter";
import Trust from "./components/Trust";

export default function Home() {
  return (
    <main className="site-shell">
      <div className="noise" />
      <div className="container">
        <NavBar />
        <Hero />
        <Trust />
        <WhyChoose />
        <Services />
        <Portfolio />
        <Process />
        <Testimonials />
        <FAQ />

        <section className="section contact-section" id="contact">
          <div className="contact-grid">
            <div className="contact-card">
              <p className="eyebrow">Contact us</p>
              <h2>Ready to build something sharper?</h2>
              <p>
                Share a few details about your project and we&apos;ll come back with a focused
                direction, clear next steps, and a design approach that fits your goals.
              </p>
              <div className="socials">
                <a href="mailto:social@loudmediadesigns.com">social@loudmediadesigns.com</a>
                <a href="https://www.instagram.com/loudmediadesigns/" target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </div>
            </div>

            <div className="form-card">
              <form action="#" method="post">
                <label>
                  Name
                  <input name="name" required placeholder="Your name" />
                </label>
                <label>
                  Company
                  <input name="company" required placeholder="Company name" />
                </label>
                <label>
                  Email
                  <input name="email" required type="email" placeholder="you@business.com" />
                </label>
                <label>
                  Project brief
                  <textarea name="message" required rows={4} placeholder="Tell us what you want to build" />
                </label>
                <button className="button primary" type="submit">
                  Send message
                </button>
              </form>
            </div>
          </div>
        </section>

        <FinalCTA />
        <SiteFooter />
      </div>
    </main>
  );
}
