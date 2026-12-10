import { Link } from 'react-router-dom';

export default function RecipeCard({ recipe }) {
  return <Link to={`/recipes/${recipe.id}`} className="recipe-card"><div className="recipe-card-top"><span className="recipe-icon">🍲</span><span className="time-pill">◷ {recipe.timeMinutes} мин</span></div><h3>{recipe.name}</h3><p className="recipe-meta">{recipe.cuisine} · {recipe.difficulty}</p><div className="tags">{recipe.ingredients.slice(0, 4).map((item) => <span key={item}>{item}</span>)}</div>{recipe.diet.length > 0 && <p className="diet-label">🌿 {recipe.diet.join(' · ')}</p>}</Link>;
}
