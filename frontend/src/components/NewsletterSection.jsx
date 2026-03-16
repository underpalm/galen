import React, { useState } from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section style={{ background: '#0A0A0A', padding: '72px 0' }}>
      <div className="max-w-[1100px] mx-auto px-10 text-center">
        <p
          className="mb-4"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.4)',
          }}
        >
          Newsletter
        </p>
        <h2
          className="mb-3"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 500,
            fontSize: 'clamp(26px, 3.5vw, 40px)',
            letterSpacing: '-0.02em',
            color: '#FFFFFF',
            lineHeight: 1.2,
          }}
        >
          Stay in the loop.
        </h2>
        <p
          className="mb-10"
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 300,
            fontSize: '16px',
            color: 'rgba(255,255,255,0.55)',
            lineHeight: 1.7,
          }}
        >
          Be the first to know when pre-orders open and get early access to updates.
        </p>

        {submitted ? (
          <div className="inline-flex items-center gap-3">
            <CheckCircle size={20} style={{ color: '#4ADE80' }} />
            <span style={{ fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '15px', color: 'rgba(255,255,255,0.7)' }}>
              You're on the list. We'll be in touch.
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="inline-flex items-center gap-0"
            style={{ maxWidth: '460px', width: '100%' }}
          >
            <input
              type="email"
              required
              placeholder="your@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={{
                flex: 1,
                fontFamily: 'var(--font-body)',
                fontWeight: 300,
                fontSize: '14px',
                color: '#0A0A0A',
                background: '#FFFFFF',
                border: '1px solid #FFFFFF',
                borderRadius: '8px 0 0 8px',
                padding: '12px 16px',
                outline: 'none',
              }}
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 transition-all duration-150"
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                fontSize: '14px',
                color: '#0A0A0A',
                background: '#FFFFFF',
                border: '1px solid #FFFFFF',
                borderLeft: '1px solid #E5E2DB',
                borderRadius: '0 8px 8px 0',
                padding: '12px 20px',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#F5F4F0'}
              onMouseLeave={e => e.currentTarget.style.background = '#FFFFFF'}
            >
              Notify me
              <ArrowRight size={14} />
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default NewsletterSection;
