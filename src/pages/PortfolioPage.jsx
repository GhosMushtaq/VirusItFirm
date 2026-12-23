import React from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { WatercolorBackdrop } from '../components/WatercolorBackdrop';
import { PageTransition } from '../components/PageTransition';
import { useSeoController } from '../controllers/useSeoController';
import { usePortfolioController } from '../controllers/usePortfolioController';

export function PortfolioPage() {
  useSeoController({
    title: 'Portfolio — Case Studies & Shipped Products',
    description:
      'Browse Virus Software House case studies across Web, Mobile, Cloud, and AI engineering.',
    path: '/portfolio',
  });

  const {
    categories,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    filteredProjects,
    selectedProject,
    openProject,
    closeProject,
  } = usePortfolioController();

  return (
    <PageTransition>
      <section className="section watercolor-shell page-banner">
        <img src="/images/portfolio-fintech.jpg" alt="" className="page-banner-bg" aria-hidden="true" />
        <div className="page-banner-scrim" aria-hidden="true" />
        <WatercolorBackdrop variant="hero" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header">
            <span className="eyebrow">Our Portfolio</span>
            <h1 style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)', marginBottom: '1rem' }}>
              Products Engineered for{' '}
              <span className="gradient-text">Measurable Growth.</span>
            </h1>
            <p>
              Filter our recent client launches by discipline or technology stack
              to inspect architecture decisions and real business outcomes.
            </p>
          </div>

          {/* Filter & Search Bar */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              marginBottom: '2.25rem',
            }}
          >
            <div className="filter-tabs" style={{ marginBottom: 0 }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div style={{ position: 'relative', minWidth: '260px', flex: '0 1 320px' }}>
              <Search
                size={17}
                style={{
                  position: 'absolute',
                  left: '0.9rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--ink-muted)',
                }}
              />
              <input
                type="search"
                className="form-input"
                placeholder="Search project, client, or tech..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ paddingLeft: '2.5rem' }}
                aria-label="Search portfolio projects"
              />
            </div>
          </div>

          {/* Projects Grid */}
          {filteredProjects.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
              <h3>No matching projects found</h3>
              <p style={{ marginTop: '0.5rem' }}>
                Try clearing your search or switching back to &ldquo;All&rdquo;.
              </p>
            </div>
          ) : (
            <div className="grid-3">
              {filteredProjects.map((project) => (
                <article key={project.id} className="card card-watercolor">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-thumb"
                    loading="lazy"
                  />
                  <div className="tag-row" style={{ marginBottom: '0.75rem' }}>
                    <span className="tag">{project.category}</span>
                    <span className="tag">{project.client}</span>
                  </div>
                  <h2 style={{ fontSize: '1.22rem', marginBottom: '0.55rem' }}>
                    {project.title}
                  </h2>
                  <p style={{ fontSize: '0.92rem', marginBottom: '1rem' }}>
                    {project.summary}
                  </p>
                  <div className="tag-row" style={{ marginBottom: '1.2rem' }}>
                    {project.tech.slice(0, 3).map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => openProject(project)}
                    className="btn btn-secondary"
                    style={{ width: '100%', padding: '0.65rem 1rem', fontSize: '0.88rem' }}
                  >
                    Inspect Case Study
                    <ArrowUpRight size={15} />
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          onClick={closeProject}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={closeProject}
              aria-label="Close case study modal"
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

            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              style={{
                width: '100%',
                height: '240px',
                objectFit: 'cover',
                borderRadius: 'var(--radius-md)',
                marginBottom: '1.25rem',
              }}
            />

            <div className="tag-row" style={{ marginBottom: '0.65rem' }}>
              <span className="tag">{selectedProject.category}</span>
              <span className="tag">{selectedProject.client}</span>
              <span className="tag">{selectedProject.year}</span>
            </div>

            <h2 id="project-modal-title" style={{ fontSize: '1.6rem', marginBottom: '1rem' }}>
              {selectedProject.title}
            </h2>

            <div style={{ display: 'grid', gap: '1rem', marginBottom: '1.35rem' }}>
              <div>
                <h3 style={{ fontSize: '1rem', marginBottom: '0.3rem' }}>
                  The Challenge
                </h3>
                <p style={{ fontSize: '0.94rem' }}>{selectedProject.challenge}</p>
              </div>
              <div>
                <h3 style={{ fontSize: '1rem', marginBottom: '0.3rem' }}>
                  Our Solution
                </h3>
                <p style={{ fontSize: '0.94rem' }}>{selectedProject.solution}</p>
              </div>
            </div>

            <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>
              Key Outcomes
            </h3>
            <div className="tag-row" style={{ marginBottom: '1.25rem' }}>
              {selectedProject.metrics.map((m) => (
                <span
                  key={m}
                  className="tag"
                  style={{
                    background: 'rgba(13, 148, 136, 0.12)',
                    color: 'var(--brand-teal)',
                  }}
                >
                  {m}
                </span>
              ))}
            </div>

            <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>
              Technology Stack
            </h3>
            <div className="tag-row" style={{ marginBottom: '1.5rem' }}>
              {selectedProject.tech.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>

            <Link to="/contact" className="btn btn-primary" onClick={closeProject}>
              Build Something Similar
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </PageTransition>
  );
}
