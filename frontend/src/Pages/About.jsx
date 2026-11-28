import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getFoods } from "../Services/api";
import FoodCard from "../Components/FoodCard";
import "../Styles/About.css";

const VALUES = [
  { icon: "🌿", title: "Fresh ingredients", text: "We start with real produce and spices, and nothing is made in advance." },
  { icon: "👩‍🍳", title: "Cooked with care", text: "Every dish is prepared by hand, the way it is made at home." },
  { icon: "🧭", title: "Made to discover", text: "From classics to new finds, we help you explore something different each visit." },
];

const STEPS = [
  { title: "Browse", text: "Look through the menu by category or search for a dish." },
  { title: "Choose", text: "Check the price, description and what is available today." },
  { title: "Enjoy", text: "Pick your favorite and taste it fresh." },
];

export default function About() {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    getFoods().then((res) => setFoods(res.data.slice(0, 4))).catch(() => {});
  }, []);

  return (
    <main className="about">
      <section className="about-hero">
        <div className="about-copy">
          <h1>Good food, found easily</h1>
          <p>
            CraveCorner started with a simple idea: finding something delicious
            should be as enjoyable as eating it. We bring fresh flavors and a
            clear, friendly menu together in one place.
          </p>
          <Link to="/menu" className="about-btn">Explore Menu</Link>
        </div>

        <div className="about-art" aria-hidden="true">
          <div className="about-blob" />
          <span className="about-emoji">🍲</span>
          <span className="about-chip c1">🌶️ Spicy</span>
          <span className="about-chip c2">🍰 Sweet</span>
          <span className="about-chip c3">🥗 Fresh</span>
        </div>
      </section>

      <section className="about-section">
        <h2>What we believe in</h2>
        <div className="about-values">
          {VALUES.map((v) => (
            <div key={v.title} className="about-card">
              <span className="about-icon">{v.icon}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {foods.length > 0 && (
        <section className="about-section">
          <h2>A taste of our kitchen</h2>
          <div className="about-grid">
            {foods.map((food, i) => <FoodCard key={food.id} food={food} index={i} />)}
          </div>
        </section>
      )}

      <section className="about-section">
        <h2>How it works</h2>
        <ol className="about-steps">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span className="about-num">{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="about-section">
        <div className="about-cta">
          <h2>Ready to find your next favorite?</h2>
          <Link to="/menu" className="about-btn about-btn-light">See the menu</Link>
        </div>
      </section>
    </main>
  );
}
