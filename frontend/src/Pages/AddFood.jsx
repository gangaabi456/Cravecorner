import { useNavigate } from "react-router-dom";
import FoodForm from "../Components/FoodForm";
import { addFood } from "../Services/api";

export default function AddFood() {
  const navigate = useNavigate();

  return (
    <main className="form-page">
      <h1>Add a dish</h1>
      <p>New dishes appear on the Home, Menu and About pages right away.</p>
      <FoodForm
        submitLabel="Add dish"
        onSubmit={async (data) => {
          await addFood(data);
          navigate("/menu");
        }}
      />
    </main>
  );
}