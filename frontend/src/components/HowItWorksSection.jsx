import React from 'react';
import { howItWorksFeatures } from '../data/mockData';

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20 md:py-[72px]" style={{
        background: '#FAFAF9'
      }}>
      <div className="max-w-[1100px] mx-auto px-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p
            className="mb-4"
            style={{
              fontFamily: 'var(--font-mono)',
              fontWeight: 400,
              fontSize: '13px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#4A4A4A',
            }}
          >
            How Obnone Works
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 500,
              fontSize: 'clamp(28px, 4vw, 40px)',
              letterSpacing: '-0.02em',
              color: '#0A0A0A',
              lineHeight: 1.2,
            }}
          >
            Thechnologie That Disappears
          </h2>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1 - Connect Health Devices */}
          <div
            className="relative group rounded-[16px] overflow-hidden h-[450px]"
            style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.06), 0 2px 4px rgba(0,0,0,0.04)' }}
          >
            <img
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=800&fit=crop"
              alt="Woman running with wearable"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <div className="flex items-center gap-2 mb-3">
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    background: 'rgba(255,255,255,0.15)',
                    backdropFilter: 'blur(4px)',
                    borderRadius: '100px',
                    padding: '3px 10px',
                    color: 'rgba(255,255,255,0.9)',
                  }}
                >
                  OURA WATCH
                </span>
              </div>
              <h3
                className="mb-2"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 600,
                  fontSize: '18px',
                  color: '#FFFFFF',
                }}
              >
                Connect your health devices
              </h3>
              <p style={{ fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '14px', color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>
                Sync 20+ wearables and apps from sleep trackers to fitness devices, to keep all your daily health signals in one place.
              </p>
            </div>
          </div>

          {/* Card 2 - Medical Records */}
          <div
            className="relative rounded-[16px] overflow-hidden h-[450px]"
            style={{
              background: 'linear-gradient(135deg, #FFFFFF 0%, #F8F7F4 100%)',
              border: '1px solid #E5E2DB',
              boxShadow: '0 4px 12px rgba(0,0,0,0.06), 0 2px 4px rgba(0,0,0,0.04)',
            }}
          >
            <div className="absolute inset-0 p-6 flex flex-col">
              <div className="flex-1 flex items-center justify-center">
                <div className="grid grid-cols-3 gap-4">
                  <div className="w-16 h-16 bg-white rounded-full shadow-xs flex items-center justify-center" style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}>
                    <div className="w-10 h-10 rounded" style={{ background: '#EFF4FF' }} />
                  </div>
                  <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: '#1D4ED8' }}>
                    <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="currentColor">
                      <circle cx="12" cy="6" r="2" />
                      <circle cx="7" cy="10" r="2" />
                      <circle cx="17" cy="10" r="2" />
                      <path d="M12 14 L12 20 M8 20 L16 20" stroke="currentColor" strokeWidth="2" fill="none" />
                    </svg>
                  </div>
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center" style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}>
                    <div className="w-8 h-8" style={{ color: '#4A4A4A' }}>
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2 L15 8 L12 14 L9 8 Z" />
                        <path d="M12 14 L18 8" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center" style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}>
                    <div style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '11px', color: '#1D4ED8' }}>MGH</div>
                  </div>
                  <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: '#1D4ED8' }}>
                    <div style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '9px', color: '#FFFFFF', textAlign: 'center' }}>MGH<br />1811</div>
                  </div>
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center" style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}>
                    <div style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '11px', color: '#1A1A1A' }}>MC</div>
                  </div>
                </div>
              </div>
              <div className="mt-auto">
                <h3
                  className="mb-2"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '18px', color: '#0A0A0A' }}
                >
                  Bring in medical records
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '14px', color: '#4A4A4A', lineHeight: 1.7 }}>
                  Securely connect to 80,000+ hospitals and labs and unify records, test results, medications, and past visits.
                </p>
              </div>
            </div>
          </div>

          {/* Card 3 - Guidance */}
          <div
            className="relative group rounded-[16px] overflow-hidden h-[450px]"
            style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.06), 0 2px 4px rgba(0,0,0,0.04)' }}
          >
            <img
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=800&fit=crop"
              alt="Woman enjoying fresh air"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
            <div className="absolute top-1/3 right-4 left-4 space-y-2">
              <div className="bg-white/95 backdrop-blur-sm rounded-[12px] px-4 py-3 text-sm ml-auto max-w-[200px]" style={{ color: '#1A1A1A', fontFamily: 'var(--font-body)', fontWeight: 300 }}>
                Lately, I've been feeling tired all the time
              </div>
              <div className="backdrop-blur-sm rounded-[12px] px-4 py-3 text-xs" style={{ background: 'rgba(29,78,216,0.9)', fontFamily: 'var(--font-body)' }}>
                <p className="mb-1" style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.1em', color: '#BFCFFF' }}>ANALYSING BLOOD REPORT...</p>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.1em', color: '#86efac' }}>MATCHING FITNESS DATA...</p>
                <p className="mt-2" style={{ color: '#FFFFFF', fontWeight: 300, lineHeight: 1.5 }}>Your latest results show elevated glucose and it might be a good idea to get checked for diabetes.</p>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h3
                className="mb-2"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '18px' }}
              >
                Guidance built on your health history
              </h3>
              <p style={{ fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '14px', color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>
                Every recommendation is grounded in your data, your conditions, your patterns, your story.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
