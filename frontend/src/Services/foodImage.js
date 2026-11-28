import { useEffect, useState } from "react";

const cache = new Map();

// Photo that matches the dish name (keywords from the name)
export const fallbackImage = (food) =>
  `https://loremflickr.com/600/400/${encodeURIComponent(
    food.name.trim().toLowerCase().replace(/\s+/g, ",")
  )}?lock=${food.id}`;

// Looks up a real dish photo by name on TheMealDB (free, no key)
async function searchMeal(term) {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(term)}`
  );
  const data = await res.json();
  return data.meals?.[0]?.strMealThumb || null;
}

export async function findFoodImage(name) {
  const key = name.trim().toLowerCase();
  if (cache.has(key)) return cache.get(key);

  let url = null;
  try {
    url = await searchMeal(key);
    if (!url) {
      const lastWord = key.split(/\s+/).pop();
      if (lastWord && lastWord !== key) url = await searchMeal(lastWord);
    }
  } catch {
    url = null;
  }
  cache.set(key, url);
  return url;
}

// Returns the dish's own image_url, or a photo found from its name
export function useFoodImage(food) {
  const [src, setSrc] = useState(food?.image_url || "");

  useEffect(() => {
    if (!food) { setSrc(""); return; }
    if (food.image_url) { setSrc(food.image_url); return; }

    let alive = true;
    setSrc("");
    findFoodImage(food.name).then((url) => {
      if (alive) setSrc(url || fallbackImage(food));
    });
    return () => { alive = false; };
  }, [food?.id, food?.name, food?.image_url]);

  return src;
}