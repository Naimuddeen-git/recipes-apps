import { useState } from "react";
import { useDispatch } from "react-redux";
import { addRecipe, updateRecipe } from "../slice/recipesSlice";

const empty = { name: "", image: "", cuisine: "" };

export default function RecipeForm({ editing, onDone }) {
  const dispatch = useDispatch();
  const [form, setForm] = useState(editing ?? empty);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const recipe = {
      name: form.name.trim(),
      image: form.image.trim(),
      cuisine: form.cuisine.trim(),
    };
    if (!recipe.name || !recipe.image || !recipe.cuisine) return;

    if (editing) {
      dispatch(updateRecipe({ ...recipe, id: editing.id }));
    } else {
      dispatch(addRecipe(recipe));
    }
    setForm(empty);
    onDone();
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{editing ? "Edit recipe" : "Add recipe"}</h2>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
      <input name="image" type="url" placeholder="Image URL" value={form.image} onChange={handleChange} required />
      <input name="cuisine" placeholder="Cuisine" value={form.cuisine} onChange={handleChange} required />
      <button type="submit">{editing ? "Save changes" : "Add recipe"}</button>
      {editing && (
        <button type="button" className="secondary" onClick={onDone}>
          Cancel
        </button>
      )}
    </form>
  );
}