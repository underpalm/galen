import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const values = [
  {
    label: 'Precision',
    title: 'Built on rigorous science',
    body: 'Every decision we make is grounded in peer-reviewed research, clinical expertise, and real-world validation. We do not ship assumptions.',
    image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=600&h=400&fit=crop',
  },
  {
    label: 'Trust',
    title: 'Privacy is non-negotiable',
    body: 'Your data belongs to you. We operate under the strictest compliance standards — HIPAA, GDPR, and beyond. No exceptions.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop',
  },
  {
    label: 'Purpose',
    title: 'Technology that serves people',
    body: 'We build tools that step back and let life move forward. Obnone exists to reduce friction, not create it.',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop',
  },
];

const team = [
  {
    name: 'Dr. Sarah Müller',
    role: 'Co-Founder & CEO',
    background: 'Former Head of Digital Health at Roche Diagnostics. 12 years in clinical systems.',
    photo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=200&h=200&fit=crop&crop=face',
  },
  {
    name: 'Marcus Lehner',
    role: 'Co-Founder & CTO',
    background: "Previously led engineering at Rheinmetall's defense intelligence division. Stanford CS alumnus.",
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
  },
  {
    name: 'Dr. Lena Hoffmann',
    role: 'Chief Medical Officer',
    background: 'Physician-scientist. Trained at Stanford Medicine. Specialist in preventive care and data-driven diagnostics.',
    photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop&crop=face',
  },
  {
    name: 'Jonas Baer',
    role: 'Head of Product',
    background: '10 years designing enterprise health software. Former product lead at a Series B MedTech company.',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face',
  },
];

