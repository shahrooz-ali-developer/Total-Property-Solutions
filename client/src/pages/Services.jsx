import { useEffect, useRef, useState } from "react";
import "./style/Services.css";

import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img5.jpg";
import img6 from "../assets/img6.jpg";

const services = [
  {
    id: 1,
    image: img1,
    number: "01",
    title: "Property Buying Assistance",
    tag: "Most Popular",
    description:
      "Expert guidance through every step of your property purchase. We analyze market trends, negotiate the best deals, and ensure you invest in the right property at the right price.",
  },
  {
    id: 2,
    image: img2,
    number: "02",
    title: "Construction Services",
    tag: "End-to-End",
    description:
      "From architectural planning to final handover, our construction team delivers precision-built spaces that marry form with lasting function and craftsmanship.",
  },
  {
    id: 3,
    image: img3,
    number: "03",
    title: "Legal Documentation",
    tag: "Fully Verified",
    description:
      "Seamless handling of all property-related legal paperwork. Our experts ensure every document is accurate, compliant, and securely processed.",
  },
  {
    id: 4,
    image: img4,
    number: "04",
    title: "Investment Consultancy",
    tag: "High ROI",
    description:
      "Maximize your ROI with data-driven investment strategies. We identify high-yield properties and guide your portfolio toward sustainable growth.",
  },
  {
    id: 5,
    image: img5,
    number: "05",
    title: "Rental Management",
    tag: "Turnkey",
    description:
      "Hassle-free rental solutions — from tenant screening and lease management to maintenance coordination and monthly rent collection.",
  },
  {
    id: 6,
    image: img6,
    number: "06",
    title: "Site Visits Support",
    tag: "Hands-On",
    description:
      "Curated property tours with expert on-ground support. We schedule, coordinate, and accompany you to every site so you can decide with full confidence.",
  },
];

function ServiceCard({ service, index }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [mouseLocal, setMouseLocal] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.12 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    setTilt({
      x: ((y - cy) / cy) * -10,
      y: ((x - cx) / cx) * 10,
    });
    setMouseLocal({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
    setMouseLocal({ x: 50, y: 50 });
  };

  return (
    <div
      ref={cardRef}
      className={`srv-card ${isVisible ? "srv-card--visible" : ""} ${isHovered ? "srv-card--hovered" : ""}`}
      style={{
        transitionDelay: `${index * 0.09}s`,
        transform: isHovered
          ? `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(-18px) scale(1.02)`
          : "perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Mouse-tracking shimmer overlay */}
      <div
        className="srv-card__shimmer"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(300px circle at ${mouseLocal.x}% ${mouseLocal.y}%, rgba(200,169,110,0.09) 0%, transparent 70%)`,
        }}
      />

      {/* Corner bracket accents */}
      <div className="srv-card__corner srv-card__corner--tl" />
      <div className="srv-card__corner srv-card__corner--br" />

      {/* ── Image banner top half ── */}
      <div className="srv-card__img-wrap">
        <img
          src={service.image}
          alt={service.title}
          className="srv-card__img"
        />
        {/* gradient scrim so text reads over image */}
        <div className="srv-card__img-scrim" />

        {/* floating number top-left over image */}
        <div className="srv-card__number">{service.number}</div>

        {/* floating tag top-right over image */}
        <div className="srv-card__tag">{service.tag}</div>
      </div>

      {/* ── Text body bottom half ── */}
      <div className="srv-card__body">
        <h3 className="srv-card__title">{service.title}</h3>
        <div className="srv-card__divider" />
        <p className="srv-card__desc">{service.description}</p>

        {/* CTA row */}
        <div className="srv-card__cta">
          <span className="srv-card__cta-text">Explore Service</span>
          <div className="srv-card__cta-arrow">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </div>
        </div>
      </div>

      {/* Gold glow line bottom edge on hover */}
      <div className="srv-card__glow-line" />

      {/* Lifted drop shadow */}
      <div
        className="srv-card__shadow"
        style={{
          opacity: isHovered ? 1 : 0,
          transform: isHovered
            ? "translateY(24px) scaleX(0.82)"
            : "translateY(10px) scaleX(0.65)",
        }}
      />
    </div>
  );
}

export default function Services() {
  const sectionRef = useRef(null);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setHeaderVisible(true); },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="srv" ref={sectionRef}>
      {/* Background layers */}
      <div className="srv-bg-texture" />
      <div className="srv-bg-grid" />
      <div className="srv-orb srv-orb--1" />
      <div className="srv-orb srv-orb--2" />
      <div className="srv-orb srv-orb--3" />

      {/* ── Section header ── */}
      <div className={`srv-header ${headerVisible ? "srv-header--visible" : ""}`}>
        <div className="srv-header__eyebrow">
          <span className="srv-header__eyebrow-line" />
          What We Offer
          <span className="srv-header__eyebrow-line srv-header__eyebrow-line--right" />
        </div>
        <h2 className="srv-header__title">
          Our <em>Premium</em>
          <br />Services
        </h2>
        <p className="srv-header__subtitle">
          Comprehensive real estate solutions crafted for discerning clients
          who demand excellence in every transaction.
        </p>
      </div>

      {/* ── Cards grid ── */}
      <div className="srv-grid">
        {services.map((service, i) => (
          <ServiceCard key={service.id} service={service} index={i} />
        ))}
      </div>

      {/* ── Bottom CTA strip ── */}
      <div className={`srv-cta-strip ${headerVisible ? "srv-cta-strip--visible" : ""}`}>
        <div className="srv-cta-strip__line" />
        <p>Not sure which service fits your needs?</p>
        <a href="mailto:info@tpspk.com" className="srv-cta-btn">
          <span>Book a Free Consultation</span>
          <div className="srv-cta-btn__shine" />
        </a>
        <div className="srv-cta-strip__line srv-cta-strip__line--right" />
      </div>
    </section>
  );
}
