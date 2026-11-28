import { useState } from "react";
import { Link } from "react-router-dom";
import "../Styles/FoodForm.css";

const EMPTY = {
  name: "",
  description: "",
  price: "",
  category: "",
  image_url: "",
  is_available: true,
};

export default function FoodForm({ initial = {}, onSubmit, submitLabel }) {
  const [form, setForm] = useState({ ...EMPTY, ...initial });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const change = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload = { ...form };
    if (!payload.image_url.trim()) delete payload.image_url; // photo is found from the name

    try {
      await onSubmit(payload);
    } catch (err) {
      const data = err.response?.data;
      setError(
        data && typeof data === "object"
          ? Object.entries(data).map(([k, v]) => `${k}: ${[].concat(v).join(" ")}`).join("  •  ")
          : "Could not reach the server. Is Django running?"
      );
      setSaving(false);
    }
  };

  return (
    <form className="ff" onSubmit={submit}>
      <label>
        Dish name
        <input name="name" value={form.name} onChange={change} required placeholder="Chicken Biryani" />
      </label>

      <label>
        Description
        <textarea name="description" value={form.description} onChange={change} required rows={3}
          placeholder="Fragrant basmati rice cooked with spiced chicken" />
      </label>

      <div className="ff-row">
        <label>
          Price (₹)
          <input name="price" type="number" min="0" step="0.01" value={form.price} onChange={change} required placeholder="220" />
        </label>
        <label>
          Category
          <input name="category" value={form.category} onChange={change} required placeholder="Main Course" />
        </label>
      </div>

      <label>
        Image link (optional)
        <input name="image_url" type="url" value={form.image_url} onChange={change}
          placeholder="Leave empty and a photo is found from the name" />
      </label>

      <label className="ff-check">
        <input name="is_available" type="checkbox" checked={form.is_available} onChange={change} />
        Available today
      </label>

      {error && <p className="ff-error" role="alert">{error}</p>}

      <div className="ff-actions">
        <button type="submit" className="ff-save" disabled={saving}>
          {saving ? "Saving…" : submitLabel}
        </button>
        <Link to="/menu" className="ff-cancel">Cancel</Link>
      </div>
    </form>
  );
}