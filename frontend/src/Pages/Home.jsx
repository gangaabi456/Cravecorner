import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { getFoods } from "../Services/api";
import FoodCard from "../Components/FoodCard";
import { useFoodImage } from "../Services/foodImage";
import "../Styles/Home.css";

// Adds the "in" class once the element scrolls into view
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

const FEATURES = [
  { icon: "🌶️", title: "Fresh flavors", text: "Every dish is cooked fresh with real spices and honest ingredients." },
  { icon: "🔍", title: "Easy discovery", text: "Browse by category and find something new to love in seconds." },
  { icon: "⚡", title: "Always updated", text: "Our menu changes live, so you only see what is available today." },
];

export default function Home() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("All");
  const [heroBad, setHeroBad] = useState("");
  const heroFood = foods.find((f) => f.is_available) || foods[0];
  const heroSrc = useFoodImage(heroFood);

  const dishesRef = useReveal();
  const featuresRef = useReveal();
  const ctaRef = useReveal();

  useEffect(() => {
    getFoods()
      .then((res) => setFoods(res.data))
      .catch(() => setError("We could not load the dishes. Make sure the Django server is running."))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(foods.map((f) => f.category).filter(Boolean))],
    [foods]
  );

  const popular = useMemo(() => {
    const list = category === "All" ? foods : foods.filter((f) => f.category === category);
    return list.slice(0, 8);
  }, [foods, category]);

  return (
    <main className="home">
      {/* HERO */}
      <section className="hero">
        <span className="decor d1">🌶️</span>
        <span className="decor d2">🍋</span>
        <span className="decor d3">🥬</span>
        <span className="decor d4">🍅</span>

        <div className="hero-copy">
          <h1>Discover your next favorite bite</h1>
          <p>
            Delicious food, fresh flavors and an easy way to find what you are
            craving. Explore our menu and taste dishes everyone is talking about.
          </p>
          <div className="hero-actions">
            <Link to="/menu" className="btn btn-primary">Explore Menu</Link>
            <a href="#popular" className="btn btn-ghost">Discover More</a>
          </div>
          <div className="hero-stats">
            <div><strong>{foods.length || "—"}</strong><span>dishes on the menu</span></div>
            <div><strong>{Math.max(categories.length - 1, 0) || "—"}</strong><span>categories</span></div>
            <div><strong>100%</strong><span>cooked fresh</span></div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-blob" />
          <div className="hero-plate">
            {heroSrc && heroBad !== heroSrc ? (
              <img src={heroSrc} alt={heroFood.name} onError={() => setHeroBad(heroSrc)} />
            ) : (
              <span className="plate-fallback">🍛</span>
            )}
          </div>
          <div className="float-badge fb1"><span>🔥</span> Fresh daily</div>
          <div className="float-badge fb2"><span>⭐</span> Loved by foodies</div>
        </div>
      </section>

      {/* POPULAR DISHES */}
      <section id="popular" className="section reveal" ref={dishesRef}>
        <div className="section-head">
          <h2>Popular dishes</h2>
          <p>Taste the favorites everyone loves</p>
        </div>

        {categories.length > 1 && (
          <div className="filters">
            {categories.map((c) => (
              <button
                key={c}
                className={c === category ? "chip chip-active" : "chip"}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        {error && <p className="state state-error">{error}</p>}

        {loading ? (
          <div className="grid">
            {[0, 1, 2, 3].map((n) => <div key={n} className="skeleton" />)}
          </div>
        ) : (
          !error && (
            popular.length === 0 ? (
              <p className="state">No dishes here yet. Add one from the admin page.</p>
            ) : (
              <div className="grid" key={category}>
                {popular.map((food, i) => <FoodCard key={food.id} food={food} index={i} />)}
              </div>
            )
          )
        )}

        <div className="center">
          <Link to="/menu" className="btn btn-ghost">View full menu</Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section reveal" ref={featuresRef}>
        <div className="features">
          {FEATURES.map((f) => (
            <div key={f.title} className="feature">
              <span className="feature-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section reveal" ref={ctaRef}>
        <div className="cta">
          <h2>Hungry already?</h2>
          <p>Your next favorite dish is a click away.</p>
          <Link to="/menu" className="btn btn-light">Explore Menu</Link>
        </div>
      </section>

      <footer className="footer">© {new Date().getFullYear()} CraveCorner. Made with love and spice.</footer>
    </main>
  );
}