import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getFoods, deleteFood } from "../Services/api";
import FoodCard from "../Components/FoodCard";
import { useAuth } from "../Services/AuthContext";
import "../Styles/Menu.css";

export default function Menu() {
  const { user } = useAuth();
  const isAdmin = Boolean(user?.is_admin);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  useEffect(() => {
    getFoods()
      .then((res) => setFoods(res.data))
      .catch(() => setError("We could not load the menu. Make sure the Django server is running."))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(foods.map((f) => f.category).filter(Boolean))],
    [foods]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = foods.filter(
      (f) =>
        (category === "All" || f.category === category) &&
        (!onlyAvailable || f.is_available) &&
        `${f.name} ${f.description}`.toLowerCase().includes(q)
    );
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [foods, category, query, sort, onlyAvailable]);

  const handleDelete = async (food) => {
    if (!window.confirm(`Delete "${food.name}"?`)) return;
    try {
      await deleteFood(food.id);
      setFoods((prev) => prev.filter((f) => f.id !== food.id));
    } catch {
      alert("Could not delete this dish. Please try again.");
    }
  };

  const clearAll = () => {
    setCategory("All");
    setQuery("");
    setSort("default");
    setOnlyAvailable(false);
  };

  return (
    <main className="menu-page">
      <section className="menu-hero">
        <h1>Our menu</h1>
        <p>Search, filter and find the dish you are craving.</p>
        {isAdmin && <Link to="/add-food" className="menu-add">+ Add dish</Link>}

        <div className="menu-search">
          <span aria-hidden="true">🔍</span>
          <input
            type="search"
            placeholder="Search biryani, dessert, spicy…"
            aria-label="Search dishes"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </section>

      <section className="menu-body">
        <div className="menu-toolbar">
          <div className="menu-chips">
            {categories.map((c) => (
              <button
                key={c}
                className={c === category ? "menu-chip active" : "menu-chip"}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="menu-controls">
            <label className="menu-check">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
              />
              Available only
            </label>

            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort dishes">
              <option value="default">Sort: Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>

        {!loading && !error && (
          <p className="menu-count">
            Showing {visible.length} of {foods.length} dishes
          </p>
        )}

        {error && <p className="menu-state menu-error">{error}</p>}

        {loading && (
          <div className="menu-grid">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => <div key={n} className="menu-skeleton" />)}
          </div>
        )}

        {!loading && !error && visible.length === 0 && (
          <div className="menu-state">
            <p>No dishes match your search.</p>
            <button className="menu-reset" onClick={clearAll}>Clear filters</button>
          </div>
        )}

        {!loading && !error && visible.length > 0 && (
          <div className="menu-grid" key={`${category}-${sort}-${onlyAvailable}`}>
            {visible.map((food, i) => (
              <FoodCard
                key={food.id}
                food={food}
                index={Math.min(i, 12)}
                editTo={isAdmin ? `/edit-food/${food.id}` : undefined}
                onDelete={isAdmin ? handleDelete : undefined}
              />
            ))}
          </div>
        )}

        <div className="menu-back">
          <Link to="/">← Back to home</Link>
        </div>
      </section>
    </main>
  );
}