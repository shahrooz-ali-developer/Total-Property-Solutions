import { useState, useEffect, useRef } from "react";
import bgImage from "../assets/ctfbg3.jpg"; // update path to match your image
import "./ContactForm.css";

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = "Name is required";
    if (!formData.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = "Enter a valid email";
    if (!formData.phone.trim()) e.phone = "Phone is required";
    if (!formData.message.trim()) e.message = "This field is required";
    if (!agreed) e.agreed = "You must agree to continue";
    return e;
  };

  const handleChange = (e) => {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
    setErrors((p) => ({ ...p, [e.target.name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", phone: "", message: "" });
    setAgreed(false);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section className="cf-section" ref={sectionRef}>
      <div className="cf-bg" style={{ backgroundImage: `url(${bgImage})` }} />
      <div className="cf-bg-overlay" />

      <div className={`cf-card ${visible ? "cf-visible" : ""}`}>
        {!submitted ? (
          <>
            <h2 className="cf-title">Let’s Find Your Perfect Property</h2>
            <p className="cf-subtitle">Complete the form and get a personalized list of properties within 24 hours.</p>

            <form className="cf-form" onSubmit={handleSubmit} noValidate>

              <div className="cf-field">
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? "cf-input-error" : ""}
                />
                <span className="cf-line" />
                {errors.name && <p className="cf-err">{errors.name}</p>}
              </div>

              <div className="cf-field">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? "cf-input-error" : ""}
                />
                <span className="cf-line" />
                {errors.email && <p className="cf-err">{errors.email}</p>}
              </div>

              <div className="cf-field">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  className={errors.phone ? "cf-input-error" : ""}
                />
                <span className="cf-line" />
                {errors.phone && <p className="cf-err">{errors.phone}</p>}
              </div>

              <div className="cf-field">
                <input
                  type="text"
                  name="message"
                  placeholder="How can we help?"
                  value={formData.message}
                  onChange={handleChange}
                  className={errors.message ? "cf-input-error" : ""}
                />
                <span className="cf-line" />
                {errors.message && <p className="cf-err">{errors.message}</p>}
              </div>

              <div className="cf-check-wrap">
                <label className="cf-check-label">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={() => { setAgreed(p => !p); setErrors(p => ({ ...p, agreed: "" })); }}
                  />
                  <span className={`cf-custom-box ${agreed ? "checked" : ""}`}>
                    {agreed && (
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                  <span className="cf-check-text">
                    By submitting this form, you agree to the processing of your personal data in accordance with our{" "}
                    <a href="#privacy" className="cf-privacy-link">[Privacy Policy]</a>
                  </span>
                </label>
                {errors.agreed && <p className="cf-err">{errors.agreed}</p>}
              </div>

              <button type="submit" className="cf-btn">
                Send message
                <span className="cf-arrow-circle">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7h10M8 3l4 4-4 4" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>

            </form>
          </>
        ) : (
          <div className="cf-success">
            <div className="cf-success-check">
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <circle cx="18" cy="18" r="17" stroke="#1e3a8a" strokeWidth="2" />
                <path d="M10 18l6 6 10-12" stroke="#1e3a8a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="cf-success-title">Message sent!</h3>
            <p className="cf-success-text">
              Thank you, <strong>{formData.name}</strong>. We'll send you a personalized property list within 24 hours.
            </p>
            <button className="cf-btn cf-btn-ghost" onClick={handleReset}>Send another</button>
          </div>
        )}
      </div>
    </section>
  );
}