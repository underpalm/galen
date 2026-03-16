import React from 'react';
import { ArrowRight, Lock, GitMerge } from 'lucide-react';
import { privacyFeatures } from '../data/mockData';

const featureStyles = [
  { bg: '#EFF4FF', border: '#BFCFFF', iconColor: '#1D4ED8' },
  { bg: '#FFFBEB', border: '#FDE68A', iconColor: '#92400E' },
  { bg: '#F0FDF4', border: '#BBF7D0', iconColor: '#166534' },
];

const PrivacyIcon = ({ type, color }) => {
  if (type === 'hipaa') return <svg viewBox="0 0 24 24" style={{ width: 22, height: 22, color }} fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" /></svg>;
  if (type === 'private') return <GitMerge style={{ width: 22, height: 22, color }} />;
  return <Lock style={{ width: 22, height: 22, color }} />;
};

const PrivacySection = () => {
  return (
    <section id="privacy-at-galen" className="py-20 md:py-[72px]" style={{
        background: `
          radial-gradient(ellipse at 0% 0%, rgba(29,78,216,0.07) 0%, transparent 50%),
          radial-gradient(ellipse at 100% 100%, rgba(22,101,52,0.06) 0%, transparent 50%),
          radial-gradient(ellipse at 60% 20%, rgba(146,64,14,0.05) 0%, transparent 40%),
          #EFEDE8
        `
      }}>
      <div className="max-w-[1100px] mx-auto px-10">
        {/* Section Label */}
        <p
          className="mb-12 text-center"
          style={{
            fontFamily: 'var(--font-mono)',
            fontWeight: 400,
            fontSize: '13px',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#4A4A4A',
          }}
        >
          Privacy & Security
        </p>

        {/* Main Privacy Card */}
        <div
          className="mb-5"
          style={{
            borderRadius: '20px',
            overflow: 'hidden',
            border: '1px solid #E5E2DB',
            boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
            aspectRatio: '16/7',
          }}
        >
          <video
            src="/space.mp4"
            autoPlay
            muted
            loop
            playsInline
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>

        {/* Privacy Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {privacyFeatures.map((feature, index) => (
            <div
              key={feature.id}
              style={{
                background: featureStyles[index].bg,
                border: `1px solid ${featureStyles[index].border}`,
                borderRadius: '12px',
                padding: '24px',
              }}
            >
              <div className="mb-4">
                <PrivacyIcon type={feature.icon} color={featureStyles[index].iconColor} />
              </div>
              <h3
                className="mb-2"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '16px', color: '#0A0A0A' }}
              >
                {feature.title}
              </h3>
              <p style={{ fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '14px', color: '#4A4A4A', lineHeight: 1.7 }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <a
            href="/pre-order"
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
            Pre-Order
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default PrivacySection;
