import React from "react";
import "./Features.css";

export default function Features() {
  const features = [
    { title: "AI Diet Plans", desc: "Veg/Non-veg options with calories for cut, maintain, bulk." },
    { title: "Smart Workouts", desc: "Bodyweight-first routines, progressive weekly difficulty." },
    { title: "Progress Tracking", desc: "Weekly targets, streaks, and milestone badges." },
    { title: "Simple & Fast", desc: "No clutter. Clean UI focused on your goals." },
  ];

  return (
    <section className="feats">
      <h1>Everything you need to get fit</h1>
      <div className="feats__grid">
        {features.map((f) => (
          <article key={f.title} className="feat">
            <div className="feat__icon" aria-hidden>🏅</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
