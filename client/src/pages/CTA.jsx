import React, { useEffect, useRef } from 'react';
import './style/CTA.css';
import img from "../assets/fbg1.jpg"

const CTA = () => {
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
      el.classList.add('hidden');
      observer.observe(el);
    });

    return () => {
      els?.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="cta-page" ref={sectionRef}>

      {/* ===== CTA SECTION ===== */}
      <section className="cta-section">

        {/* Notch cutout top center */}
        <div className="notch" />

        <div className="cta-inner">

          {/* Left */}
          <div className="cta-left">
            <p className="cta-eyebrow animate fade-up">
              <span className="cta-num">(06)</span> Ready to Find Your Next Home?
            </p>
            <div className="cta-img-wrap animate fade-left delay-1">
              <img src={img} alt="Modern home exterior" />
            </div>
          </div>

          {/* Right */}
          <div className="cta-right">
            <h2 className="cta-heading animate fade-up delay-1">
              Whether you're buying, browsing, or just getting started — Total Property Solutions makes it easy to take the next step with confidence.
            </h2>
            <a className="cta-tour-btn animate fade-up delay-2" href="#">
              <span className="cta-arrow">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="13 6 19 12 13 18" />
                </svg>
              </span>
              Book A Tour
            </a>
          </div>

        </div>
      </section>

      

    </div>
  );
};

export default CTA;