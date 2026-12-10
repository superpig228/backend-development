import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';
import Sidebar from './Sidebar.jsx';

export default function Layout() {
  return <div className="layout"><Header /><div className="layout-body"><Sidebar /><main className="main"><Outlet /></main></div></div>;
}
