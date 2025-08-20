import React from "react";
import "./Home.css";
import heroImg from "../assets/fitness-bg.jpg"; // make sure you have an image

export default function Home() {
  return (
    <section className="home">
      <div className="home__overlay" />
      <div className="home__content">
        <div className="home__brand">FitTrack</div>
        <h1 className="home__title">
          Transform Your Body, Transform Your Life
        </h1>
        <p className="home__subtitle">
          Personalized workouts, smart nutrition guidance, and clear progress tracking —
          all in one simple dashboard.
        </p>
        <div className="home__actions">
          <button
            className="btn btn--primary"
            onClick={() => (window.location.href = "/form")}
          >
            Get Started
          </button>
          <button
            className="btn btn--ghost"
            onClick={() => (window.location.href = "/features")}
          >
            Learn More
          </button>
        </div>
      </div>
      <img className="home__hero" src={heroImg} alt="Fitness Hero" />
    </section>
  );
}