const About = () => {
  return (
    <div style={{ background: '#FAFAF9', minHeight: '100vh' }}>
      <Header />

      {/* Hero — full-width image + text overlay */}
      <section className="relative" style={{ height: '85vh', minHeight: '560px' }}>
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&h=900&fit=crop"
          alt="Team at work"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to right, rgba(10,10,10,0.72) 0%, rgba(10,10,10,0.25) 60%, transparent 100%)' }}
        />
        <div className="absolute inset-0 flex items-end pb-20 px-10">
          <div className="max-w-[1100px] mx-auto w-full">
            <p
              className="mb-5"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '13px',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.6)',
              }}
            >
              About Us
            </p>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 500,
                fontSize: 'clamp(36px, 5vw, 60px)',
                letterSpacing: '-0.025em',
                color: '#FFFFFF',
                lineHeight: 1.1,
                maxWidth: '680px',
              }}
            >
              We come from the industry. We know what works.
            </h1>
            <p
              className="mt-6"
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 300,
                fontSize: '17px',
                color: 'rgba(255,255,255,0.75)',
                lineHeight: 1.7,
                maxWidth: '520px',
              }}
            >
              Founded by engineers, clinicians, and researchers who spent years inside the systems they now aim to improve.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24" style={{ background: '#FFFFFF', borderBottom: '1px solid #E5E2DB' }}>
        <div className="max-w-[1100px] mx-auto px-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p
              className="mb-4"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#4A4A4A' }}
            >
              Our Mission
            </p>
            <h2
              className="mb-6"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'clamp(28px, 3.5vw, 40px)', letterSpacing: '-0.02em', color: '#0A0A0A', lineHeight: 1.2 }}
            >
              Industrial intelligence. Built to last.
            </h2>
            <p
              className="mb-8"
              style={{ fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '16px', color: '#4A4A4A', lineHeight: 1.8 }}
            >
              We believe the most important technology is the kind you stop noticing. Obnone is designed to disappear into your workflow — reliable, precise, and always on — so the people who rely on it can focus on what matters.
            </p>
            <div
              style={{
                borderLeft: '3px solid #1D4ED8',
                background: '#EFF4FF',
                borderRadius: '0 10px 10px 0',
                padding: '18px 22px',
              }}
            >
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontStyle: 'italic', fontSize: '18px', color: '#0A0A0A', lineHeight: 1.5 }}>
                "The best health technology doesn't replace human judgement — it sharpens it."
              </p>
              <p className="mt-3" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#8A8A8A' }}>
                — Dr. Sarah Müller, CEO
              </p>
            </div>
          </div>

          {/* Right: stacked images */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&h=480&fit=crop"
              alt="Lab research"
              style={{ width: '100%', borderRadius: '16px', objectFit: 'cover', boxShadow: '0 12px 32px rgba(0,0,0,0.10)' }}
            />
            <img
              src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=340&h=220&fit=crop"
              alt="Team collaboration"
              style={{
                position: 'absolute',
                bottom: '-28px',
                right: '-28px',
                width: '200px',
                borderRadius: '12px',
                border: '4px solid #FFFFFF',
                boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                objectFit: 'cover',
              }}
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section
        className="py-24"
        style={{
          background: `
            radial-gradient(ellipse at 0% 0%, rgba(29,78,216,0.07) 0%, transparent 50%),
            radial-gradient(ellipse at 100% 100%, rgba(22,101,52,0.06) 0%, transparent 50%),
            #EFEDE8
          `,
          borderBottom: '1px solid #E5E2DB',
        }}
      >
        <div className="max-w-[1100px] mx-auto px-10">
          <p className="mb-4" style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#4A4A4A' }}>
            Our Values
          </p>
          <h2 className="mb-12" style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'clamp(28px, 3.5vw, 40px)', letterSpacing: '-0.02em', color: '#0A0A0A', lineHeight: 1.2 }}>
            What we stand for
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {values.map((v) => (
              <div
                key={v.label}
                style={{ background: 'linear-gradient(135deg, #FFFFFF 0%, #F8F7F4 100%)', border: '1px solid #E5E2DB', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
              >
                <div style={{ height: '160px', overflow: 'hidden' }}>
                  <img src={v.image} alt={v.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '24px' }}>
                  <p className="mb-2" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#1D4ED8' }}>
                    {v.label}
                  </p>
                  <h3 className="mb-2" style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '17px', color: '#0A0A0A' }}>
                    {v.title}
                  </h3>
                  <p style={{ fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '14px', color: '#4A4A4A', lineHeight: 1.7 }}>
                    {v.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24" style={{ background: '#FFFFFF', borderBottom: '1px solid #E5E2DB' }}>
        <div className="max-w-[1100px] mx-auto px-10">
          <p className="mb-4" style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#4A4A4A' }}>
            The Team
          </p>
          <h2 className="mb-12" style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'clamp(28px, 3.5vw, 40px)', letterSpacing: '-0.02em', color: '#0A0A0A', lineHeight: 1.2 }}>
            People behind the product
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {team.map((member) => (
              <div
                key={member.name}
                style={{ background: '#FAFAF9', border: '1px solid #E5E2DB', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 1px 2px rgba(0,0,0,0.04)', display: 'flex' }}
              >
                <img
                  src={member.photo}
                  alt={member.name}
                  style={{ width: '120px', height: '100%', minHeight: '140px', objectFit: 'cover', flexShrink: 0 }}
                />
                <div style={{ padding: '24px' }}>
                  <p style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '16px', color: '#0A0A0A', marginBottom: '2px' }}>
                    {member.name}
                  </p>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#1D4ED8', marginBottom: '10px' }}>
                    {member.role}
                  </p>
                  <p style={{ fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: '14px', color: '#4A4A4A', lineHeight: 1.6 }}>
                    {member.background}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24" style={{ background: '#FAFAF9' }}>
        <div className="max-w-[1100px] mx-auto px-10 text-center">
          <h2
            className="mb-8"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 'clamp(28px, 4vw, 44px)', letterSpacing: '-0.025em', color: '#0A0A0A', lineHeight: 1.15 }}
          >
            Ready to see it in action?
          </h2>
          <a
            href="https://app.galenai.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 group transition-all duration-150"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '14px', color: '#FFFFFF', background: '#0A0A0A', borderRadius: '8px', padding: '11px 22px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', textDecoration: 'none' }}
            onMouseEnter={e => e.currentTarget.style.background = '#1A1A1A'}
            onMouseLeave={e => e.currentTarget.style.background = '#0A0A0A'}
          >
            Talk to Obnone
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
