import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Form.css";

export default function Form() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "Male",
    weight: "",
    height: "",
    activity: "Medium",
    goal: "Maintain",
    diet: "Vegetarian",
  });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    navigate("/plan");
  };

  return (
    <div className="formpage">
      <div className="card">
        <h2>Tell us about you</h2>
        <p className="muted">We’ll customize calories, macros, and workouts.</p>
        <form onSubmit={onSubmit} className="grid">
          <input name="name" placeholder="Name" value={form.name} onChange={onChange} required />
          <input type="number" name="age" placeholder="Age" value={form.age} onChange={onChange} required />
          <select name="gender" value={form.gender} onChange={onChange}>
            <option>Male</option><option>Female</option>
          </select>
          <input type="number" name="weight" placeholder="Weight (kg)" value={form.weight} onChange={onChange} required />
          <input type="number" name="height" placeholder="Height (cm)" value={form.height} onChange={onChange} required />
          <select name="activity" value={form.activity} onChange={onChange}>
            <option>Low</option><option>Medium</option><option>High</option>
          </select>
          <select name="goal" value={form.goal} onChange={onChange}>
            <option>Cut</option><option>Maintain</option><option>Bulk</option>
          </select>
          <select name="diet" value={form.diet} onChange={onChange}>
            <option>Vegetarian</option><option>Non-Vegetarian</option>
          </select>
          <button type="submit" className="btn btn--primary wide">Generate Plan</button>
        </form>
      </div>
    </div>
  );
}
