import { useState } from "react";
import { Link } from "react-router-dom";
import { useFoodImage, findFoodImage, fallbackImage } from "../Services/foodImage";
import "../Styles/FoodCard.css";

export default function FoodCard({ food, index = 0, editTo, onDelete }) {
  const [fav, setFav] = useState(false);
  const src = useFoodImage(food);
  const [override, setOverride] = useState("");
  const [stage, setStage] = useState(0); // 0 own/auto image, 1 food database, 2 name photo, 3 give up
  const shown = override || src;

  // If an image fails to load, try the next source
  const handleError = async () => {
    if (stage === 0) {
      setStage(1);
      const url = await findFoodImage(food.name);
      if (url && url !== shown) setOverride(url);
      else { setStage(2); setOverride(fallbackImage(food)); }
    } else if (stage === 1) {
      setStage(2);
      setOverride(fallbackImage(food));
    } else {
      setStage(3);
    }
  };
  const failed = stage === 3;

  return (
    <article
      className={`food-card ${food.is_available ? "" : "food-off"}`}
      style={{ "--i": index }}
    >
      <div className="food-img">
        {shown && !failed ? (
          <img
            src={shown}
            alt={food.name}
            loading="lazy"
            onError={handleError}
          />
        ) : (
          <span className="food-img-fallback">🍽️</span>
        )}
        {food.category && <span className="food-cat">{food.category}</span>}
        <button
          className={`food-fav ${fav ? "on" : ""}`}
          aria-label={fav ? "Remove from favourites" : "Add to favourites"}
          aria-pressed={fav}
          onClick={() => setFav(!fav)}
        >
          {fav ? "♥" : "♡"}
        </button>
      </div>

      <div className="food-body">
        <div className="food-top">
          <h3 className="food-name">{food.name}</h3>
          <span className="food-price">₹{Number(food.price).toFixed(0)}</span>
        </div>
        <p className="food-desc">{food.description}</p>
        {!food.is_available && <span className="food-sold">Sold out today</span>}
        {(editTo || onDelete) && (
          <div className="food-actions">
            {editTo && <Link to={editTo} className="food-edit">Edit</Link>}
            {onDelete && (
              <button className="food-delete" onClick={() => onDelete(food)}>Delete</button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}