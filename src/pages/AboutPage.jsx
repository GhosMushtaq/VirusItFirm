import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Compass } from 'lucide-react';
import { WatercolorBackdrop } from '../components/WatercolorBackdrop';
import { PageTransition } from '../components/PageTransition';
import { useSeoController } from '../controllers/useSeoController';
import {
  companyInfo,
  coreValues,
  leadershipTeam,
  companyStats,
} from '../data/companyData';

export function AboutPage() {
  useSeoController({
    title: 'About Us — Our Story, Mission & Leadership',
    description:
      'Learn about Virus Software House, our engineering values, leadership team, and how we craft resilient web, mobile, and AI software.',
    path: '/about',
  });

  return (
    <PageTransition>
      {/* Hero */}
      <section className="section watercolor-shell page-banner">
        <img src="/images/about-team.jpg" alt="" className="page-banner-bg" aria-hidden="true" />
        <div className="page-banner-scrim" aria-hidden="true" />
        <WatercolorBackdrop variant="hero" />
        <div className="container grid-2" style={{ alignItems: 'center', position: 'relative', zIndex: 1 }}>
          <div>
            <span className="eyebrow">About {companyInfo.fullName}</span>
            <h1 style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)', marginBottom: '1.15rem' }}>
              A Small Studio That{' '}
              <span className="gradient-text">Actually Ships Clean Code.</span>
            </h1>
            <p style={{ fontSize: '1.08rem', marginBottom: '1.25rem' }}>
              Virus Software House started in 2021 in Gulberg III, Lahore as a
              four-person React and Node team. Today we are 24 engineers,
              designers, and QA specialists building long-term products for
              local and international clients.
            </p>
            <p style={{ marginBottom: '1.75rem' }}>
              We kept the name &ldquo;Virus&rdquo; as a nod to fast adaptation
              and resilience—writing software that holds up when traffic grows
              and requirements change.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/services" className="btn btn-primary">
                Explore Our Services
                <ArrowRight size={16} />
              </Link>
              <Link to="/careers" className="btn btn-secondary">
                Join Our Team
              </Link>
            </div>
          </div>

          <div className="hero-media">
            <img
              src="/images/about-team.jpg"
              alt="Virus Software House engineering and UI/UX team collaborating"
              style={{ height: '400px' }}
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-sm">
        <div className="container grid-2">
          <div className="card card-watercolor">
            <div className="icon-box">
              <Target size={24} />
            </div>
            <h2 style={{ fontSize: '1.45rem', marginBottom: '0.65rem' }}>
              Our Mission
            </h2>
            <p>
              To empower ambitious organizations with clean, high-contrast,
              SEO-ready software platforms engineered through transparent agile
              collaboration and separated, maintainable architectures.
            </p>
          </div>
          <div className="card card-watercolor">
            <div className="icon-box">
              <Compass size={24} />
            </div>
            <h2 style={{ fontSize: '1.45rem', marginBottom: '0.65rem' }}>
              Our Vision
            </h2>
            <p>
              To become South Asia’s most trusted product engineering studio—known
              globally for pairing artistic digital craft with zero-downtime
              cloud reliability.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">How We Work</span>
            <h2>Principles Behind Every Commit</h2>
          </div>
          <div className="grid-2">
            {coreValues.map((val) => (
              <div key={val.title} className="card card-has-bg">
                <img src={val.bgImage} alt="" className="card-bg-img" aria-hidden="true" />
                <div className="card-bg-scrim" aria-hidden="true" />
                <div className="card-inner">
                  <h3 style={{ fontSize: '1.22rem', marginBottom: '0.55rem' }}>
                    {val.title}
                  </h3>
                  <p style={{ fontSize: '0.95rem' }}>{val.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="section-sm watercolor-shell">
        <WatercolorBackdrop />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header">
            <span className="eyebrow">Leadership</span>
            <h2>Meet the Minds Leading Virus</h2>
          </div>
          <div className="grid-4">
            {leadershipTeam.map((member) => (
              <div key={member.name} className="card card-has-bg">
                <img src={member.bgImage} alt="" className="card-bg-img" aria-hidden="true" />
                <div className="card-bg-scrim" aria-hidden="true" />
                <div className="card-inner">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="team-avatar"
                    loading="lazy"
                  />
                  <h3 style={{ fontSize: '1.12rem', marginBottom: '0.2rem' }}>
                    {member.name}
                  </h3>
                  <div
                    style={{
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      color: 'var(--brand-indigo)',
                      marginBottom: '0.25rem',
                    }}
                  >
                    {member.role}
                  </div>
                  <div
                    style={{
                      fontSize: '0.78rem',
                      color: 'var(--ink-muted)',
                      marginBottom: '0.65rem',
                    }}
                  >
                    {member.experience}
                  </div>
                  <p style={{ fontSize: '0.88rem' }}>{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="section-sm">
        <div className="container grid-4">
          {companyStats.map((s) => (
            <div key={s.label} className="card" style={{ textAlign: 'center' }}>
              <div
                style={{
                  fontSize: '1.9rem',
                  fontWeight: 800,
                  color: 'var(--brand-indigo)',
                  fontFamily: 'var(--font-display)',
                }}
              >
                {s.value}
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
