import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchRecipeById } from '../api/api.js';
import Loader from '../components/Loader.jsx';

export default function RecipePage() {
  const { id } = useParams(); const [recipe, setRecipe] = useState(undefined);
  useEffect(() => { fetchRecipeById(id).then(setRecipe).catch(() => setRecipe(null)); }, [id]);
  if (recipe === undefined) return <Loader />;
  if (!recipe) return <div className="empty-state"><h1>Рецепт не найден</h1><Link to="/recipes">Вернуться к каталогу</Link></div>;
  return <article className="recipe-detail"><Link to="/recipes" className="back-link">← Все рецепты</Link><div className="detail-hero"><div><span className="eyebrow">{recipe.cuisine.toUpperCase()} · {recipe.difficulty.toUpperCase()}</span><h1>{recipe.name}</h1><p>⏱ {recipe.timeMinutes} минут · {recipe.ingredients.length} ингредиентов</p></div><span className="detail-icon">🍲</span></div><div className="detail-columns"><section className="detail-card"><h2>Ингредиенты</h2><ul>{recipe.ingredients.map((item) => <li key={item}>{item}</li>)}</ul></section><section className="detail-card"><h2>Приготовление</h2><ol>{recipe.steps.map((step, i) => <li key={step}><span>{String(i + 1).padStart(2, '0')}</span>{step}</li>)}</ol></section></div>{recipe.diet.length > 0 && <p className="diet-label">Подходит: {recipe.diet.join(', ')}</p>}</article>;
}
