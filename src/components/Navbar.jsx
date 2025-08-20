import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; // ✅ Import Link
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="nav__brand">FitTrack</div>
      <ul className="nav__links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/features">Features</Link></li>
        <li><Link to="/plan">Plan</Link></li>
        <li><Link to="/form">Get Started</Link></li>
      </ul>

      <div
        className="nav__toggle"
        onClick={() => document.body.classList.toggle("menu-open")}
      >
        <span></span><span></span><span></span>
      </div>
    </nav>
  );
}
