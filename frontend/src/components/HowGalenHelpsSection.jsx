import React, { useState } from 'react';
import { howObnoneHelps } from '../data/mockData';

const HowGalenHelpsSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="how-obnone-helps" className="py-20 md:py-[72px]" style={{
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
            How Obnone Protects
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
            Protect the moments that matter most
          </h2>
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left - Tabs */}
          <div className="space-y-1">
            {howObnoneHelps.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(index)}
                className="w-full text-left transition-all duration-250"
                style={{
                  padding: '20px',
                  borderRadius: '12px',
                  background: activeTab === index ? '#FFFFFF' : 'transparent',
                  boxShadow: activeTab === index ? '0 4px 12px rgba(0,0,0,0.06), 0 2px 4px rgba(0,0,0,0.04)' : 'none',
                  border: activeTab === index ? '1px solid #E5E2DB' : '1px solid transparent',
                }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 400,
                    fontSize: '13px',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: activeTab === index ? '#0A0A0A' : '#4A4A4A',
                    marginBottom: activeTab === index ? '8px' : 0,
                    transition: 'color 150ms ease-out',
                  }}
                >
                  {item.title}
                </h3>
                {activeTab === index && (
                  <p style={{ fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '14px', color: '#4A4A4A', lineHeight: 1.7 }}>
                    {item.description}
                  </p>
                )}
                {activeTab === index && (
                  <div className="mt-4 flex gap-1">
                    <div className="h-0.5 w-10 rounded-full" style={{ background: '#1D4ED8' }} />
                    <div className="h-0.5 w-6 rounded-full" style={{ background: '#BFCFFF' }} />
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Right - Image */}
          <div className="relative">
            <div
              className="aspect-[4/5] overflow-hidden"
              style={{ borderRadius: '20px', boxShadow: '0 12px 32px rgba(0,0,0,0.08), 0 4px 8px rgba(0,0,0,0.04)' }}
            >
              <img
                src={howObnoneHelps[activeTab].image}
                alt={howObnoneHelps[activeTab].title}
                className="w-full h-full object-cover transition-all duration-500"
              />
              {activeTab === 0 && (
                <div className="absolute inset-0 flex flex-col items-end justify-center p-6 gap-3">
                  <div className="bg-white/95 backdrop-blur-sm rounded-[16px] p-4 max-w-[220px]" style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#8A8A8A', letterSpacing: '0.05em', marginBottom: '4px' }}>Albumin SerPI-mCnc</p>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: '36px', fontWeight: 500, color: '#0A0A0A', lineHeight: 1 }}>5.8 <span style={{ fontSize: '16px', fontWeight: 400, color: '#8A8A8A' }}>g/L</span></p>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="h-1.5 flex-1 rounded-full" style={{ background: '#E5E2DB' }}>
                        <div className="h-full w-1/2 rounded-full" style={{ background: '#1D4ED8' }} />
                      </div>
                    </div>
                  </div>
                  {['What is this test?', 'How does this affect me?', 'How do I get this back to normal?'].map(q => (
                    <div key={q} className="rounded-[10px] px-4 py-2" style={{ background: 'rgba(10,10,10,0.85)', backdropFilter: 'blur(4px)' }}>
                      <span style={{ fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '13px', color: '#FFFFFF' }}>{q}</span>
                    </div>
                  ))}
                  <div className="bg-white/90 backdrop-blur-sm rounded-[10px] px-4 py-3 flex items-center gap-3 w-full max-w-[260px]">
                    <span style={{ fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '13px', color: '#B8B8B8', flex: 1 }}>start typing...</span>
                    <svg className="w-4 h-4" style={{ color: '#8A8A8A' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowGalenHelpsSection;
