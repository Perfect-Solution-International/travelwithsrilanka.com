'use client';

import Link from 'next/link';

export default function Error({ error, reset }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        background: '#060E18',
        color: '#F8FAFC',
        fontFamily: 'var(--font-body), sans-serif',
      }}
    >
      <div
        className="glass-card"
        style={{
          maxWidth: '520px',
          width: '100%',
          padding: '36px 28px',
          textAlign: 'center',
        }}
      >
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', marginBottom: '10px' }}>
          Something went wrong
        </h2>
        <p style={{ color: '#94A3B8', fontSize: '0.92rem', marginBottom: '22px' }}>
          {error?.message || 'An unexpected error occurred while loading this page.'}
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button type="button" onClick={() => reset()} className="btn-solid-primary">
            Try Again
          </button>
          <Link href="/" className="btn-solid-outline">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
