import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Search, Menu, X } from "lucide-react";
import "./style/navbar.css";
import logo from "../assets/logoo2.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();

  const links = ["Home", "Services", "About", "Contact"];

  useEffect(() => {
    // Set active link based on current route
    const pathMap = {
      "/": "Home",
      "/services": "Services",
      "/about": "About",
      "/contact": "Contact"
    };
    setActiveLink(pathMap[location.pathname] || "Home");
  }, [location.pathname]);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    const onScroll = () => setScrolled(window.scrollY > 60);

    window.addEventListener("scroll", onScroll);

    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleLinkClick = (e, name) => {
    e.preventDefault();
    setActiveLink(name);
    setMenuOpen(false);

    // Route mapping
    const routeMap = {
      "Home": "/",
      "Services": "/services",
      "About": "/about",
      "Contact": "/contact"
    };

    navigate(routeMap[name]);

    const link = e.currentTarget;
    const ripple = document.createElement("span");
    const rect = link.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);

    ripple.className = "ripple";
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;

    link.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
  };

  return (
    <nav
      className={[
        "nav",
        mounted ? "nav-mounted" : "",
        scrolled ? "nav-scrolled" : "",
      ].join(" ")}
    >
      {/* Logo */}
      <a href="/" onClick={(e) => {
        e.preventDefault();
        navigate("/");
        setActiveLink("Home");
        setMenuOpen(false);
      }} className="logo">
        <img src={logo} alt="Total Property Solutions Pvt Limited" />
      </a>

      {/* Desktop Links */}
      <div className="links">
        {links.map((name) => (
          <a
            key={name}
            href="#"
            className={`link-item ${activeLink === name ? "active" : ""}`}
            onClick={(e) => handleLinkClick(e, name)}
          >
            {name}
          </a>
        ))}
      </div>

      {/* Modern Search Bar */}
      <div className={`modern-search-bar ${searchFocused ? 'focused' : ''}`}>
        <input
          type="text"
          placeholder="Search properties..."
          className="search-input"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
        />
        <button className="search-btn" aria-label="Search">
          <Search size={20} color="#1e3a8a" strokeWidth={2.5} />
        </button>
      </div>

      {/* Hamburger Menu Icon */}
      <button
        className={`hamburger ${menuOpen ? "hamburger-open" : ""}`}
        onClick={() => setMenuOpen((o) => !o)}
        aria-label="Toggle menu"
      >
        {menuOpen ? (
          <X size={24} color="#060a23" />
        ) : (
          <Menu size={24} color="#060a23" />
        )}
      </button>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}>
        {links.map((name, i) => (
          <a
            key={name}
            href="#"
            className={`mobile-link ${activeLink === name ? "active" : ""}`}
            style={{ animationDelay: menuOpen ? `${i * 0.07}s` : "0s" }}
            onClick={(e) => handleLinkClick(e, name)}
          >
            {name}
          </a>
        ))}

        {/* Mobile Search Bar */}
        <div className="mobile-search">
          <input type="text" placeholder="Search properties..." />
          <Search size={18} color="#1e3a8a" strokeWidth={2.5} />
        </div>
      </div>
    </nav>
  );
}
