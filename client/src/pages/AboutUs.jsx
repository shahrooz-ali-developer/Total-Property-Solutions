import React, { useEffect, useRef } from 'react';
import './style/About.css';
import comm1 from "../assets/community1.jpg"
import comm2 from "../assets/community2.jpg"

const stats = [
  { number: '12,000+', label: 'Active properties listed across Pakistan' },
  { number: '1,200+', label: 'Verified real estate agents nationwide' },
  { number: '3,500+', label: 'Tours booked each month' },
  { number: '98%', label: 'Of users rate their experience 4 stars or higher' },
  { number: '3x', label: 'Faster average time to schedule a property tour' },
];

const AboutUs = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Element is in viewport - show it
            entry.target.classList.remove('hidden');
            entry.target.classList.add('visible');
          } else {
            // Element is outside viewport - hide it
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
      el.classList.add('hidden'); // Start with hidden state
      observer.observe(el);
    });

    return () => {
      els?.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <section className="about-wrap" ref={sectionRef}>

      {/* Headline */}
      <h1 className="about-headline animate fade-up">
        We're reimagining the real estate journey—combining verified listings,
        intuitive design, and trusted agents to help people find the right home,
        faster and with confidence.
      </h1>

      {/* CTA */}
      <a className="cta-btn animate fade-up delay-1" href="#">
        Schedule A Meeting
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 8 16 12 12 16" />
          <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
      </a>

      {/* Section Label */}
      <p className="section-label animate fade-up delay-2">Why We're Different</p>

      {/* Grid */}
      <div className="main-grid">

        {/* Left Image */}
        <div className="community-img animate fade-left delay-1">
          <img src={comm1} alt="Our Community" />
        </div>

        {/* Stats */}
        <div className="stats-col">
          {stats.map((stat, i) => (
            <div
              className={`stat-row animate fade-up delay-${i + 1} ${i === stats.length - 1 ? 'no-border' : ''}`}
              key={i}
            >
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Right Image */}
        <div className="team-img animate fade-right delay-1">
          <img src={comm2} alt="Our Team" />
        </div>

      </div>
    </section>
  );
};

export default AboutUs;