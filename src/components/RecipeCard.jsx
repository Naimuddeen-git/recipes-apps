export default function RecipeCard({ recipe, onEdit, onDelete }) {
  return (
    <article className="card">
      <img src={recipe.image} alt={recipe.name} loading="lazy" />
      <div className="card-body">
        <h3>{recipe.name}</h3>
        <p>{recipe.cuisine}</p>
        <div className="actions">
          <button onClick={() => onEdit(recipe)}>Edit</button>
          <button className="danger" onClick={() => onDelete(recipe.id)}>
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}