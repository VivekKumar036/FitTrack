import React from "react";
import "./Plan.css";

export default function Plan() {
  const weeks = [
    { title: "Week 1", focus: "Full Body Intro", workouts: ["A: Push+Core", "B: Pull+Legs", "C: Mobility"] },
    { title: "Week 2", focus: "Strength Base",    workouts: ["A: Push", "B: Pull", "C: Legs"] },
    { title: "Week 3", focus: "Progressive Load", workouts: ["A: Push+", "B: Pull+", "C: Legs+"] },
    { title: "Week 4", focus: "Deload + Form",    workouts: ["A: Technique", "B: Tempo", "C: Mobility"] },
  ];

  return (
    <section className="plan">
      <header className="plan__head">
        <h1>30-Day Training Plan</h1>
        <p className="muted">Auto-adapted for cut / maintain / bulk calories & veg/non-veg.</p>
      </header>

      <div className="plan__grid">
        {weeks.map((w) => (
          <article key={w.title} className="wcard">
            <h3>{w.title}</h3>
            <p className="muted">{w.focus}</p>
            <ul>
              {w.workouts.map((it) => <li key={it}>{it}</li>)}
            </ul>
            <button className="btn btn--ghost">View Details</button>
          </article>
        ))}
      </div>

      <div className="plan__macro">
        <h2>Calories & Macros (example)</h2>
        <div className="macro__row">
          <div className="macro">
            <div className="macro__label">Maintenance</div>
            <div className="macro__value">2,200 kcal</div>
          </div>
          <div className="macro">
            <div className="macro__label">Cut</div>
            <div className="macro__value">1,900 kcal</div>
          </div>
          <div className="macro">
            <div className="macro__label">Bulk</div>
            <div className="macro__value">2,500 kcal</div>
          </div>
        </div>
        <p className="muted small">* Final values depend on your form inputs (age, weight, activity, goal, veg/non-veg).</p>
      </div>
    </section>
  );
}
