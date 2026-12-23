import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { WatercolorBackdrop } from '../components/WatercolorBackdrop';
import { PageTransition } from '../components/PageTransition';
import { useSeoController } from '../controllers/useSeoController';
import { insightsPosts } from '../data/blogData';

export function InsightsPage() {
  useSeoController({
    title: 'Tech Insights — Engineering, SEO & Design Playbooks',
    description:
      'Read engineering articles, React architecture guides, technical SEO checklists, and UI/UX insights from Virus Software House.',
    path: '/insights',
  });

  const [expandedId, setExpandedId] = useState(insightsPosts[0].id);

  return (
    <PageTransition>
      <section className="section watercolor-shell page-banner">
        <img src="/images/bg-coffee.jpg" alt="" className="page-banner-bg" aria-hidden="true" />
        <div className="page-banner-scrim" aria-hidden="true" />
        <WatercolorBackdrop variant="hero" />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header">
            <span className="eyebrow">
              <BookOpen size={14} />
              Virus Insights
            </span>
            <h1 style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)', marginBottom: '1rem' }}>
              Engineering, SEO &{' '}
              <span className="gradient-text">Design Playbooks.</span>
            </h1>
            <p>
              Deep-dives from our architects on React separation of concerns,
              accessibility contrast, and technical SEO for modern web apps.
            </p>
          </div>

          <div style={{ display: 'grid', gap: '1.75rem' }}>
            {insightsPosts.map((post) => {
              const isOpen = expandedId === post.id;
              return (
                <article key={post.id} className="card card-has-bg">
                  <img src={post.bgImage} alt="" className="card-bg-img" aria-hidden="true" />
                  <div className="card-bg-scrim" aria-hidden="true" />
                  <div className="card-inner">
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        gap: '0.75rem',
                        marginBottom: '0.85rem',
                      }}
                    >
                      <span className="tag" style={{ background: 'rgba(67, 56, 202, 0.1)', color: 'var(--brand-indigo)' }}>
                        {post.category}
                      </span>
                      <span className="tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Clock size={12} />
                        {post.readTime}
                      </span>
                      <span style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
                        {post.date}
                      </span>
                    </div>

                    <h2 style={{ fontSize: '1.45rem', marginBottom: '0.65rem' }}>
                      {post.title}
                    </h2>
                    <p style={{ marginBottom: '1.1rem', maxWidth: '820px' }}>
                      {post.excerpt}
                    </p>

                    {isOpen && (
                      <div
                        style={{
                          background: 'rgba(241, 245, 249, 0.85)',
                          borderRadius: 'var(--radius-sm)',
                          padding: '1.25rem',
                          marginBottom: '1.25rem',
                        }}
                      >
                        <h3 style={{ fontSize: '0.98rem', marginBottom: '0.65rem' }}>
                          Key Takeaways
                        </h3>
                        <ul
                          style={{
                            listStyle: 'none',
                            padding: 0,
                            margin: 0,
                            display: 'grid',
                            gap: '0.5rem',
                          }}
                        >
                          {post.highlights.map((h) => (
                            <li
                              key={h}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.55rem',
                                fontSize: '0.92rem',
                              }}
                            >
                              <CheckCircle2 size={15} color="#0d9488" />
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        style={{ padding: '0.55rem 1.15rem', fontSize: '0.86rem' }}
                        onClick={() => setExpandedId(isOpen ? null : post.id)}
                      >
                        {isOpen ? 'Hide Key Takeaways' : 'Read Key Takeaways'}
                      </button>
                      <Link
                        to="/contact"
                        style={{
                          fontWeight: 700,
                          fontSize: '0.88rem',
                          color: 'var(--brand-indigo)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                        }}
                      >
                        Discuss with our team <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
