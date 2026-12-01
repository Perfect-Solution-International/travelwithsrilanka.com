'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ClockIcon, SparkleIcon } from '@/components/Icons';

function renderFormattedContent(text) {
  const blocks = String(text || '').split(/\n\n+/);
  return blocks.map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith('## ')) {
      return (
        <h2
          key={idx}
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.45rem',
            fontWeight: 700,
            color: 'var(--text-primary)',
            marginTop: '28px',
            marginBottom: '12px',
          }}
        >
          {trimmed.slice(3)}
        </h2>
      );
    }

    if (trimmed.startsWith('### ')) {
      return (
        <h3
          key={idx}
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.18rem',
            fontWeight: 700,
            color: '#34d399',
            marginTop: '22px',
            marginBottom: '8px',
          }}
        >
          {trimmed.slice(4)}
        </h3>
      );
    }

    const lines = trimmed.split('\n');
    if (lines.every((l) => l.trim().startsWith('- '))) {
      return (
        <ul
          key={idx}
          style={{
            paddingLeft: '20px',
            marginBottom: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
          }}
        >
          {lines.map((l, i) => (
            <li key={i}>{l.trim().slice(2).replace(/\*\*/g, '')}</li>
          ))}
        </ul>
      );
    }

    return (
      <p
        key={idx}
        style={{
          color: 'var(--text-secondary)',
          fontSize: '1.02rem',
          lineHeight: 1.8,
          marginBottom: '16px',
        }}
      >
        {trimmed.replace(/\*\*/g, '')}
      </p>
    );
  });
}

export default function BlogArticlePage() {
  const params = useParams();
  const slug = params?.slug;
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    fetch(`/api/blogs?slug=${encodeURIComponent(slug)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.blog) {
          setPost(data.blog);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [slug]);

  return (
    <main>
      <Navbar />

      <section className="section-container" style={{ paddingTop: '130px', paddingBottom: '70px' }}>
        <div className="container" style={{ maxWidth: '860px' }}>
          <Link
            href="/blog"
            className="glass-pill"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              marginBottom: '24px',
              textDecoration: 'none',
              color: 'var(--text-secondary)',
              fontSize: '0.85rem',
            }}
          >
            ← Back to Travel Blog
          </Link>

          {loading ? (
            <div className="glass-card" style={{ padding: '60px 24px', textAlign: 'center', color: 'var(--text-secondary)' }}>
              Loading article...
            </div>
          ) : !post ? (
            <div className="glass-card" style={{ padding: '60px 24px', textAlign: 'center' }}>
              <h1 style={{ fontFamily: 'var(--font-heading)', marginBottom: '12px' }}>Article Not Found</h1>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
                This travel guide may have been moved or unpublished.
              </p>
              <Link href="/blog" className="btn-solid-primary">
                Browse All Articles
              </Link>
            </div>
          ) : (
            <article className="glass-card" style={{ overflow: 'hidden' }}>
              <div style={{ position: 'relative', maxHeight: '420px', overflow: 'hidden' }}>
                <img
                  src={post.coverImage || '/images/ella-nine-arch.webp'}
                  alt={post.title}
                  fetchPriority="high"
                  decoding="async"
                  style={{ width: '100%', height: '380px', objectFit: 'cover' }}
                />
              </div>

              <div style={{ padding: '34px 30px' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <span className="glass-pill" style={{ fontSize: '0.78rem', fontWeight: 700, color: '#34d399' }}>
                    {post.category}
                  </span>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </span>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <ClockIcon size={14} color="var(--brand-cyan-accent)" />
                    {post.readTime}
                  </span>
                </div>

                <h1
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(1.7rem, 3vw, 2.35rem)',
                    fontWeight: 800,
                    lineHeight: 1.25,
                    marginBottom: '14px',
                  }}
                >
                  {post.title}
                </h1>

                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '28px' }}>
                  By <strong style={{ color: 'var(--text-primary)' }}>{post.author || 'Hobby & Tours Editorial'}</strong>
                </p>

                <div>{renderFormattedContent(post.content)}</div>

                <div
                  className="glass-panel"
                  style={{
                    marginTop: '36px',
                    padding: '24px',
                    borderRadius: '16px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                  }}
                >
                  <div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', fontWeight: 700, color: '#34d399', marginBottom: '4px' }}>
                      <SparkleIcon size={14} color="#34d399" />
                      <span>INSPIRED TO VISIT?</span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', marginBottom: '4px' }}>
                      Let us craft your private Sri Lanka itinerary
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      Private luxury vehicles, handpicked villas &amp; local chauffeur-guides.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn-solid-primary"
                    onClick={() => {
                      window.dispatchEvent(
                        new CustomEvent('open-quick-book', {
                          detail: { package: `Custom Tour (${post.title})` },
                        })
                      );
                    }}
                  >
                    Plan This Trip
                  </button>
                </div>
              </div>
            </article>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
