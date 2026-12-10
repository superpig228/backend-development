import { useEffect, useMemo, useState } from 'react';
import { fetchRecipes } from '../api/api.js';
import Loader from '../components/Loader.jsx';
import RecipeCard from '../components/RecipeCard.jsx';

export default function RecipesPage() {
  const [recipes, setRecipes] = useState([]); const [loading, setLoading] = useState(true); const [error, setError] = useState(''); const [query, setQuery] = useState('');
  useEffect(() => { fetchRecipes().then(setRecipes).catch(() => setError('Не удалось загрузить каталог.')).finally(() => setLoading(false)); }, []);
  const filtered = useMemo(() => recipes.filter((r) => `${r.name} ${r.cuisine} ${r.ingredients.join(' ')} ${r.diet.join(' ')}`.toLocaleLowerCase('ru').includes(query.toLocaleLowerCase('ru'))), [recipes, query]);
  if (loading) return <Loader />;
  return <div className="page"><div className="page-intro"><span className="eyebrow">КАТАЛОГ</span><h1>Рецепты для вашего стола</h1><p>Ищите по названию, кухне, продуктам и диетам.</p></div><label className="search-box"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Например, яйца или итальянская кухня" /></label>{error && <p className="error-message">{error}</p>}{filtered.length ? <div className="recipe-grid">{filtered.map((r) => <RecipeCard key={r.id} recipe={r} />)}</div> : <p className="empty-state">По запросу ничего не найдено. Попробуйте изменить поиск.</p>}</div>;
}
