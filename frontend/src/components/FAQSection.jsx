import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../data/mockData';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="contact" className="py-20 md:py-[72px]" style={{
        background: `
          radial-gradient(ellipse at 0% 0%, rgba(29,78,216,0.07) 0%, transparent 50%),
          radial-gradient(ellipse at 100% 100%, rgba(22,101,52,0.06) 0%, transparent 50%),
          radial-gradient(ellipse at 60% 20%, rgba(146,64,14,0.05) 0%, transparent 40%),
          #EFEDE8
        `
      }}>
      <div className="max-w-[800px] mx-auto px-10">
        {/* Section Header */}
        <div className="text-center mb-12">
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
            FAQ
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 500,
              fontSize: 'clamp(26px, 3.5vw, 36px)',
              letterSpacing: '-0.02em',
              color: '#0A0A0A',
              lineHeight: 1.2,
            }}
          >
            Frequently asked questions
          </h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={faq.id}
              style={{
                background: '#FFFFFF',
                border: '1px solid #E5E2DB',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
              }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left transition-colors duration-150"
                style={{ background: openIndex === index ? '#FAFAF9' : '#FFFFFF' }}
                onMouseEnter={e => { if (openIndex !== index) e.currentTarget.style.background = '#FAFAF9'; }}
                onMouseLeave={e => { if (openIndex !== index) e.currentTarget.style.background = '#FFFFFF'; }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 400,
                    fontSize: '13px',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: '#0A0A0A',
                    paddingRight: '16px',
                  }}
                >
                  {faq.question}
                </span>
                <ChevronDown
                  size={18}
                  className={`flex-shrink-0 transition-transform duration-250 ${openIndex === index ? 'rotate-180' : ''}`}
                  style={{ color: '#8A8A8A' }}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-250 ease-in-out ${openIndex === index ? 'max-h-96' : 'max-h-0'}`}
              >
                <div className="px-6 pb-6" style={{ borderTop: '1px solid #E5E2DB' }}>
                  <p
                    className="pt-4"
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontWeight: 300,
                      fontSize: '14px',
                      color: '#4A4A4A',
                      lineHeight: 1.7,
                    }}
                  >
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Link */}
        <div className="text-center mt-10">
          <p style={{ fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '14px', color: '#4A4A4A' }}>
            If you have more questions, we're here to listen and happy to guide you.{' '}
            <a
              href="mailto:contact@galenai.com"
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                fontSize: '14px',
                color: '#1D4ED8',
                textDecoration: 'underline',
                textDecorationColor: '#BFCFFF',
                textUnderlineOffset: '3px',
              }}
            >
              Contact us →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
