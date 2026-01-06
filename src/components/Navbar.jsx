import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        🦠 <span>Quarantrix</span>
      </div>

      <div className="navbar-right">
        <NavLink to="/" end className="nav-link">
          Home
        </NavLink>
        <NavLink to="/dashboard" className="nav-link">
          Dashboard
        </NavLink>
        <NavLink to="/add" className="nav-link">
          Add Patient
        </NavLink>
        <NavLink to="/analytics" className="nav-link">
          Analytics
        </NavLink>
      </div>
    </nav>
  );
}
