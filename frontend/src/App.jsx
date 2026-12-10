import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import RecipesPage from './pages/RecipesPage.jsx';
import RecipePage from './pages/RecipePage.jsx';
import ChatPage from './pages/ChatPage.jsx';

export default function App() {
  return <Routes><Route path="/" element={<Layout />}><Route index element={<HomePage />} /><Route path="chat" element={<ChatPage />} /><Route path="recipes" element={<RecipesPage />} /><Route path="recipes/:id" element={<RecipePage />} /><Route path="*" element={<main className="page"><h1>Страница не найдена</h1></main>} /></Route></Routes>;
}
