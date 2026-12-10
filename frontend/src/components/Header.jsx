import { Link } from 'react-router-dom';

export default function Header() {
  return <header className="header"><Link to="/" className="brand"><span className="brand-mark">✳</span><span>Вкусно<span className="brand-muted">знать</span></span></Link><span className="demo-badge">учебная ИБЗ</span></header>;
}
