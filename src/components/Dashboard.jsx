import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dash">
      <header className="dash__hero">
        <h1>Welcome back 👋</h1>
        <p>Stay consistent. Your next workout is queued and your plan’s ready.</p>
        <div className="dash__cta">
          <button onClick={() => navigate("/plan")} className="btn btn--primary">
            View Month Plan
          </button>
          <button onClick={() => navigate("/features")} className="btn btn--ghost">
            Explore Features
          </button>
        </div>
      </header>

      <section className="dash__cards">
        <article className="card">
          <div className="card__title">BMI</div>
          <div className="card__value">22.8</div>
          <div className="card__hint">Healthy range</div>
        </article>
        <article className="card">
          <div className="card__title">Calories Today</div>
          <div className="card__value">1,780 kcal</div>
          <div className="card__bar"><span style={{ width: "64%" }} /></div>
          <div className="card__hint">64% of daily goal</div>
        </article>
        <article className="card">
          <div className="card__title">Workouts this week</div>
          <div className="card__value">4/5</div>
          <div className="card__bar"><span style={{ width: "80%" }} /></div>
          <div className="card__hint">Keep it up!</div>
        </article>
      </section>

      <section className="dash__grid">
        <div className="panel">
          <h3>Today’s Workout</h3>
          <ul className="bullets">
            <li>Warm-up: 8 mins brisk walk</li>
            <li>Strength: Push-ups 4×12, Squats 4×15, Planks 3×45s</li>
            <li>Cool-down: 5 mins stretch</li>
          </ul>
          <button className="btn btn--primary" onClick={() => alert("Starting workout…")}>
            Start Workout
          </button>
        </div>

        <div className="panel">
          <h3>AI Diet Suggestions</h3>
          <ul className="bullets">
            <li>Breakfast: Oats + banana + peanut butter</li>
            <li>Lunch: Grilled paneer/chicken + quinoa + greens</li>
            <li>Dinner: Lentil soup + salad / fish + veggies</li>
          </ul>
          <button className="btn btn--ghost" onClick={() => navigate("/plan")}>
            See Full Plan
          </button>
        </div>
      </section>
    </div>
  );
}
