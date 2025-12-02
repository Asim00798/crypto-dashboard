import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "@/shared/components/ThemeToggle";

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [isNavCollapsed, setIsNavCollapsed] = React.useState(true);

  const handleNavCollapse = () => setIsNavCollapsed(!isNavCollapsed);
  const closeNav = () => setIsNavCollapsed(true);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="navbar navbar-expand-lg sticky-top bg-body-tertiary shadow-sm" style={{ zIndex: 1030 }}>
      <div className="container">
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2" onClick={closeNav}>
          <span className="fs-3">₿</span>
          <span className="fw-bold tracking-tight">CryptoDash</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-controls="navbarNav"
          aria-expanded={!isNavCollapsed}
          aria-label="Toggle navigation"
          onClick={handleNavCollapse}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`${isNavCollapsed ? 'collapse' : ''} navbar-collapse`} id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center gap-2">
            <li className="nav-item">
              <Link
                to="/"
                className={`nav-link px-3 ${isActive("/") ? "active fw-semibold" : ""}`}
                onClick={closeNav}
              >
                Dashboard
              </Link>
            </li>
            <li className="nav-item">
              <Link
                to="/search"
                className={`nav-link px-3 ${isActive("/search") ? "active fw-semibold" : ""}`}
                onClick={closeNav}
              >
                Search
              </Link>
            </li>
            <li className="nav-item ms-lg-2">
              <ThemeToggle />
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};
