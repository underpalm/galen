import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-20 md:py-[72px]" style={{ background: '#FFFFFF' }}>
      <div
        className="max-w-[1100px] mx-auto px-10 text-center"
      >
        <div
          style={{
            background: 'linear-gradient(135deg, #F5F4F0 0%, #EDEAE4 50%, #F0EDE8 100%)',
            border: '1px solid #E5E2DB',
            borderRadius: '20px',
            padding: '64px 48px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
          }}
        >
          <p
            className="mb-6"
            style={{
              fontFamily: 'var(--font-mono)',
              fontWeight: 400,
              fontSize: '13px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#4A4A4A',
            }}
          >
            Get started
          </p>
          <h2
            className="mb-10"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 500,
              fontSize: 'clamp(28px, 4vw, 44px)',
              letterSpacing: '-0.025em',
              color: '#0A0A0A',
              lineHeight: 1.15,
            }}
          >
            A simpler, kinder way to take care of yourself
          </h2>
          <a
            href="https://app.galenai.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 group transition-all duration-150"
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              fontSize: '14px',
              color: '#FFFFFF',
              background: '#0A0A0A',
              borderRadius: '8px',
              padding: '11px 22px',
              boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
              textDecoration: 'none',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#1A1A1A'}
            onMouseLeave={e => e.currentTarget.style.background = '#0A0A0A'}
          >
            Start with Obnone
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
