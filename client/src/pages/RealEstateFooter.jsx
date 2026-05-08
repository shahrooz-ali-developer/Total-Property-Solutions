export default function Footer() {
  return (
    <footer className="re-footer">
      <div className="re-footer-container">

        <div className="re-cta-section">
          <div className="re-cta-icon">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <path d="M20 2L28 8L28 20C28 28 20 35 20 35C20 35 12 28 12 20V8L20 2Z" fill="#4F46E5" stroke="#4F46E5" strokeWidth="1.5"/>
              <circle cx="20" cy="15" r="3" fill="white"/>
            </svg>
          </div>

          <h2 className="re-cta-title">Schedule Your Property Tour Today</h2>

          <p className="re-cta-subtitle">
            Book a consultation with our real estate experts whenever and wherever you want!
          </p>

          <button className="re-cta-btn">
            Book Appointment
          </button>
        </div>

        <div className="re-footer-links">

          <div className="re-footer-col">
            <h3 className="re-footer-col-title">Contact</h3>
            <ul className="re-footer-list">
              <li>
                <Phone size={16} />
                <a href="tel:+1234567890">+1 (234) 567-890</a>
              </li>
              <li>
                <MapPin size={16} />
                <span>123 Real Estate Ave, New York</span>
              </li>
              <li>
                <Mail size={16} />
                <a href="mailto:info@realestate.com">info@realestate.com</a>
              </li>
            </ul>
          </div>

          <div className="re-footer-col">
            <h3 className="re-footer-col-title">Follow Us</h3>
            <div className="re-footer-social">
              <Facebook size={18} />
              <Instagram size={18} />
              <Linkedin size={18} />
              <Twitter size={18} />
            </div>
          </div>

        </div>

        <div className="re-footer-bottom">
          <p>© 2024 RealEstateHub. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}