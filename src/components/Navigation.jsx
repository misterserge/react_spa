import { NavLink } from 'react-router-dom';

function Navigation() {
  return (
    <nav className="navigation">
      <div className="nav-container">
        <h1 className="logo">React SPA</h1>
        <ul className="nav-links">
          <li>
            <NavLink to="/" end>Главная</NavLink>
          </li>
          <li>
            <NavLink to="/about">О нас</NavLink>
          </li>
          <li>
            <NavLink to="/contact">Контакты</NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;

