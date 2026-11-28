import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import FoodForm from "../Components/FoodForm";
import { getFood, updateFood } from "../Services/api";

export default function EditFood() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [food, setFood] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getFood(id)
      .then((res) => setFood(res.data))
      .catch(() => setError("We could not find this dish."));
  }, [id]);

  return (
    <main className="form-page">
      <h1>Edit dish</h1>
      {error && <p className="ff-error">{error}</p>}
      {!food && !error && <p>Loading…</p>}
      {food && (
        <FoodForm
          initial={food}
          submitLabel="Save changes"
          onSubmit={async (data) => {
            await updateFood(id, data);
            navigate("/menu");
          }}
        />
      )}
    </main>
  );
}