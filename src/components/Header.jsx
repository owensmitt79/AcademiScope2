import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../utils/AuthContext';

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/students', label: 'Students' },
  { to: '/professors', label: 'Faculty' },
  { to: '/about', label: 'About' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/portfolio', label: 'Case Studies' },
  { to: '/resources', label: 'Resources' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = () => setMobileOpen(false);
  const { user, signOut } = useAuth();

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="logo" onClick={closeMobile}>
          <span className="logo-mark" aria-hidden="true">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="4" fill="currentColor" />
              <path d="M8 22V10h4.5c3 0 5 1.6 5 4.2 0 2.1-1.2 3.5-3.2 4l4.7 3.8H16l-4.2-3.4V22H8zm4-8.2h1.8c1.4 0 2.2-.7 2.2-1.8S15.2 10 13.8 10H12v3.8z" fill="#fff" />
            </svg>
          </span>
          <span className="logo-text">
            <span className="logo-name">AcademiScope</span>
            <span className="logo-descriptor">Research Consulting</span>
          </span>
        </Link>
        <nav className="nav-desktop" aria-label="Main navigation">
          {navLinks.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive ? 'active' : undefined)}>
              {label}
            </NavLink>
          ))}
          {user ? (
            <div className="nav-user-group">
              <Link to="/portal" className="nav-user-btn">
                <span className="nav-user-avatar">{user.name.split(' ').map(n => n[0]).join('')}</span>
                <span className="nav-user-name">{user.name.split(' ')[0]}</span>
              </Link>
              <button className="nav-signout-btn" onClick={signOut} title="Sign out">↪</button>
            </div>
          ) : (
            <Link to="/portal" className="nav-cta">
              Client Portal
            </Link>
          )}
        </nav>
        <button
          type="button"
          className={`menu-toggle${mobileOpen ? ' active' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <nav className={`nav-mobile${mobileOpen ? ' open' : ''}`} aria-label="Mobile navigation">
        {navLinks.map(({ to, label, end }) => (
          <NavLink key={to} to={to} end={end} onClick={closeMobile}>
            {label}
          </NavLink>
        ))}
        {user ? (
          <>
            <Link to="/portal" onClick={closeMobile} className="nav-cta-mobile">My Workspace ({user.name.split(' ')[0]})</Link>
            <button className="nav-cta-mobile nav-signout-mobile" onClick={() => { signOut(); closeMobile(); }}>Sign Out</button>
          </>
        ) : (
          <Link to="/portal" onClick={closeMobile} className="nav-cta-mobile">Client Portal / Sign In</Link>
        )}
      </nav>
    </header>
  );
}
