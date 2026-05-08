import { useEffect, useRef, useState } from "react";
import bgImage from "../assets/emaar.jpg";
import "./style/Services.css";

const services = [
  {
    number: "01",
    title: "Property Sales",
    text: "We match discerning buyers with extraordinary properties. From coastal villas to city penthouses, every transaction handled with precision.",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
        <path d="M9 21V12h6v9" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Luxury Rentals",
    text: "Curated short and long-term rentals in the most sought-after locations. Fully managed, seamlessly delivered.",
    icon: (
      <svg viewBox="0 0 24 24">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
        <line x1="12" y1="12" x2="12" y2="16" />
        <line x1="10" y1="14" x2="14" y2="14" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Investment Advisory",
    text: "Strategic guidance on high-yield real estate portfolios. We analyse markets, evaluate assets, and identify opportunities before they emerge.",
    icon: (
      <svg viewBox="0 0 24 24">
        <line x1="12" y1="20" x2="12" y2="10" />
        <line x1="18" y1="20" x2="18" y2="4" />
        <line x1="6" y1="20" x2="6" y2="16" />
        <path d="M2 20h20" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Property Management",
    text: "Full-spectrum management for owners who demand excellence. Maintenance, tenancy, financials — all handled on your behalf.",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
      </svg>
    ),
  },
  {
    number: "05",
    title: "Valuation & Appraisal",
    text: "Accurate, independent valuations grounded in real market data. Whether buying, selling, or refinancing — know your asset's true worth.",
    icon: (
      <svg viewBox="0 0 24 24">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
        <line x1="11" y1="8" x2="11" y2="14" />
        <line x1="8" y1="11" x2="14" y2="11" />
      </svg>
    ),
  },
  {
    number: "06",
    title: "Relocation Services",
    text: "A white-glove experience for clients moving across cities or continents. We handle every detail so you arrive to a home, not a process.",
    icon: (
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
      </svg>
    ),
  },
];

export default function Services() {
  const sectionRef = useRef(null);
  const [headerVisible, setHeaderVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true);
          services.forEach((_, i) => {
            setTimeout(() => {
              setVisibleCards((prev) => [...prev, i]);
            }, i * 80);
          });
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="sv-section" ref={sectionRef}>
      <div className="sv-bg" style={{ backgroundImage: `url(${bgImage})` }} />
      <div className="sv-bg-overlay" />

      <div className={`sv-header ${headerVisible ? "sv-visible" : ""}`}>
        <p className="sv-eyebrow">What we offer</p>
        <h2 className="sv-title">
          Services crafted for exceptional living
        </h2>
        <p className="sv-desc">
          Every service we offer is built around one goal — to make your real estate journey effortless, intelligent, and unforgettable.
        </p>
      </div>

      <div className="sv-grid">
        {services.map((service, i) => (
          <div
            key={i}
            className={`sv-card ${visibleCards.includes(i) ? "sv-visible" : ""}`}
          >
            <span className="sv-card-number">{service.number}</span>
            <div className="sv-icon-wrap">{service.icon}</div>
            <h3 className="sv-card-title">{service.title}</h3>
            <p className="sv-card-text">{service.text}</p>
            <a href="#" className="sv-card-link">
              Learn more
              <svg viewBox="0 0 24 24">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        ))}
      </div>

      <div className="sv-divider" />
    </section>
  );
}