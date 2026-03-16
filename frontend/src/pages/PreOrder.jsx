import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FAQSection from '../components/FAQSection';

const PreOrder = () => {
  return (
    <div style={{ background: '#FAFAF9', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />

      <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="text-center px-10" style={{ maxWidth: '600px' }}>
          <p
            className="mb-6"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#4A4A4A',
            }}
          >
            Pre-Order
          </p>
          <h1
            className="mb-6"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 500,
              fontSize: 'clamp(36px, 5vw, 60px)',
              letterSpacing: '-0.025em',
              color: '#0A0A0A',
              lineHeight: 1.1,
            }}
          >
            Pre-order opens soon.
          </h1>
          <p
            className="mb-10"
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              fontSize: '17px',
              color: '#4A4A4A',
              lineHeight: 1.7,
            }}
          >
            We're putting the final touches on Obnone. Be the first to know when pre-orders go live.
          </p>

          <Link
            to="/"
            className="inline-flex items-center gap-2 transition-all duration-150"
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              fontSize: '14px',
              color: '#4A4A4A',
              textDecoration: 'none',
            }}
            onMouseEnter={e => e.currentTarget.style.color = '#0A0A0A'}
            onMouseLeave={e => e.currentTarget.style.color = '#4A4A4A'}
          >
            <ArrowLeft size={14} />
            Back to home
          </Link>
        </div>
      </main>

      <FAQSection />
      <Footer />
    </div>
  );
};

export default PreOrder;
