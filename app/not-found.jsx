import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CompassIcon } from '@/components/Icons';

export default function NotFound() {
  return (
    <main>
      <Navbar />
      <section
        className="section-container"
        style={{
          minHeight: '72vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: '140px',
          paddingBottom: '80px',
        }}
      >
        <div
          className="glass-card"
          style={{
            maxWidth: '580px',
            width: '100%',
            padding: '44px 32px',
            textAlign: 'center',
          }}
        >
          <div
            className="glass-pill"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              marginBottom: '16px',
              color: '#34d399',
              fontSize: '0.8rem',
              fontWeight: 700,
            }}
          >
            <CompassIcon size={14} color="#34d399" />
            <span>404 · ROUTE NOT FOUND</span>
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
              fontWeight: 800,
              marginBottom: '12px',
            }}
          >
            Off the Beaten <span className="highlight-green">Path</span>
          </h1>

          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '0.98rem',
              lineHeight: 1.65,
              marginBottom: '28px',
            }}
          >
            The page you are looking for does not exist or may have been moved. Explore our curated Sri Lanka journeys below.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
            <Link href="/" className="btn-solid-primary">
              Back to Home
            </Link>
            <Link href="/packages" className="btn-solid-outline">
              Tour Packages
            </Link>
            <Link href="/blog" className="btn-solid-outline">
              Travel Blog
            </Link>
            <Link href="/gallery" className="btn-solid-outline">
              Photos &amp; Reels
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
