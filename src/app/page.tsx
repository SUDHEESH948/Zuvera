"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LocationConnectivitySection } from "@/components/LocationConnectivitySection";

const photos = {
  hero: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=85",
  suite: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85",
  pool: "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1600&q=85",
  nature: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1600&q=85",
  reception: "https://images.unsplash.com/photo-1625244724120-1fd1d34d00f6?auto=format&fit=crop&w=1400&q=85",
  villa: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
};

const NAV_ITEMS = [
  { label: "Stay", id: "stay" },
  { label: "Facilities", id: "facilities" },
  { label: "Booking", id: "booking" },
  { label: "Experiences", id: "experiences" },
  { label: "Gallery", id: "gallery" },
  { label: "Contact", id: "contact" },
];

export default function Home() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [slide, setSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Stay");
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
      const offset = window.scrollY + 180;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= offset) {
          setActiveTab(NAV_ITEMS[i].label);
          break;
        }
      }
    };
    const onPointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    const timer = window.setInterval(() => setSlide((s) => (s + 1) % 4), 7000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.clearInterval(timer);
    };
  }, []);
  const slides = [photos.hero, photos.nature, photos.pool, photos.villa];
  return (
    <main>
      <nav ref={navRef} className={`nav ${scrolled ? "nav-solid" : ""}`}>
        <a className="brand" href="#home" aria-label="Zuwera Suites home">
          <Image
            src="/images/zuwera-logo.png"
            alt="Zuwera Suites"
            width={513}
            height={141}
            priority
            className="brand-logo"
          />
        </a>
        <span className="nav-divider" aria-hidden="true" />
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={`#${item.id}`}
              className={activeTab === item.label ? "is-active" : ""}
              onClick={() => {
                setActiveTab(item.label);
                setMenuOpen(false);
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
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
        <div className="hero-caption">ZUWERA SUITES <span>·</span> NH KOLAPPURAM, KERALA</div>
      </section>

      <section className="intro section-pad" id="stay">
        <div className="intro-side"><span className="vertical-label">THE ART OF ARRIVING</span><div className="intro-number">01 <i /> 05</div></div>
        <div className="intro-main">
          <p className="eyebrow">ABOUT ZUWERA SUITE ROOMS</p>
          <h2>Welcome to<br /><i>Zuwera Suite Rooms.</i></h2>
          <div className="about-copy">
            <p>Welcome to Zuwera Suite your perfect destination for a comfortable, peaceful, and relaxing stay.</p>
            <p>Conveniently located at NH Kolappuram, Calicut Airport Road, Zuwera Suite Rooms offers a welcoming atmosphere, comfortable accommodation, and quality service to make every guest feel at home.</p>
            <p>Our priority is your comfort and satisfaction. Whether you are travelling for business, family visits, holidays, or a short getaway, we strive to provide a pleasant and hassle-free stay with friendly hospitality and excellent service.</p>
          </div>
          <div className="about-why">
            <h3>Why Choose Zuwera Suite Rooms?</h3>
            <ul className="about-list">
              <li>Comfortable and well-maintained rooms.</li>
              <li>Clean and peaceful surroundings.</li>
              <li>Friendly and attentive service.</li>
              <li>Convenient location on Calicut Airport Road.</li>
              <li>A relaxing atmosphere for families and travellers.</li>
              <li>Quality hospitality at an affordable price.</li>
            </ul>
            <p className="about-tagline">Zuwera Suite Rooms – Your Comfort Our Priority.</p>
          </div>
          <div className="intro-bottom"><a className="text-link" href="#rooms">Explore our suites <span>↗</span></a></div>
        </div>
        <img className="intro-image" src={photos.villa} alt="Zuwera villa architecture surrounded by nature" />
      </section>

      <section className="rooms section-pad" id="rooms">
        <div className="section-heading"><div><p className="eyebrow">The art of staying</p><h2>Spaces designed for<br /><i>extraordinary comfort.</i></h2></div><a href="#booking" className="text-link">View all residences <span>↗</span></a></div>
        <div className="room-feature"><div className="room-image"><img src={photos.suite} alt="Zuwera Premier Suite 402"/><span className="image-tag">SUITE 402 — ZUWERA PREMIER</span></div><div className="room-copy"><p className="eyebrow">Zuwera signatures</p><h3>Zuwera<br /><i>Premier</i></h3><p className="room-desc">Settle into warm timber, soft linens and considered details. A quietly luxurious room with a private balcony and everything you need to feel at home.</p><div className="room-specs"><span>PREMIER <small>ROOM</small></span><span>2 <small>GUESTS</small></span><span>KING <small>BED</small></span></div><div className="room-rate">From <b>₹8,500</b> <small>/ night</small></div><a href="#booking" className="button outline-button">Explore this suite <span>↗</span></a></div></div>
      </section>

      <section className="facilities" id="facilities"><div className="facility-photo" style={{backgroundImage:`url(${photos.pool})`}}/><div className="facility-overlay"/><div className="facility-content"><p className="eyebrow light">Exceptional in every detail</p><h2>Time, beautifully<br /><i>well spent.</i></h2><p>From a refreshing swim to quiet moments in your suite, enjoy thoughtful comforts throughout your stay.</p><a className="text-link light-link" href="#gallery">Explore our facilities <span>↗</span></a></div><div className="facility-stamp">A PLACE TO<br />RETURN TO YOURSELF <span>✳</span></div></section>

      <LocationConnectivitySection />

      <section className="experiences section-pad" id="experiences"><div className="section-heading"><div><p className="eyebrow">A stay made for you</p><h2>Everything for<br /><i>a memorable stay.</i></h2></div><p className="section-note">Choose a comfortable suite, enjoy the hotel facilities and feel at home from the moment you arrive.</p></div><div className="experience-grid"><a className="experience-card exp-large" href="#rooms"><img src={photos.suite} alt="Comfortable guest suite at Zuwera"/><span className="exp-no">01 — STAY</span><span className="exp-title">Room to rest.<br /><i>Space to unwind.</i> <b>↗</b></span></a><a className="experience-card" href="#facilities"><img src={photos.pool} alt="Hotel swimming pool and relaxing facilities"/><span className="exp-no">02 — UNWIND</span><span className="exp-title">A quieter pace.<br /><i>Poolside comfort.</i> <b>↗</b></span></a><a className="experience-card" href="#booking"><img src={photos.reception} alt="Welcoming hotel reception and lobby"/><span className="exp-no">03 — ARRIVE</span><span className="exp-title">A warm welcome<br /><i>from the start.</i> <b>↗</b></span></a></div></section>

      <section className="booking-highlight section-pad" id="booking"><div className="booking-highlight-image"><img src={photos.villa} alt="Zuwera accommodation and property"/><span>RESERVE YOUR ZUWERA STAY</span></div><div className="booking-highlight-copy"><p className="eyebrow">Your stay starts here</p><h2>Find your place<br /><i>at Zuwera.</i></h2><p>Choose your dates and guest details to explore available suites and plan your stay.</p><div className="booking-highlight-actions"><a className="button outline-button" href="#booking">Check availability <span>↗</span></a><a className="text-link" href="#rooms">Explore the suites <span>↗</span></a></div><div className="booking-note">Thoughtful comfort, from check-in to departure.<small>RESERVATIONS · ZUWERA SUITES</small></div></div></section>

      <section className="quote-section"><p className="eyebrow light">A note from our guests</p><div className="stars">★★★★★</div><blockquote>“The kind of place that reminds you<br />how beautiful it is to <i>slow down.</i>”</blockquote><p className="quote-by">ANANYA & RAHUL <span>·</span> MUMBAI, INDIA</p><div className="quote-count">01 <i /> 03</div></section>

      <section className="gallery section-pad" id="gallery"><div className="section-heading"><div><p className="eyebrow">A glimpse into Zuwera</p><h2>Some things are<br /><i>best remembered.</i></h2></div><a className="text-link" href="#contact">Follow our journey <span>↗</span></a></div><div className="gallery-grid"><img src={photos.villa} alt="Zuwera architecture"/><img src={photos.pool} alt="Infinity pool at dusk"/><img src={photos.suite} alt="Zuwera suite interior"/><img src={photos.nature} alt="Resort pool and tropical grounds"/></div></section>

      <section className="final-cta" style={{backgroundImage:`url(${photos.hero})`}}><div className="final-overlay"/><div><p className="eyebrow light">We’ll be expecting you</p><h2>Your extraordinary<br /><i>escape awaits.</i></h2><p>Hospitality designed around you.</p><a href="#booking" className="button gold">Reserve your stay <span>↗</span></a></div></section>

      <footer id="contact"><div className="footer-top"><a className="brand footer-brand" href="#home" aria-label="Zuwera Suites home"><Image src="/images/zuwera-nav-logo.png" alt="Zuwera Suites" width={692} height={665} className="brand-logo brand-logo--footer" /></a><p>Quietly extraordinary.<br />Always entirely yours.</p><div className="footer-contact"><span>FIND YOUR WAY</span><p>NH Kolappuram<br />Calicut Airport Road, Kerala, India</p><a href="mailto:reservations@zuwerasuites.com">reservations@zuwerasuites.com</a><a href="tel:+912944550000">+91 294 455 0000</a></div><div className="footer-links"><span>EXPLORE</span><a href="#rooms">The residences</a><a href="#facilities">The facilities</a><a href="#booking">Book your stay</a><a href="#gallery">Gallery</a></div><div className="newsletter"><span>PLAN YOUR STAY</span><p>Check dates and explore available suites.</p><a className="text-link light-link" href="#booking">Check availability <span>↗</span></a></div></div><div className="footer-bottom"><span>© 2026 ZUWERA SUITES</span><span>PRIVACY　　TERMS　　INSTAGRAM</span><span>MADE WITH INTENTION</span></div></footer>
      <a className="mobile-book" href="#booking">Reserve your stay <span>↗</span></a>
    </main>
  );
}
