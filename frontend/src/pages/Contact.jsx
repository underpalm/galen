import React, { useState } from 'react';
import { ArrowUpRight, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'contact@galenai.com',
    href: 'mailto:contact@galenai.com',
  },
  {
    icon: MapPin,
    label: 'Office',
    value: 'Maximilianstraße 12, 80539 München, Germany',
    href: null,
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Monday – Friday, 09:00 – 18:00 CET',
    href: null,
  },
];

const reasons = [
  'General enquiry',
  'Enterprise & partnerships',
  'Clinical research collaboration',
  'Press & media',
  'Careers',
  'Other',
];

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', reason: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle = (field) => ({
    width: '100%',
    fontFamily: 'var(--font-body)',
    fontWeight: 300,
    fontSize: '14px',
    color: '#0A0A0A',
    background: focused === field ? '#FFFFFF' : '#FAFAF9',
    border: `1px solid ${focused === field ? '#1D4ED8' : '#E5E2DB'}`,
    borderRadius: '10px',
    padding: '12px 16px',
    outline: 'none',
    transition: 'border-color 150ms ease, background 150ms ease',
    boxShadow: focused === field ? '0 0 0 3px rgba(29,78,216,0.08)' : 'none',
  });

  return (
    <div style={{ background: '#FAFAF9', minHeight: '100vh' }}>
      <Header />

      {/* Hero */}
      <section
        className="pt-40 pb-20"
        style={{ background: '#FAFAF9', borderBottom: '1px solid #E5E2DB' }}
      >
        <div className="max-w-[1100px] mx-auto px-10">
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
            Contact
          </p>
          <h1
            className="mb-6"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 500,
              fontSize: 'clamp(36px, 5vw, 56px)',
              letterSpacing: '-0.025em',
              color: '#0A0A0A',
              lineHeight: 1.1,
              maxWidth: '640px',
            }}
          >
            We'd like to hear from you.
          </h1>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              fontSize: '17px',
              color: '#4A4A4A',
              lineHeight: 1.7,
              maxWidth: '500px',
            }}
          >
            Whether you're a clinician, researcher, or enterprise partner — reach out and we'll get back to you within one business day.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-20">
        <div className="max-w-[1100px] mx-auto px-10 grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Form — 3 cols */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div
                className="flex flex-col items-center justify-center text-center"
                style={{
                  background: 'linear-gradient(135deg, #FFFFFF 0%, #F8F7F4 100%)',
                  border: '1px solid #E5E2DB',
                  borderRadius: '20px',
                  padding: '64px 48px',
                  minHeight: '420px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.04)',
                }}
              >
                <CheckCircle size={40} style={{ color: '#166534', marginBottom: '20px' }} />
                <h2
                  className="mb-3"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 500,
                    fontSize: '28px',
                    letterSpacing: '-0.02em',
                    color: '#0A0A0A',
                  }}
                >
                  Message received.
                </h2>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 300,
                    fontSize: '15px',
                    color: '#4A4A4A',
                    lineHeight: 1.7,
                    maxWidth: '360px',
                  }}
                >
                  Thank you for reaching out. We'll be in touch within one business day.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{
                  background: 'linear-gradient(135deg, #FFFFFF 0%, #F8F7F4 100%)',
                  border: '1px solid #E5E2DB',
                  borderRadius: '20px',
                  padding: '48px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.04)',
                }}
              >
                <p
                  className="mb-8"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '13px',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: '#4A4A4A',
                  }}
                >
                  Send a message
                </p>

                {/* Name + Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: '#8A8A8A',
                        marginBottom: '8px',
                      }}
                    >
                      Full name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Dr. Sarah Müller"
                      value={form.name}
                      onChange={handleChange}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      style={inputStyle('name')}
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: '#8A8A8A',
                        marginBottom: '8px',
                      }}
                    >
                      Email address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused(null)}
                      style={inputStyle('email')}
                    />
                  </div>
                </div>

                {/* Reason */}
                <div className="mb-4">
                  <label
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: '#8A8A8A',
                      marginBottom: '8px',
                    }}
                  >
                    Reason for contact
                  </label>
                  <select
                    name="reason"
                    required
                    value={form.reason}
                    onChange={handleChange}
                    onFocus={() => setFocused('reason')}
                    onBlur={() => setFocused(null)}
                    style={{ ...inputStyle('reason'), appearance: 'none', cursor: 'pointer' }}
                  >
                    <option value="" disabled>Select a topic…</option>
                    {reasons.map(r => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="mb-8">
                  <label
                    style={{
                      display: 'block',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: '#8A8A8A',
                      marginBottom: '8px',
                    }}
                  >
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell us what's on your mind…"
                    value={form.message}
                    onChange={handleChange}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                    style={{ ...inputStyle('message'), resize: 'vertical', minHeight: '130px' }}
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 transition-all duration-150"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 500,
                    fontSize: '14px',
                    color: '#FFFFFF',
                    background: '#0A0A0A',
                    borderRadius: '8px',
                    padding: '11px 24px',
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#1A1A1A'}
                  onMouseLeave={e => e.currentTarget.style.background = '#0A0A0A'}
                >
                  Send message
                  <Send size={14} />
                </button>
              </form>
            )}
          </div>

          {/* Info — 2 cols */}
          <div className="lg:col-span-2 flex flex-col gap-5">

            {/* Contact cards */}
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                style={{
                  background: 'linear-gradient(135deg, #FFFFFF 0%, #F8F7F4 100%)',
                  border: '1px solid #E5E2DB',
                  borderRadius: '16px',
                  padding: '24px',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
                }}
              >
                <div className="flex items-start gap-4">
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      background: '#EFF4FF',
                      border: '1px solid #BFCFFF',
                      borderRadius: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={16} style={{ color: '#1D4ED8' }} />
                  </div>
                  <div>
                    <p
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: '#8A8A8A',
                        marginBottom: '4px',
                      }}
                    >
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontWeight: 400,
                          fontSize: '14px',
                          color: '#1D4ED8',
                          textDecoration: 'underline',
                          textDecorationColor: '#BFCFFF',
                          textUnderlineOffset: '3px',
                        }}
                      >
                        {value}
                      </a>
                    ) : (
                      <p
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontWeight: 300,
                          fontSize: '14px',
                          color: '#1A1A1A',
                          lineHeight: 1.6,
                        }}
                      >
                        {value}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* CTA card */}
            <div
              style={{
                background: '#0A0A0A',
                borderRadius: '16px',
                padding: '28px',
                marginTop: '4px',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.4)',
                  marginBottom: '10px',
                }}
              >
                Enterprise & Partnerships
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 400,
                  fontSize: '18px',
                  color: '#FFFFFF',
                  lineHeight: 1.4,
                  marginBottom: '18px',
                  letterSpacing: '-0.01em',
                }}
              >
                Looking to deploy Obnone across your organisation?
              </p>
              <a
                href="mailto:contact@galenai.com"
                className="inline-flex items-center gap-2 transition-all duration-150"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 500,
                  fontSize: '13px',
                  color: '#0A0A0A',
                  background: '#FFFFFF',
                  borderRadius: '8px',
                  padding: '9px 18px',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#F5F4F0'}
                onMouseLeave={e => e.currentTarget.style.background = '#FFFFFF'}
              >
                Talk to sales
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
