'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { SparkleIcon, ClockIcon, SearchIcon, ChevronRightIcon } from '@/components/Icons';

export default function BlogPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/api/blogs')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.blogs)) {
          setBlogs(data.blogs);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...Array.from(new Set(blogs.map((b) => b.category).filter(Boolean)))];

  const filtered = blogs.filter((post) => {
    const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      (post.excerpt || '').toLowerCase().includes(q) ||
      (post.category || '').toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <main>
      <Navbar />

      <section className="page-header-hero">
        <div className="container">
          <div className="section-tag glass-pill">
            <SparkleIcon size={14} color="var(--brand-gold)" />
            <span>Ceylon Journal &amp; Travel Stories</span>
          </div>
          <h1 className="page-hero-title">
            Sri Lanka <span className="highlight-green">Travel Blog</span>
          </h1>
          <p className="page-hero-desc">
            Insider destination guides, seasonal wildlife calendars, train route tips, and luxury travel inspiration curated by our local experts.
          </p>
        </div>
      </section>

      <section className="section-container" style={{ paddingTop: '20px' }}>
        <div className="container">
          {/* Filter & Search Bar */}
          <div
            className="glass-card"
            style={{
              padding: '18px 22px',
              marginBottom: '36px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '14px',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={selectedCategory === cat ? 'btn-solid-primary' : 'btn-solid-outline'}
                  style={{ padding: '7px 16px', fontSize: '0.84rem' }}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div style={{ position: 'relative', minWidth: '240px', flex: '0 1 300px' }}>
              <SearchIcon
                size={16}
                color="var(--text-muted)"
                className="search-input-icon"
              />
              <input
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  width: '100%',
                  padding: '9px 14px 9px 36px',
                  borderRadius: 'var(--radius-pill)',
                  background: 'var(--input-bg)',
                  border: '1px solid var(--input-border)',
                  color: 'var(--text-primary)',
                  fontSize: '0.88rem',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          {loading ? (
            <div className="glass-card" style={{ padding: '60px 24px', textAlign: 'center', color: 'var(--text-secondary)' }}>
              Loading travel stories...
            </div>
          ) : filtered.length === 0 ? (
            <div className="glass-card" style={{ padding: '60px 24px', textAlign: 'center', color: 'var(--text-secondary)' }}>
              No articles found matching your filter.
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                gap: '26px',
              }}
            >
              {filtered.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="glass-card"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    textDecoration: 'none',
                    color: 'inherit',
                    transition: 'transform 0.25s var(--ease-spring), border-color 0.25s ease',
                  }}
                >
                  <div style={{ position: 'relative', height: '210px', overflow: 'hidden' }}>
                    <img
                      src={post.coverImage || '/images/ella-nine-arch-card.webp'}
                      alt={post.title}
                      loading="lazy"
                      decoding="async"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <span
                      className="glass-pill"
                      style={{
                        position: 'absolute',
                        top: '14px',
                        left: '14px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        background: 'rgba(6, 14, 24, 0.78)',
                        color: '#34d399',
                      }}
                    >
                      {post.category}
                    </span>
                  </div>

                  <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        fontSize: '0.78rem',
                        color: 'var(--text-muted)',
                        marginBottom: '10px',
                      }}
                    >
                      <span>{new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      <span>·</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <ClockIcon size={13} color="var(--brand-cyan-accent)" />
                        {post.readTime || '4 min read'}
                      </span>
                    </div>

                    <h2
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.22rem',
                        fontWeight: 700,
                        lineHeight: 1.35,
                        marginBottom: '10px',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {post.title}
                    </h2>

                    <p
                      style={{
                        fontSize: '0.9rem',
                        lineHeight: 1.6,
                        color: 'var(--text-secondary)',
                        marginBottom: '18px',
                        flex: 1,
                      }}
                    >
                      {post.excerpt}
                    </p>

                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.88rem',
                        fontWeight: 700,
                        color: '#34d399',
                      }}
                    >
                      <span>Read Full Guide</span>
                      <ChevronRightIcon size={16} color="#34d399" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
