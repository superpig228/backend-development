import { NavLink } from 'react-router-dom';

const links = [['/', '⌂', 'Главная'], ['/chat', '✳', 'Чат-помощник'], ['/recipes', '▤', 'Рецепты']];
export default function Sidebar() {
  return <aside className="sidebar"><p className="nav-caption">МЕНЮ</p><nav>{links.map(([to, icon, label]) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}><span>{icon}</span>{label}</NavLink>)}</nav><div className="sidebar-note"><span>✦</span><p>Ищите блюда по продуктам и предпочтениям</p></div></aside>;
}
