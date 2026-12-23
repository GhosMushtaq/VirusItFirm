import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { companyInfo } from '../data/companyData';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-link" style={{ marginBottom: '1rem' }}>
              <img
                src={companyInfo.logo}
                alt="Virus Software House Logo"
                className="brand-logo-img"
                width="40"
                height="40"
              />
              <div>
                <span className="brand-name" style={{ color: '#fff' }}>
                  {companyInfo.fullName}
                </span>
                <span className="brand-tag" style={{ color: '#2dd4bf' }}>
                  {companyInfo.category}
                </span>
              </div>
            </Link>
            <p style={{ maxWidth: '340px', marginTop: '0.75rem' }}>
              {companyInfo.shortBio}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginTop: '1.25rem' }}>
              {companyInfo.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: '0.4rem 0.85rem',
                    borderRadius: '999px',
                    border: '1px solid rgba(255,255,255,0.16)',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: '#e2e8f0',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                  }}
                >
                  {s.name}
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4>Company</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/insights">Tech Insights</Link></li>
              <li><Link to="/careers">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4>IT Services</h4>
            <ul className="footer-links">
              <li><Link to="/services">Custom Web Development</Link></li>
              <li><Link to="/services">Mobile App Engineering</Link></li>
              <li><Link to="/services">UI/UX & Brand Systems</Link></li>
              <li><Link to="/services">Cloud & DevOps</Link></li>
              <li><Link to="/services">AI & Data Engineering</Link></li>
            </ul>
          </div>

          <div>
            <h4>Get in Touch</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <Mail size={15} color="#2dd4bf" />
                <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                <Phone size={15} color="#2dd4bf" />
                <a href={`tel:${companyInfo.phone.replace(/\s+/g, '')}`}>
                  {companyInfo.phone}
                </a>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                <MapPin size={16} color="#2dd4bf" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{companyInfo.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {companyInfo.fullName}. All rights reserved.
          </span>
          <span>
            <Link to="/contact">Privacy & Terms</Link> · Built with Clean React Architecture
          </span>
        </div>
      </div>
    </footer>
  );
}
