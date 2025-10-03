import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header">
      <div className="header-title">AGRIPRICE</div>

      <nav>
        <NavLink to="/" className="nav-link">
        <i class="fas fa-chart-line"></i>
          <span className="nav-text">Predictions</span>
        </NavLink>
        <NavLink to="/notifications" className="nav-link">
        <i class="fa-solid fa-bell"></i>
          <span className="nav-text">Notifications</span>
        </NavLink>
      </nav>
    </header>
  );
}
