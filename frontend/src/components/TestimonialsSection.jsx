import React, { useEffect, useRef } from 'react';
import { testimonials } from '../data/mockData';


const TestimonialsSection = () => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId;
    let scrollPos = 0;
    const speed = 0.5;

    const scroll = () => {
      scrollPos += speed;
      if (scrollPos >= scrollContainer.scrollWidth / 2) {
        scrollPos = 0;
      }
      scrollContainer.scrollLeft = scrollPos;
      animationId = requestAnimationFrame(scroll);
    };

    const timeout = setTimeout(() => {
      animationId = requestAnimationFrame(scroll);
    }, 1000);

    const handleMouseEnter = () => cancelAnimationFrame(animationId);
    const handleMouseLeave = () => { animationId = requestAnimationFrame(scroll); };

    scrollContainer.addEventListener('mouseenter', handleMouseEnter);
    scrollContainer.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(animationId);
      scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
      scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section
      id="community"
      className="py-24 overflow-hidden"
      style={{
        background: '#FAFAF9',
        borderTop: '1px solid #0A0A0A',
      }}
    >
      {/* Header */}
      <div className="max-w-[1100px] mx-auto px-10 mb-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p
              className="mb-4"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '13px',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#4A4A4A',
              }}
            >
              Community
            </p>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 500,
                fontSize: 'clamp(28px, 4vw, 44px)',
                letterSpacing: '-0.025em',
                color: '#0A0A0A',
                lineHeight: 1.15,
              }}
            >
              Why our members love Obnone…
              <br className="hidden md:block" />
              <span style={{ color: '#8A8A8A', fontWeight: 400, fontStyle: 'italic' }}> and you will too</span>
            </h2>
          </div>

          {/* Stats */}
          <div className="flex gap-8 flex-shrink-0">
            {[
              { value: '50K+', label: 'Members' },
              { value: '4.9', label: 'App rating' },
              { value: '98%', label: 'Satisfaction' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 500,
                    fontSize: '28px',
                    letterSpacing: '-0.02em',
                    color: '#0A0A0A',
                    lineHeight: 1,
                  }}
                >
                  {value}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#8A8A8A',
                    marginTop: '4px',
                  }}
                >
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scrolling Testimonials */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pl-10"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {duplicatedTestimonials.map((testimonial, index) => (
          <div
            key={`${testimonial.id}-${index}`}
            className="flex-shrink-0 w-[380px] flex flex-col justify-between"
            style={{
              background: 'linear-gradient(145deg, #FFFFFF 0%, #F8F7F4 100%)',
              border: '1px solid #E5E2DB',
              borderRadius: '16px',
              padding: '28px 28px 24px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            }}
          >
            {/* Quote */}
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 300,
                fontSize: '14px',
                color: '#2A2A2A',
                lineHeight: 1.75,
                flex: 1,
              }}
            >
              "{testimonial.quote}"
            </p>

            {/* Footer */}
            <div
              className="flex items-center justify-between mt-6 pt-5"
              style={{ borderTop: '1px solid #EFEDE8' }}
            >
              <div>
                <p style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '14px', color: '#0A0A0A' }}>
                  {testimonial.name}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10px',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#1D4ED8',
                    marginTop: '3px',
                  }}
                >
                  {testimonial.useCase}
                </p>
              </div>
              {/* Verified badge */}
              <div
                style={{
                  background: '#EFF4FF',
                  border: '1px solid #BFCFFF',
                  borderRadius: '100px',
                  padding: '3px 10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#1D4ED8" strokeWidth="2.5">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.08em', color: '#1D4ED8' }}>
                  Verified
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
