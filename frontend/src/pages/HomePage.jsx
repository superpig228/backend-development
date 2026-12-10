import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchRecipes } from '../api/api.js';
import RecipeCard from '../components/RecipeCard.jsx';

export default function HomePage() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    fetchRecipes().then(setRecipes).catch(() => setRecipes([]));
  }, []);

  return <div className="page home-page"><section className="hero"><div className="hero-copy"><span className="eyebrow">ВАША КУХОННАЯ БИБЛИОТЕКА</span><h1>Хорошая идея<br />начинается <em>со вкуса</em></h1><p>Находите рецепты по ингредиентам, диете или настроению. База знаний поможет выбрать блюдо и разобраться с приготовлением.</p><div className="hero-actions"><Link className="button primary" to="/recipes">Открыть рецепты <span>→</span></Link><Link className="button secondary" to="/chat">Спросить помощника</Link></div></div><div className="hero-art"><span className="hero-orbit orbit-a" /><span className="hero-orbit orbit-b" /><span className="hero-leaf">✦</span><span className="hero-food">🥗</span><span className="hero-spark spark-a">✳</span><span className="hero-spark spark-b">✦</span></div></section><div className="section-heading"><div><span className="eyebrow">НЕСКОЛЬКО ИДЕЙ</span><h2>Популярные рецепты</h2></div><Link to="/recipes" className="text-link">Весь каталог →</Link></div>{recipes.length > 0 && <div className="recipe-grid">{recipes.slice(0, 3).map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} />)}</div>}</div>;
}
