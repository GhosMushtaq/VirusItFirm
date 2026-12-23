import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Code2,
  Smartphone,
  Palette,
  Cloud,
  BrainCircuit,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { WatercolorBackdrop } from '../components/WatercolorBackdrop';
import { PageTransition } from '../components/PageTransition';
import { useSeoController } from '../controllers/useSeoController';
import {
  companyInfo,
  companyStats,
  testimonials,
  techStack,
} from '../data/companyData';
import { servicesList } from '../data/servicesData';
import { portfolioProjects } from '../data/portfolioData';

const serviceIcons = {
  'web-development': Code2,
  'mobile-apps': Smartphone,
  'ui-ux-design': Palette,
  'cloud-devops': Cloud,
  'ai-automation': BrainCircuit,
  cybersecurity: ShieldCheck,
};

export function HomePage() {
  useSeoController({
    title: 'Home — Custom Web, Mobile & AI Engineering',
    description: companyInfo.shortBio,
    path: '/',
  });

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="hero watercolor-shell page-banner">
        <img src="/images/bg-desk.jpg" alt="" className="page-banner-bg" aria-hidden="true" />
        <div className="page-banner-scrim" aria-hidden="true" />
        <WatercolorBackdrop variant="hero" />
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">
              <Sparkles size={14} />
              Virus Software House · Lahore, PK
            </span>
            <h1>
              Software Built to <span className="gradient-text">Last in Production</span>{' '}
              — Not Just Look Good in Demos.
            </h1>
            <p className="hero-lead">
              {companyInfo.shortBio} Our team designs and ships clean React
              websites, mobile apps, and cloud backends for businesses that value
              straightforward engineering.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Start Your Project
                <ArrowRight size={17} />
              </Link>
              <Link to="/portfolio" className="btn btn-secondary">
                Explore Our Work
              </Link>
            </div>
            <div className="tag-row">
              {['Web & SaaS', 'iOS & Android', 'Cloud DevOps', 'AI Engineering'].map(
                (item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="hero-media">
            <img
              src="/images/hero-studio.jpg"
              alt="Virus Software House 3D digital architecture visual"
              loading="eager"
            />
            <div className="hero-badge-float">
              <div>
                <strong style={{ display: 'block', fontSize: '0.95rem' }}>
                  Shipping Since 2021
                </strong>
                <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                  48+ Web, Mobile &amp; Cloud Launches
                </span>
              </div>
              <Link
                to="/services"
                style={{
                  color: 'var(--brand-indigo)',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                }}
              >
                Services →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Bar */}
      <section className="section-sm">
        <div className="container">
          <div className="grid-4">
            {companyStats.map((stat) => (
              <div key={stat.label} className="card card-has-bg">
                <img src={stat.bgImage} alt="" className="card-bg-img" aria-hidden="true" />
                <div className="card-bg-scrim" aria-hidden="true" />
                <div className="card-inner">
                  <div
                    style={{
                      fontSize: '2.1rem',
                      fontWeight: 800,
                      fontFamily: 'var(--font-display)',
                      color: 'var(--brand-indigo)',
                      marginBottom: '0.3rem',
                    }}
                  >
                    {stat.value}
                  </div>
                  <div style={{ fontWeight: 700, marginBottom: '0.25rem' }}>
                    {stat.label}
                  </div>
                  <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                    {stat.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="section watercolor-shell">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">What We Build</span>
            <h2>Full-Cycle IT & Software Services</h2>
            <p>
              Every engagement pairs senior full-stack engineering with
              editorial UI/UX craft and technical SEO built in from day one.
            </p>
          </div>

          <div className="grid-3">
            {servicesList.slice(0, 3).map((service) => {
              const Icon = serviceIcons[service.id] || Code2;
              return (
                <article key={service.id} className="card">
                  <div className="service-thumb-wrap">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="service-thumb-img"
                      loading="lazy"
                    />
                    <span className="service-thumb-badge">{service.timeline}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.65rem' }}>
                    <div className="icon-box" style={{ marginBottom: 0, width: '40px', height: '40px' }}>
                      <Icon size={20} />
                    </div>
                    <h3 style={{ fontSize: '1.22rem' }}>
                      {service.title}
                    </h3>
                  </div>
                  <p style={{ marginBottom: '1.15rem', fontSize: '0.94rem' }}>
                    {service.shortDesc}
                  </p>
                  <ul
                    style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: '0 0 1.35rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.45rem',
                    }}
                  >
                    {service.deliverables.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          fontSize: '0.86rem',
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        <CheckCircle2 size={15} color="#0d9488" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/services"
                    style={{
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      color: 'var(--brand-indigo)',
                    }}
                  >
                    Explore service details →
                  </Link>
                </article>
              );
            })}
          </div>

          <div style={{ marginTop: '2.25rem', textAlign: 'center' }}>
            <Link to="/services" className="btn btn-secondary">
              View All 6 IT Services
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Portfolio */}
      <section className="section-sm">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Selected Work</span>
            <h2>Proven Results Across Industries</h2>
            <p>
              Explore how Virus Software House helps FinTech, HealthTech, and
              enterprise teams ship faster.
            </p>
          </div>

          <div className="grid-2">
            {portfolioProjects.slice(0, 2).map((project) => (
              <article key={project.id} className="card">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-thumb"
                  loading="lazy"
                />
                <div className="tag-row" style={{ marginBottom: '0.75rem' }}>
                  <span className="tag">{project.category}</span>
                  <span className="tag">{project.year}</span>
                </div>
                <h3 style={{ fontSize: '1.35rem', marginBottom: '0.55rem' }}>
                  {project.title}
                </h3>
                <p style={{ marginBottom: '1.1rem', fontSize: '0.95rem' }}>
                  {project.summary}
                </p>
                <div className="tag-row" style={{ marginBottom: '1.1rem' }}>
                  {project.metrics.map((m) => (
                    <span
                      key={m}
                      className="tag"
                      style={{
                        background: 'rgba(13, 148, 136, 0.1)',
                        color: 'var(--brand-teal)',
                      }}
                    >
                      {m}
                    </span>
                  ))}
                </div>
                <Link
                  to="/portfolio"
                  style={{
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    color: 'var(--brand-indigo)',
                  }}
                >
                  Read full case study →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials & Tech Stack */}
      <section className="section watercolor-shell">
        <WatercolorBackdrop />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header">
            <span className="eyebrow">Client Voices</span>
            <h2>Trusted by Product Leaders</h2>
          </div>

          <div className="grid-3" style={{ marginBottom: '3.5rem' }}>
            {testimonials.map((t) => (
              <blockquote
                key={t.author}
                className="card card-has-bg"
                style={{ margin: 0 }}
              >
                <img src={t.bgImage} alt="" className="card-bg-img" aria-hidden="true" />
                <div className="card-bg-scrim" aria-hidden="true" />
                <div
                  className="card-inner"
                  style={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <p style={{ fontSize: '0.96rem', marginBottom: '1.25rem', color: 'var(--ink-primary)' }}>
                    “{t.quote}”
                  </p>
                  <footer>
                    <strong style={{ display: 'block', fontSize: '0.95rem' }}>
                      {t.author}
                    </strong>
                    <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                      {t.role}
                    </span>
                  </footer>
                </div>
              </blockquote>
            ))}
          </div>

          <div className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1.2rem' }}>
              Core Technologies We Master
            </h3>
            <div className="tag-row" style={{ justifyContent: 'center' }}>
              {techStack.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section-sm">
        <div className="container">
          <div
            className="card"
            style={{
              background: 'linear-gradient(135deg, #312e81 0%, #4338ca 55%, #0d9488 100%)',
              color: '#ffffff',
              padding: '3.25rem 2.5rem',
              textAlign: 'center',
              border: 'none',
            }}
          >
            <h2 style={{ color: '#ffffff', fontSize: 'clamp(1.75rem, 3vw, 2.4rem)', marginBottom: '0.85rem' }}>
              Ready to Build Your Next Digital Flagship?
            </h2>
            <p style={{ color: '#e2e8f0', maxWidth: '600px', margin: '0 auto 1.85rem' }}>
              Book a free 30-minute technical discovery call with our architects
              at Virus Software House.
            </p>
            <Link
              to="/contact"
              className="btn"
              style={{ background: '#ffffff', color: '#0f172a' }}
            >
              Get a Free Proposal
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
