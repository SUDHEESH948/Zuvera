"use client";

import { useEffect, useState } from "react";

const photos = {
  hero: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=85",
  suite: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85",
  pool: "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1600&q=85",
  dining: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=85",
  spa: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1400&q=85",
  nature: "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?auto=format&fit=crop&w=1600&q=85",
  villa: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
};

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [available, setAvailable] = useState(false);
  const [slide, setSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    const timer = window.setInterval(() => setSlide((s) => (s + 1) % 4), 7000);
    return () => { window.removeEventListener("scroll", onScroll); window.clearInterval(timer); };
  }, []);
  const slides = [photos.hero, photos.nature, photos.pool, photos.villa];
  return (
    <main>
      <nav className={`nav ${scrolled ? "nav-solid" : ""}`}>
        <a className="brand" href="#home" aria-label="Aurelia home"><span className="brand-mark">A</span><span>AURELIA<small>PRIVATE RESERVE</small></span></a>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {["Stay", "Facilities", "Dining", "Experiences", "Gallery", "Contact"].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
        </div>
        <a className="nav-book" href="#booking">Reserve your stay <span>↗</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "×" : "☰"}</button>
      </nav>

      <section className="hero" id="home">
        {slides.map((src, i) => <div key={src} className={`hero-image ${i === slide ? "active" : ""}`} style={{ backgroundImage: `url(${src})` }} />)}
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow light">A sanctuary in the heart of nature</p>
          <h1>Beyond a stay.<br /><i>An extraordinary</i><br />experience.</h1>
          <p className="hero-copy">Discover a world of refined luxury, exceptional comfort<br className="desktop" /> and unforgettable moments.</p>
          <div className="hero-actions"><a href="#booking" className="button gold">Reserve your stay <span>↗</span></a><a href="#stay" className="text-link light-link">Explore the hotel <span>↓</span></a></div>
        </div>
        <div className="hero-index"><span>0{slide + 1}</span><i />04</div>
        <div className="hero-caption">AURELIA PRIVATE RESERVE <span>·</span> UDAIPUR, INDIA</div>
      </section>

      <section className="booking-wrap" id="booking">
        <form className="booking" onSubmit={(e) => { e.preventDefault(); setAvailable(true); }}>
          <label><span>CHECK IN</span><input aria-label="Check-in date" type="date" required defaultValue="2026-12-20" /></label>
          <label><span>CHECK OUT</span><input aria-label="Check-out date" type="date" required defaultValue="2026-12-23" /></label>
          <label><span>GUESTS</span><select aria-label="Guests" defaultValue="2"><option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4 guests</option></select></label>
          <label><span>ROOMS</span><select aria-label="Rooms" defaultValue="1"><option>1 room</option><option>2 rooms</option><option>3 rooms</option></select></label>
          <button className="button dark-button" type="submit">Check availability <span>↗</span></button>
        </form>
        {available && <div className="availability" role="status">Your dates are ready to explore. <a href="#stay">Discover our stays ↓</a><button aria-label="Dismiss" onClick={() => setAvailable(false)}>×</button></div>}
      </section>

      <section className="intro section-pad" id="stay">
        <div className="intro-side"><span className="vertical-label">THE ART OF ARRIVING</span><div className="intro-number">01 <i /> 05</div></div>
        <div className="intro-main"><p className="eyebrow">A world apart, yet entirely yours</p><h2>Some places stay<br />with you <i>forever.</i></h2><div className="intro-bottom"><p>Set between ancient hills and the still waters of the Aravalli, Aurelia is a private world shaped by thoughtful detail, quiet beauty and the warmth of being truly known.</p><a className="text-link" href="#experiences">Discover our story <span>↗</span></a></div></div>
        <img className="intro-image" src={photos.nature} alt="Still waters and forested hills at Aurelia" />
      </section>

      <section className="rooms section-pad">
        <div className="section-heading"><div><p className="eyebrow">The art of staying</p><h2>Spaces designed for<br /><i>extraordinary comfort.</i></h2></div><a href="#booking" className="text-link">View all residences <span>↗</span></a></div>
        <div className="room-feature"><div className="room-image"><img src={photos.suite} alt="Quiet, elegant Aurelia suite"/><span className="image-tag">01 / 05 — THE RESIDENCES</span></div><div className="room-copy"><p className="eyebrow">Aurelia signatures</p><h3>The<br /><i>Lake Suite</i></h3><p className="room-desc">A private terrace, a horizon of water and mornings that ask nothing of you. An intimate retreat where every detail feels considered.</p><div className="room-specs"><span>84 <small>SQ. METRES</small></span><span>2 <small>GUESTS</small></span><span>KING <small>BED</small></span></div><div className="room-rate">From <b>₹38,500</b> <small>/ night</small></div><a href="#booking" className="button outline-button">Explore this suite <span>↗</span></a></div></div>
      </section>

      <section className="facilities" id="facilities"><div className="facility-photo" style={{backgroundImage:`url(${photos.pool})`}}/><div className="facility-overlay"/><div className="facility-content"><p className="eyebrow light">Exceptional in every detail</p><h2>Time, beautifully<br /><i>well spent.</i></h2><p>From the first light over the infinity pool to an unhurried evening at the table, discover rituals that make a stay your own.</p><a className="text-link light-link" href="#gallery">Explore our facilities <span>↗</span></a></div><div className="facility-stamp">A PLACE TO<br />RETURN TO YOURSELF <span>✳</span></div></section>

      <section className="experiences section-pad" id="experiences"><div className="section-heading"><div><p className="eyebrow">Made for the moments between</p><h2>Find your <i>own pace.</i></h2></div><p className="section-note">Whether you come to celebrate, reconnect or simply exhale, we make space for the moments that matter.</p></div><div className="experience-grid"><a className="experience-card exp-large" href="#booking"><img src={photos.spa} alt="Restorative spa and wellness experience"/><span className="exp-no">01 — RESTORE</span><span className="exp-title">A softer kind<br /><i>of stillness.</i> <b>↗</b></span></a><a className="experience-card" href="#dining"><img src={photos.dining} alt="Candlelit fine dining at Aurelia"/><span className="exp-no">02 — SAVOUR</span><span className="exp-title">Evenings<br /><i>worth lingering.</i> <b>↗</b></span></a><a className="experience-card" href="#booking"><img src={photos.nature} alt="Aurelia grounds and gardens"/><span className="exp-no">03 — WANDER</span><span className="exp-title">A world beyond<br /><i>the ordinary.</i> <b>↗</b></span></a></div></section>

      <section className="dining section-pad" id="dining"><div className="dining-image"><img src={photos.dining} alt="An intimate candlelit dinner"/><span>THE HOUSE OF FLAVOUR · 19:42</span></div><div className="dining-copy"><p className="eyebrow">Gather around the table</p><h2>A celebration of<br /><i>extraordinary flavours.</i></h2><p>Rooted in the season and inspired by the land, each dish is an invitation to slow down and savour. An ever-changing menu, a familiar welcome.</p><div className="dining-actions"><a className="button outline-button" href="#contact">Explore the menu <span>↗</span></a><a className="text-link" href="#contact">Reserve a table <span>↗</span></a></div><div className="chef-note">“The finest ingredient is always time.”<small>CHEF ARJUN MEHRA · EXECUTIVE CHEF</small></div></div></section>

      <section className="quote-section"><p className="eyebrow light">A note from our guests</p><div className="stars">★★★★★</div><blockquote>“The kind of place that reminds you<br />how beautiful it is to <i>slow down.</i>”</blockquote><p className="quote-by">ANANYA & RAHUL <span>·</span> MUMBAI, INDIA</p><div className="quote-count">01 <i /> 03</div></section>

      <section className="gallery section-pad" id="gallery"><div className="section-heading"><div><p className="eyebrow">A glimpse into Aurelia</p><h2>Some things are<br /><i>best remembered.</i></h2></div><a className="text-link" href="#contact">Follow our journey <span>↗</span></a></div><div className="gallery-grid"><img src={photos.villa} alt="Aurelia architecture"/><img src={photos.pool} alt="Infinity pool at dusk"/><img src={photos.suite} alt="Suite interior"/><img src={photos.nature} alt="Natural surroundings"/></div></section>

      <section className="final-cta" style={{backgroundImage:`url(${photos.hero})`}}><div className="final-overlay"/><div><p className="eyebrow light">We’ll be expecting you</p><h2>Your extraordinary<br /><i>escape awaits.</i></h2><p>Hospitality designed around you.</p><a href="#booking" className="button gold">Reserve your stay <span>↗</span></a></div></section>

      <footer id="contact"><div className="footer-top"><a className="brand footer-brand" href="#home"><span className="brand-mark">A</span><span>AURELIA<small>PRIVATE RESERVE</small></span></a><p>Quietly extraordinary.<br />Always entirely yours.</p><div className="footer-contact"><span>FIND YOUR WAY</span><p>Lake Pichola, Udaipur<br />Rajasthan 313001, India</p><a href="mailto:reservations@aureliareserve.com">reservations@aureliareserve.com</a><a href="tel:+912944550000">+91 294 455 0000</a></div><div className="footer-links"><span>EXPLORE</span><a href="#stay">The residences</a><a href="#facilities">The experience</a><a href="#dining">Dining</a><a href="#gallery">Gallery</a></div><div className="newsletter"><span>A LETTER FROM AURELIA</span><p>Occasional notes, considered invitations.</p><form onSubmit={(e)=>e.preventDefault()}><input type="email" placeholder="Your email address" aria-label="Your email address"/><button aria-label="Subscribe">↗</button></form></div></div><div className="footer-bottom"><span>© 2026 AURELIA PRIVATE RESERVE</span><span>PRIVACY　　TERMS　　INSTAGRAM</span><span>MADE WITH INTENTION</span></div></footer>
      <a className="mobile-book" href="#booking">Reserve your stay <span>↗</span></a>
    </main>
  );
}
