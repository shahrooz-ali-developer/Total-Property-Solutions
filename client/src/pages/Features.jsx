import React, { useEffect, useRef } from 'react';
import leftbg from "../assets/fbg2.jpg"
import './style/Features.css';

const Features = () => {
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

  const features = [
    '100% Verified Listings',
    'Transparent Pricing',
    'No Hidden Fees',
    'Instant Booking',
    'Local Agents',
    'Mobile-First',
    'User-Friendly Experience'
  ];

  return (
    <section className="features" ref={sectionRef}>
      <div className="features-container">
        
        {/* Left Image */}
        <div className="features-image-wrapper animate fade-left delay-1">
          <div className="features-image">
            <img 
              src={leftbg}
              alt="Modern House" 
            />
          </div>
        </div>

        {/* Right Content */}
        <div className="features-content">
          
          {/* Headline */}
          <h2 className="features-headline animate fade-up delay-1">
            Turning property search into <br />a personal experience
          </h2>

          {/* Description */}
          <div className="features-description animate fade-up delay-2">
            <p>
              We help homebuyers discover, explore, and secure the right property—without 
              the friction. From high-quality listings and intelligent search filters to 
              in-app booking and agent matching, we simplify every step of the journey. 
              Whether you're booking a virtual tour or connecting with a verified local agent, 
              Total Property Solutions is your guide to smarter decisions.
            </p>

            <p>
              We started Total Property Solutions to fix what traditional platforms miss: 
              verified listings, helpful guidance, and design that puts people first.
            </p>
          </div>

          {/* Features Grid */}
          <div className="features-grid">
            <h3 className="features-grid-label animate fade-up delay-3">
              WHY WE'RE DIFFERENT
            </h3>

            <div className="features-items">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className={`feature-item animate fade-up delay-${(index % 5) + 2}`}
                >
                  <span className="feature-dot">•</span>
                  <span className="feature-text">{feature}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Features;