"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function Counter({ to, label }: { to: number; label: string }){
  const [value, setValue] = useState(0);
  useEffect(()=>{
    let raf: number;
    const start = performance.now();
    const dur = 1200;
    const loop = (t:number)=>{
      const p = Math.min(1,(t-start)/dur);
      setValue(Math.floor(p*to));
      if(p<1) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return ()=> cancelAnimationFrame(raf);
  },[to]);
  return (
    <motion.div className="about-card" whileHover={{ y: -6 }}>
      <div style={{fontSize:28,fontWeight:800,color:'var(--accent)'}}>{value}{to>100?'+':''}</div>
      <div style={{color:'var(--muted)'}}>{label}</div>
    </motion.div>
  );
}

export default function Trust(){
  return (
    <section className="section" aria-label="Trusted by">
      <div className="section-heading">
        <h2>Εμπιστοσύνη και Μετρήσιμα Αποτελέσματα</h2>
        <p>Αποτελέσματα που δείχνουν την αξία της συνεργασίας μας.</p>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12}}>
        <Counter to={50} label={'Έργα'} />
        <Counter to={100} label={'Προσανατολισμός πελάτη (%)'} />
        <Counter to={24} label={'Μέση απάντηση (ώρες)'} />
      </div>
    </section>
  );
}
