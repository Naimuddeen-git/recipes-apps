import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRecipes, deleteRecipe } from "./slice/recipesSlice";
import Header from "./components/Header";
import Footer from "./components/Footer";
import RecipeForm from "./components/RecipeForm";
import RecipeCard from "./components/RecipeCard";

export default function App() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.recipes);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    dispatch(fetchRecipes());
  }, [dispatch]);

  const query = search.trim().toLowerCase();
  const filtered = items.filter((r) => r.cuisine.toLowerCase().includes(query));

  const handleEdit = (recipe) => {
    setEditing(recipe);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    dispatch(deleteRecipe(id));
    if (editing?.id === id) setEditing(null);
  };

  return (
    <>
      <Header />

      <main>
        <RecipeForm key={editing?.id ?? "new"} editing={editing} onDone={() => setEditing(null)} />

        <input
          className="search"
          type="search"
          placeholder="Search by cuisine (e.g. Italian)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {status === "loading" && <p>Loading recipes...</p>}

        {status === "failed" && (
          <p className="error">
            Could not load recipes: {error}{" "}
            <button onClick={() => dispatch(fetchRecipes())}>Try again</button>
          </p>
        )}

        {status === "succeeded" && filtered.length === 0 && <p>No recipes found.</p>}

        <section className="grid">
          {filtered.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} onEdit={handleEdit} onDelete={handleDelete} />
          ))}
        </section>
      </main>

      <Footer />
    </>
  );
}