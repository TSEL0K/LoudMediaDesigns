"use client";
import { useEffect, useState } from "react";

export default function NavBar(){
  const [scrolled, setScrolled] = useState(false);
  useEffect(()=>{
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return ()=> window.removeEventListener('scroll', onScroll);
  },[]);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} style={{height:90}}>
      <div className="container" style={{display:'flex',alignItems:'center',height:'100%',gap:24}}>
        <div style={{flex:'0 0 auto'}} className="nav-left">
          <a href="#top" className="brand"><img src="/loud-media-logo.png" alt="Loud Media & Designs"/></a>
        </div>

        <div style={{flex:'1 1 auto',display:'flex',justifyContent:'center'}}>
          <ul className="nav-links" style={{display:'flex',gap:85,alignItems:'center'}}>
            <li><a href="#why">Σχετικά με εμάς</a></li>
            <li><a href="#services">Υπηρεσίες</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#contact">Επικοινωνία</a></li>
          </ul>
        </div>

        <div style={{flex:'0 0 auto',display:'flex',gap:12,alignItems:'center'}} className="nav-right">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="icon"><i className="fa-brands fa-instagram" aria-hidden="true"></i></a>
          <a href="tel:+30" aria-label="Phone" className="icon"><i className="fa-solid fa-phone" aria-hidden="true"></i></a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="icon"><i className="fa-brands fa-facebook" aria-hidden="true"></i></a>
          <a className="button primary nav-cta" href="#contact">Ξεκινήστε ένα έργο</a>
        </div>
      </div>
    </nav>
  );
}
