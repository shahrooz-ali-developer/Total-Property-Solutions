import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./style/Hero.css";
import bgImage from "../assets/herobg3.jpg";

export default function Hero() {
  const particlesRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const container = particlesRef.current;
    if (!container) return;
    container.innerHTML = "";
    for (let i = 0; i < 20; i++) {
      const p = document.createElement("div");
      p.className = "particle";
      p.style.left              = Math.random() * 100 + "%";
      p.style.animationDuration = 10 + Math.random() * 16 + "s";
      p.style.animationDelay    = Math.random() * 12 + "s";
      const size = 1.5 + Math.random() * 2.5 + "px";
      p.style.width  = size;
      p.style.height = size;
      container.appendChild(p);
    }
  }, []);

  const handleExploreClick = () => {
    // Navigate to services page
    navigate("/services");
    // Scroll to top of services section
    setTimeout(() => window.scrollTo(0, 0), 0);
  };

  const handleGetInTouchClick = () => {
    // Open contact page in new tab
    const newTab = window.open("/contact", "_blank");
    if (newTab) newTab.focus();
  };

  return (
    <div className="hero">

      <img
        className="hero-bg"
        src={bgImage}
        alt="Luxury property"
      />

      <div className="hero-overlay" />
      <div className="hero-overlay-bottom" />

      <div className="particles" ref={particlesRef} />

      <div className="hero-content">

        <h1 className="hero-title">
          Finding Your New<br />
          Home Is <span className="sky">Simple</span>
        </h1>

        <p className="hero-subtitle">
          Total Property Solutions (Pvt) Limited is your go-to destination
          for finding the perfect property. Thousands of verified listings
          across Pakistan — residential, commercial &amp; investment.
        </p>

        <div className="hero-cta-row">
          <button className="btn-primary" onClick={handleExploreClick}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="5 12 19 12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
            Explore Properties
          </button>
          <button className="btn-ghost" onClick={handleGetInTouchClick}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            Get in Touch
          </button>
        </div>

      </div>

    </div>
  );
}
