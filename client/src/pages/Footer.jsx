import { useEffect, useRef, useState } from "react";
import "./style/Footer.css";

export default function Footer() {
  const footerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (footerRef.current) observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!footerRef.current) return;
      const rect = footerRef.current.getBoundingClientRect();
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const socialLinks = [
    {
      id: "instagram",
      label: "Instagram",
      handle: "@totalpropertysolutionspk",
      url: "https://www.instagram.com/totalpropertysolutionspk/",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <circle cx="12" cy="12" r="4"/>
          <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
        </svg>
      ),
    },
    {
      id: "facebook",
      label: "Facebook",
      handle: "totalpropertysolutionspk",
      url: "https://www.facebook.com/totalpropertysolutionspk/",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
        </svg>
      ),
    },
    {
      id: "youtube",
      label: "YouTube",
      handle: "TPS Channel",
      url: "https://www.youtube.com/channel/UCqcxth13Y84t48RmcOoAyIg",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22.54 6.42A2.78 2.78 0 0 0 20.6 4.46C18.88 4 12 4 12 4s-6.88 0-8.6.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.4 19.54C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
          <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/>
        </svg>
      ),
    },
  ];

  return (
    <footer className="footer" ref={footerRef}>
      {/* Radial spotlight that follows mouse */}
      <div
        className="footer-spotlight"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(200,169,110,0.07) 0%, transparent 70%)`,
        }}
      />

      {/* Animated grid lines */}
      <div className="footer-grid" />

      {/* Top border beam */}
      <div className="footer-beam" />

      <div className={`footer-inner ${isVisible ? "footer-visible" : ""}`}>

        {/* ── Brand Column ── */}
        <div className="footer-brand">
          <div className="footer-logo-wrap">
            <div className="footer-logo-ring" />
            <div className="footer-logo-text">TPS</div>
          </div>
          <h2 className="footer-brand-name">Total Property<br />Solution</h2>
          <p className="footer-brand-tagline">
            Transforming visions into<br />exceptional spaces since 2003.
          </p>
          <div className="footer-brand-line" />
        </div>

        {/* ── Contact Column ── */}
        <div className="footer-contact">
          <h3 className="footer-col-title">
            <span className="footer-col-num">01</span>
            Get In Touch
          </h3>

          <div className="footer-contact-item">
            <div className="footer-contact-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div className="footer-contact-text">
              <span className="footer-contact-label">Office</span>
              <p>Building #144-C, Office #104, First Floor,<br />Almurtaza Commercial Lane No. 1-A,<br />Phase-8, DHA, Karachi.</p>
            </div>
          </div>

          <div className="footer-contact-item">
            <div className="footer-contact-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.45 2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.37a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16z"/>
              </svg>
            </div>
            <div className="footer-contact-text">
              <span className="footer-contact-label">Phone</span>
              <p>021-35250205</p>
              <p>0300-0347777</p>
            </div>
          </div>

          <div className="footer-contact-item">
            <div className="footer-contact-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div className="footer-contact-text">
              <span className="footer-contact-label">Email & Web</span>
              <a href="mailto:info@tpspk.com" className="footer-link">info@tpspk.com</a>
              <a href="https://www.tpspk.com" target="_blank" rel="noreferrer" className="footer-link">www.tpspk.com</a>
            </div>
          </div>
        </div>

        {/* ── Social Column ── */}
        <div className="footer-social-col">
          <h3 className="footer-col-title">
            <span className="footer-col-num">02</span>
            Follow Us
          </h3>

          <div className="footer-socials">
            {socialLinks.map((social, i) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className={`footer-social-card ${hoveredLink === social.id ? "hovered" : ""}`}
                style={{ animationDelay: `${i * 0.12}s` }}
                onMouseEnter={() => setHoveredLink(social.id)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <div className="footer-social-icon">{social.icon}</div>
                <div className="footer-social-info">
                  <span className="footer-social-label">{social.label}</span>
                  <span className="footer-social-handle">{social.handle}</span>
                </div>
                <div className="footer-social-arrow">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"/>
                    <polyline points="7 7 17 7 17 17"/>
                  </svg>
                </div>
                <div className="footer-social-shine" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className={`footer-bottom ${isVisible ? "footer-visible" : ""}`}>
        <div className="footer-bottom-line" />
        <div className="footer-bottom-inner">
          <p className="footer-copy">
            © {new Date().getFullYear()} Total Property Solution. All rights reserved.
          </p>
          <div className="footer-bottom-dots">
            <span /><span /><span />
          </div>
          <p className="footer-made">
            Crafted with excellence · Karachi, Pakistan
          </p>
        </div>
      </div>

      {/* Floating orbs */}
      <div className="footer-orb footer-orb-1" />
      <div className="footer-orb footer-orb-2" />
      <div className="footer-orb footer-orb-3" />
    </footer>
  );
}
