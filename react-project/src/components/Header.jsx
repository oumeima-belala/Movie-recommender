import { Link, NavLink, useLocation } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <header className={`header ${isHome ? "header-transparent" : ""}`}>
      <div className="container">
        <div className="logo">
          <Link to="/">
            <span className="logo-icon">▶</span>
            CineVault
          </Link>
        </div>
        <nav>
          <ul className="nav">
            <li>
              <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
                Accueil
              </NavLink>
            </li>
            <li>
              <NavLink to="/watchlist">Ma liste</NavLink>
            </li>
            <li>
              <NavLink to="/watched">Vus</NavLink>
            </li>
            <li>
              <NavLink to="/add" className="btn btn-nav">
                Rechercher
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
