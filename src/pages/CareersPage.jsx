import React, { useState } from 'react';
import { Briefcase, MapPin, CheckCircle2, X } from 'lucide-react';
import { WatercolorBackdrop } from '../components/WatercolorBackdrop';
import { PageTransition } from '../components/PageTransition';
import { useSeoController } from '../controllers/useSeoController';
import { openPositions } from '../data/blogData';

const perks = [
  'Flexible hybrid & remote-friendly engineering sprints',
  'Annual learning & certification stipend',
  'Modern hardware, ergonomic studio & health coverage',
  'Direct mentorship from senior cloud & AI architects',
];

export function CareersPage() {
  useSeoController({
    title: 'Careers — Join Virus Software House',
    description:
      'Explore open engineering, UI/UX design, DevOps, and AI roles at Virus Software House.',
    path: '/careers',
  });

  const [applyingRole, setApplyingRole] = useState(null);
  const [applied, setApplied] = useState(false);

  const handleApplySubmit = (e) => {
    e.preventDefault();
    setApplied(true);
  };

  return (
    <PageTransition>
      <section className="section watercolor-shell page-banner">
        <img src="/images/about-team.jpg" alt="" className="page-banner-bg" aria-hidden="true" />
        <div className="page-banner-scrim" aria-hidden="true" />
        <WatercolorBackdrop variant="hero" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header">
            <span className="eyebrow">
              <Briefcase size={14} />
              Careers at Virus
            </span>
            <h1 style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)', marginBottom: '1rem' }}>
              Build Software You Are{' '}
              <span className="gradient-text">Proud to Sign.</span>
            </h1>
            <p>
              We hire curious engineers, thoughtful designers, and pragmatic
              problem-solvers who care deeply about clean code and user craft.
            </p>
          </div>

          {/* Perks */}
          <div className="card" style={{ marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>
              Life at Virus Software House
            </h2>
            <div className="grid-2">
              {perks.map((perk) => (
                <div
                  key={perk}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.95rem' }}
                >
                  <CheckCircle2 size={17} color="#0d9488" style={{ flexShrink: 0 }} />
                  <span>{perk}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Open Roles */}
          <h2 style={{ fontSize: '1.6rem', marginBottom: '1.5rem' }}>
            Open Positions ({openPositions.length})
          </h2>
          <div className="grid-2">
            {openPositions.map((role) => (
              <article key={role.id} className="card card-has-bg">
                <img src={role.bgImage} alt="" className="card-bg-img" aria-hidden="true" />
                <div className="card-bg-scrim" aria-hidden="true" />
                <div className="card-inner">
                  <div className="tag-row" style={{ marginBottom: '0.75rem' }}>
                    <span className="tag">{role.department}</span>
                    <span className="tag">{role.experience}</span>
                  </div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
                    {role.title}
                  </h3>
                  <p
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.86rem',
                      color: 'var(--ink-muted)',
                      marginBottom: '0.85rem',
                    }}
                  >
                    <MapPin size={14} />
                    {role.type}
                  </p>
                  <p style={{ fontSize: '0.94rem', marginBottom: '1.25rem' }}>
                    {role.summary}
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    style={{ padding: '0.65rem 1.25rem', fontSize: '0.88rem' }}
                    onClick={() => {
                      setApplyingRole(role);
                      setApplied(false);
                    }}
                  >
                    Apply Now
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Apply Modal */}
      {applyingRole && (
        <div
          className="modal-backdrop"
          onClick={() => setApplyingRole(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setApplyingRole(null)}
              aria-label="Close application modal"
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                background: 'var(--bg-subtle)',
                border: 'none',
                borderRadius: '999px',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={18} />
            </button>

            <h2 style={{ fontSize: '1.45rem', marginBottom: '0.4rem' }}>
              Apply: {applyingRole.title}
            </h2>
            <p style={{ marginBottom: '1.35rem', fontSize: '0.92rem' }}>
              {applyingRole.type} · {applyingRole.experience}
            </p>

            {applied ? (
              <div
                style={{
                  padding: '1.5rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(13, 148, 136, 0.1)',
                  color: 'var(--brand-teal)',
                }}
              >
                <strong>Application Received!</strong>
                <p style={{ marginTop: '0.4rem', color: 'var(--ink-primary)' }}>
                  Thank you for applying to Virus Software House. Our talent
                  team will review your profile and reach out within 3 business
                  days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit}>
                <div className="form-group">
                  <label className="form-label" htmlFor="apply-name">
                    Full Name
                  </label>
                  <input id="apply-name" className="form-input" required placeholder="e.g. Ali Hassan" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="apply-email">
                    Email Address
                  </label>
                  <input id="apply-email" type="email" className="form-input" required placeholder="you@example.com" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="apply-link">
                    Portfolio / GitHub / LinkedIn URL
                  </label>
                  <input id="apply-link" type="url" className="form-input" required placeholder="https://github.com/..." />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Submit Application
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </PageTransition>
  );
}
