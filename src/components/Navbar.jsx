import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { companyInfo } from '../data/companyData';
import { useNavigationController } from '../controllers/useNavigationController';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/insights', label: 'Insights' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const { mobileOpen, toggleMobile, closeMobile, scrolled } =
    useNavigationController();

  return (
    <div className="navbar-wrap">
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner">
          <Link to="/" className="brand-link" aria-label="Virus Software House Home">
            <img
              src={companyInfo.logo}
              alt="Virus Software House Logo"
              className="brand-logo-img"
              width="40"
              height="40"
            />
            <div>
              <span className="brand-name">{companyInfo.name}</span>
              <span className="brand-tag">Software House</span>
            </div>
          </Link>

          <nav className="nav-links" aria-label="Primary Navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-cta-desktop">
            <Link to="/contact" className="btn btn-primary" style={{ padding: '0.62rem 1.25rem', fontSize: '0.88rem' }}>
              Start a Project
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <button
            type="button"
            className="mobile-toggle"
            onClick={toggleMobile}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <nav
        className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}
        aria-label="Mobile Navigation"
      >
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            onClick={closeMobile}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            {item.label}
          </NavLink>
        ))}
        <Link
          to="/contact"
          onClick={closeMobile}
          className="btn btn-primary"
          style={{ marginTop: '0.5rem' }}
        >
          Start a Project
          <ArrowUpRight size={16} />
        </Link>
      </nav>
    </div>
  );
}
