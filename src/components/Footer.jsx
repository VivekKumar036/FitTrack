import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot__inner">
        <div className="foot__brand">FitTrack</div>
        <div className="foot__links">
          <a href="#features">Features</a>
          <a href="#plan">Plan</a>
          <a href="#form">Get Started</a>
        </div>
        <div className="foot__copy">© {new Date().getFullYear()} FitTrack — All rights reserved.</div>
      </div>
    </footer>
  );
}
