import React from 'react';
import { Mail, Phone, MapPin, Clock, CheckCircle2, Send } from 'lucide-react';
import { WatercolorBackdrop } from '../components/WatercolorBackdrop';
import { PageTransition } from '../components/PageTransition';
import { useSeoController } from '../controllers/useSeoController';
import { useContactController } from '../controllers/useContactController';
import { companyInfo } from '../data/companyData';
import { servicesList } from '../data/servicesData';

export function ContactPage() {
  useSeoController({
    title: 'Contact Us — Start a Project With Virus Software House',
    description:
      'Get in touch with Virus Software House for custom web development, mobile apps, UI/UX design, cloud architecture, and AI consulting.',
    path: '/contact',
  });

  const {
    formData,
    errors,
    submitted,
    handleChange,
    handleSubmit,
    resetSubmission,
  } = useContactController();

  return (
    <PageTransition>
      <section className="section watercolor-shell page-banner">
        <img src="/images/hero-studio.jpg" alt="" className="page-banner-bg" aria-hidden="true" />
        <div className="page-banner-scrim" aria-hidden="true" />
        <WatercolorBackdrop variant="hero" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header">
            <span className="eyebrow">Contact Virus</span>
            <h1 style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)', marginBottom: '1rem' }}>
              Let&apos;s Architect Your{' '}
              <span className="gradient-text">Next Breakthrough.</span>
            </h1>
            <p>
              Share your goals, timeline, and technical requirements. Our
              solution architects respond within one business day.
            </p>
          </div>

          <div className="grid-2" style={{ alignItems: 'start' }}>
            {/* Contact Form */}
            <div className="card">
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                  <div
                    className="icon-box"
                    style={{ margin: '0 auto 1rem', background: 'rgba(13, 148, 136, 0.14)', color: 'var(--brand-teal)' }}
                  >
                    <CheckCircle2 size={28} />
                  </div>
                  <h2 style={{ fontSize: '1.5rem', marginBottom: '0.6rem' }}>
                    Inquiry Sent Successfully!
                  </h2>
                  <p style={{ marginBottom: '1.5rem' }}>
                    Thank you for reaching out to {companyInfo.fullName}. One of
                    our senior engineers will email you shortly to schedule a
                    discovery call.
                  </p>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={resetSubmission}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h2 style={{ fontSize: '1.4rem', marginBottom: '1.25rem' }}>
                    Project Inquiry Form
                  </h2>

                  <div className="form-group">
                    <label className="form-label" htmlFor="name">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      className="form-input"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Hamza Tariq"
                    />
                    {errors.name && <div className="form-error">{errors.name}</div>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="email">
                      Work Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="form-input"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                    />
                    {errors.email && <div className="form-error">{errors.email}</div>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="company">
                      Company / Organization
                    </label>
                    <input
                      id="company"
                      name="company"
                      className="form-input"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Optional"
                    />
                  </div>

                  <div className="grid-2" style={{ gap: '1rem' }}>
                    <div className="form-group">
                      <label className="form-label" htmlFor="service">
                        Service Needed
                      </label>
                      <select
                        id="service"
                        name="service"
                        className="form-select"
                        value={formData.service}
                        onChange={handleChange}
                      >
                        {servicesList.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="budget">
                        Estimated Budget
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        className="form-select"
                        value={formData.budget}
                        onChange={handleChange}
                      >
                        <option value="$2k – $5k">$2k – $5k</option>
                        <option value="$5k – $15k">$5k – $15k</option>
                        <option value="$15k – $50k">$15k – $50k</option>
                        <option value="$50k+">$50k+</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="message">
                      Project Brief *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      className="form-textarea"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your goals, target launch date, and key features..."
                    />
                    {errors.message && <div className="form-error">{errors.message}</div>}
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Send Inquiry
                    <Send size={16} />
                  </button>
                </form>
              )}
            </div>

            {/* Direct Contact Details */}
            <div style={{ display: 'grid', gap: '1.25rem' }}>
              <div className="card card-watercolor">
                <h2 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>
                  Direct Contact Details
                </h2>
                <div style={{ display: 'grid', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <div className="icon-box" style={{ marginBottom: 0, width: '42px', height: '42px' }}>
                      <Mail size={19} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>Email</div>
                      <a href={`mailto:${companyInfo.email}`} style={{ fontWeight: 700 }}>
                        {companyInfo.email}
                      </a>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <div className="icon-box" style={{ marginBottom: 0, width: '42px', height: '42px' }}>
                      <Phone size={19} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>Phone</div>
                      <a href={`tel:${companyInfo.phone.replace(/\s+/g, '')}`} style={{ fontWeight: 700 }}>
                        {companyInfo.phone}
                      </a>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <div className="icon-box" style={{ marginBottom: 0, width: '42px', height: '42px' }}>
                      <MapPin size={19} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>Studio</div>
                      <strong style={{ fontSize: '0.94rem' }}>{companyInfo.location}</strong>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <div className="icon-box" style={{ marginBottom: 0, width: '42px', height: '42px' }}>
                      <Clock size={19} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>Office Hours</div>
                      <strong style={{ fontSize: '0.94rem' }}>{companyInfo.hours}</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.75rem' }}>
                  Connect on Social Media
                </h3>
                <p style={{ fontSize: '0.92rem', marginBottom: '1rem' }}>
                  Follow {companyInfo.fullName} for product launches, engineering
                  tips, and studio updates.
                </p>
                <div className="tag-row">
                  {companyInfo.socials.map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tag"
                      style={{
                        background: 'rgba(67, 56, 202, 0.08)',
                        color: 'var(--brand-indigo)',
                      }}
                    >
                      {s.name}: {s.handle}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
