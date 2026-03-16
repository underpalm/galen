import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { partners } from '../data/mockData';

const HeroSection = () => {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 overflow-hidden"
      style={{ background: '#FAFAF9' }}
    >

      <div className="relative z-10 max-w-[1100px] mx-auto px-10 text-center">
        {/* Section Label */}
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
          Technology that steps back
        </p>

        {/* Main Heading */}
        <h1
          className="mb-10"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 500,
            fontSize: 'clamp(36px, 6vw, 64px)',
            letterSpacing: '-0.025em',
            color: '#0A0A0A',
            lineHeight: 1.1,
          }}
        >
          Introducing Obnone
        </h1>

        {/* Buttons */}
        <div className="inline-flex items-center gap-3 flex-wrap justify-center">
        <a
          href="/pre-order"
          className="inline-flex items-center gap-2 transition-all duration-150 group"
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
            fontSize: '14px',
            color: '#FFFFFF',
            background: '#0A0A0A',
            borderRadius: '8px',
            padding: '11px 22px',
            boxShadow: '0 1px 4px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
            textDecoration: 'none',
          }}
          onMouseEnter={e => e.currentTarget.style.background = '#1A1A1A'}
          onMouseLeave={e => e.currentTarget.style.background = '#0A0A0A'}
        >
          Pre-Order
          <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </a>
        {/* Secondary Button */}
        <a
          href="/contact"
          className="inline-flex items-center gap-2 transition-all duration-150"
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
            fontSize: '14px',
            color: '#1A1A1A',
            background: '#FFFFFF',
            border: '1px solid #E5E2DB',
            borderRadius: '8px',
            padding: '11px 22px',
            boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
            textDecoration: 'none',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#FAFAF9'; e.currentTarget.style.borderColor = '#D0CEC8'; }}
          onMouseLeave={e => { e.currentTarget.style.background = '#FFFFFF'; e.currentTarget.style.borderColor = '#E5E2DB'; }}
        >
          Contact
          <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </a>

        </div>

        {/* Partners Section */}
        <div className="mt-20">
          <p
            className="mb-8"
            style={{
              fontFamily: 'var(--font-mono)',
              fontWeight: 400,
              fontSize: '13px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#8A8A8A',
            }}
          >
            Built by experts from
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {partners.map(partner => (
              <img
                key={partner.id}
                src={partner.logo}
                alt={partner.name}
                className="h-20 md:h-24 transition-all duration-250"
                style={{ opacity: 0.5, filter: 'grayscale(100%)' }}
                onMouseEnter={e => { e.target.style.opacity = '1'; e.target.style.filter = 'grayscale(0%)'; }}
                onMouseLeave={e => { e.target.style.opacity = '0.5'; e.target.style.filter = 'grayscale(100%)'; }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Full-width Video */}
      <div className="relative z-10 w-full mt-16">
        <video
          src="/space.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full block"
        />
      </div>
    </section>
  );
};

export default HeroSection;
