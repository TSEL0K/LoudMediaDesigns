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
              <p className="eyebrow">Επικοινωνήστε</p>
              <h2>Είστε έτοιμοι να ξεκινήσουμε;</h2>
              <p>Πείτε μας λίγα λόγια για το έργο και θα σας απαντήσουμε με ένα προσαρμοσμένο σχέδιο δράσης.</p>
              <div className="socials">
                <a href="Μailto:social@loudmediadesigns.com">social@loudmediadesigns.com</a>
                <a href="https://www.instagram.com/loudmediadesigns/" target="_blank" rel="noreferrer">Instagram</a>
              </div>
            </div>

            <div className="form-card">
              <form action="#" method="post">
                <label>
                  Όνομα
                  <input name="name" required placeholder="Το όνομά σας" />
                </label>
                <label>
                  Επιχείρηση
                  <input name="company" required placeholder="Όνομα επιχείρησης" />
                </label>
                <label>
                  Email
                  <input name="email" required type="email" placeholder="you@business.com" />
                </label>
                <label>
                  Μήνυμα
                  <textarea name="message" required rows={4} placeholder="Πείτε μας για το έργο" />
                </label>
                <button className="button primary" type="submit">Αποστολή μηνύματος</button>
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