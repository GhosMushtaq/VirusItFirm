import React from 'react';
import { Link } from 'react-router-dom';
import {
  Code2,
  Smartphone,
  Palette,
  Cloud,
  BrainCircuit,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { WatercolorBackdrop } from '../components/WatercolorBackdrop';
import { PageTransition } from '../components/PageTransition';
import { useSeoController } from '../controllers/useSeoController';
import { servicesList, processSteps } from '../data/servicesData';

const iconsMap = {
  'web-development': Code2,
  'mobile-apps': Smartphone,
  'ui-ux-design': Palette,
  'cloud-devops': Cloud,
  'ai-automation': BrainCircuit,
  cybersecurity: ShieldCheck,
};

export function ServicesPage() {
  useSeoController({
    title: 'IT Services — Web, Mobile, Cloud, UI/UX & AI',
    description:
      'Explore Virus Software House services: custom web development, mobile apps, UI/UX design, cloud DevOps, AI engineering, and cybersecurity audits.',
    path: '/services',
  });

  return (
    <PageTransition>
      <section className="section watercolor-shell page-banner">
        <img src="/images/bg-desk.jpg" alt="" className="page-banner-bg" aria-hidden="true" />
        <div className="page-banner-scrim" aria-hidden="true" />
        <WatercolorBackdrop variant="hero" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header">
            <span className="eyebrow">Our Capabilities</span>
            <h1 style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)', marginBottom: '1rem' }}>
              End-to-End <span className="gradient-text">IT Services</span>{' '}
              Built for Velocity.
            </h1>
            <p>
              Whether you are launching a greenfield SaaS product or modernizing
              enterprise infrastructure, our dedicated squads deliver predictable,
              high-contrast results.
            </p>
          </div>

          <div className="grid-2">
            {servicesList.map((service) => {
              const Icon = iconsMap[service.id] || Code2;
              return (
                <article key={service.id} className="card">
                  <div className="service-thumb-wrap" style={{ height: '205px' }}>
                    <img
                      src={service.image}
                      alt={service.title}
                      className="service-thumb-img"
                      loading="lazy"
                    />
                    <span className="service-thumb-badge">
                      <Clock size={12} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                      {service.timeline}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.75rem' }}>
                    <div className="icon-box" style={{ marginBottom: 0, width: '42px', height: '42px' }}>
                      <Icon size={21} />
                    </div>
                    <h2 style={{ fontSize: '1.35rem' }}>
                      {service.title}
                    </h2>
                  </div>

                  <p style={{ marginBottom: '1.2rem', fontSize: '0.95rem' }}>
                    {service.description}
                  </p>

                  <ul
                    style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: '0 0 1.4rem',
                      display: 'grid',
                      gap: '0.5rem',
                    }}
                  >
                    {service.deliverables.map((d) => (
                      <li
                        key={d}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.55rem',
                          fontSize: '0.9rem',
                          color: 'var(--ink-primary)',
                        }}
                      >
                        <CheckCircle2 size={16} color="#0d9488" />
                        {d}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    style={{
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      color: 'var(--brand-indigo)',
                    }}
                  >
                    Request a quote for {service.title} →
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-sm">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Delivery Process</span>
            <h2>How We Take Ideas to Production</h2>
          </div>
          <div className="grid-4">
            {processSteps.map((step) => (
              <div key={step.step} className="card">
                <div
                  style={{
                    fontSize: '1.75rem',
                    fontWeight: 800,
                    fontFamily: 'var(--font-display)',
                    color: 'var(--brand-indigo)',
                    marginBottom: '0.5rem',
                  }}
                >
                  {step.step}
                </div>
                <h3 style={{ fontSize: '1.12rem', marginBottom: '0.5rem' }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.9rem' }}>{step.description}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '3rem', textAlign: 'center' }}>
            <Link to="/contact" className="btn btn-primary">
              Schedule a Discovery Call
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
