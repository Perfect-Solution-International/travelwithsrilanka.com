'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { SparkleIcon, PinIcon, CloseIcon } from '@/components/Icons';
import { getReelEmbedInfo } from '@/lib/mediaUtils';

export default function GalleryPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all | photo | reel
  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    fetch('/api/gallery')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.items)) {
          setItems(data.items);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = items.filter((item) => filter === 'all' || item.type === filter);

  return (
    <main>
      <Navbar />

      <section className="page-header-hero">
        <div className="container">
          <div className="section-tag glass-pill">
            <SparkleIcon size={14} color="var(--brand-gold)" />
            <span>Visual Journeys Across Ceylon</span>
          </div>
          <h1 className="page-hero-title">
            Photos &amp; <span className="highlight-green">Travel Reels</span>
          </h1>
          <p className="page-hero-desc">
            Real moments captured by our travelers and chauffeur-guides across ancient citadels, misty tea hills, and wild safaris.
          </p>
        </div>
      </section>

      <section className="section-container" style={{ paddingTop: '10px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '34px', flexWrap: 'wrap' }}>
            {[
              { id: 'all', label: `All Moments (${items.length})` },
              { id: 'photo', label: `Photos (${items.filter((i) => i.type === 'photo').length})` },
              { id: 'reel', label: `Reels (${items.filter((i) => i.type === 'reel').length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={filter === tab.id ? 'btn-solid-primary' : 'btn-solid-outline'}
                style={{ padding: '9px 20px', fontSize: '0.88rem' }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="glass-card" style={{ padding: '60px 24px', textAlign: 'center', color: 'var(--text-secondary)' }}>
              Loading gallery...
            </div>
          ) : filtered.length === 0 ? (
            <div className="glass-card" style={{ padding: '60px 24px', textAlign: 'center', color: 'var(--text-secondary)' }}>
              No photos or reels added yet.
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
                gap: '24px',
              }}
            >
              {filtered.map((item) => {
                const reelInfo = item.type === 'reel' ? getReelEmbedInfo(item.mediaUrl) : null;

                return (
                  <div
                    key={item.id}
                    className="glass-card"
                    style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                  >
                    {item.type === 'photo' ? (
                      <div
                        style={{ position: 'relative', height: '250px', overflow: 'hidden', cursor: 'pointer' }}
                        onClick={() => setLightboxItem(item)}
                      >
                        <img
                          src={item.mediaUrl}
                          alt={item.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.35s ease' }}
                        />
                      </div>
                    ) : (
                      <div style={{ position: 'relative', aspectRatio: '9 / 14', maxHeight: '420px', background: '#040a12' }}>
                        {reelInfo.kind === 'video' ? (
                          <video
                            src={reelInfo.src}
                            controls
                            playsInline
                            preload="metadata"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        ) : reelInfo.kind === 'iframe' ? (
                          <iframe
                            src={reelInfo.src}
                            title={item.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            style={{ width: '100%', height: '100%', border: 'none' }}
                          />
                        ) : (
                          <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', textAlign: 'center' }}>
                            <a href={reelInfo.src} target="_blank" rel="noopener noreferrer" className="btn-solid-primary">
                              Watch Reel
                            </a>
                          </div>
                        )}
                        <span
                          className="glass-pill"
                          style={{
                            position: 'absolute',
                            top: '12px',
                            right: '12px',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            background: 'rgba(6, 14, 24, 0.82)',
                            color: '#34d399',
                            pointerEvents: 'none',
                          }}
                        >
                          REEL
                        </span>
                      </div>
                    )}

                    <div style={{ padding: '18px 20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: '#34d399', marginBottom: '6px' }}>
                        <PinIcon size={13} color="#34d399" />
                        <span>{item.location || 'Sri Lanka'}</span>
                      </div>
                      <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.08rem', fontWeight: 700, marginBottom: '6px' }}>
                        {item.title}
                      </h3>
                      {item.caption && (
                        <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                          {item.caption}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {lightboxItem && (
        <div
          className="quick-book-modal-overlay"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="glass-card"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '900px',
              width: '100%',
              overflow: 'hidden',
              position: 'relative',
              background: 'rgba(8, 18, 30, 0.96)',
            }}
          >
            <button
              type="button"
              className="quick-book-close-btn"
              onClick={() => setLightboxItem(null)}
              aria-label="Close photo"
            >
              <CloseIcon size={18} color="currentColor" />
            </button>
            <img
              src={lightboxItem.mediaUrl}
              alt={lightboxItem.title}
              style={{ width: '100%', maxHeight: '72vh', objectFit: 'contain', background: '#040a12' }}
            />
            <div style={{ padding: '18px 24px' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', marginBottom: '4px' }}>
                {lightboxItem.title}
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                {lightboxItem.location} {lightboxItem.caption ? `— ${lightboxItem.caption}` : ''}
              </p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
