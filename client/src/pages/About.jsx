import { useEffect, useRef } from "react";
import "./style/Abouth.css";
import heroImage from "../assets/aboutbg6.jpg";

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('hidden');
            entry.target.classList.add('visible');
          } else {
            entry.target.classList.remove('visible');
            entry.target.classList.add('hidden');
          }
        });
      },
      { 
        threshold: 0.1,
        rootMargin: '50px'
      }
    );

    const els = sectionRef.current?.querySelectorAll('.animate');
    els?.forEach((el) => {
      el.classList.add('hidden');
      observer.observe(el);
    });

    return () => {
      els?.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const stats = [
    '12,000+ ACTIVE PROPERTIES',
    '1,200+ VERIFIED AGENTS',
    '3,500+ TOURS MONTHLY'
  ];

  return (
    <section className="about-section" ref={sectionRef}>
      
      {/* Header Section */}
      <div className="about-header animate fade-up delay-1">
        <div className="about-left">
          <h1 className="about-title">
            Real Estate<br />
            <span className="about-subtitle">Simplified.</span>
          </h1>
        </div>
        <div className="about-right">
          <p className="about-description">We're reimagining the real estate journey combining verified listings, intuitive design, and trusted agents to help people find the right home, faster and with confidence.</p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="about-stats animate fade-up delay-2">
        {stats.map((stat, index) => (
          <div key={index} className="stat-item">
            <span className="stat-dot"></span>
            <span className="stat-text">{stat}</span>
          </div>
        ))}
      </div>

      {/* Image Section */}
      <div className="about-image-container animate fade-up delay-3">
        <img src={heroImage} alt="Modern Property" className="about-image" />
        <h2 className="company-name">TPS</h2>
      </div>

    </section>
  );
}