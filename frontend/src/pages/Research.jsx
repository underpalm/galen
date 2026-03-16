import React, { useState, useEffect } from 'react';
import { X, ArrowUpRight, Calendar, Tag } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const research = [
  {
    id: 1,
    category: 'Clinical Study',
    title: 'Early Detection of Metabolic Disorders via Wearable Biosignals',
    subtitle: 'A longitudinal study across 1,200 patients using continuous glucose monitoring and heart rate variability data.',
    date: 'March 2026',
    tag: 'Peer Reviewed',
    image: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&h=500&fit=crop',
    body: `This study investigates the feasibility of predicting metabolic disorders up to 90 days before clinical diagnosis using passively collected biosignal data from consumer wearable devices.\n\nOver 18 months, 1,200 participants across three clinical sites provided continuous data streams including heart rate variability, skin temperature, SpO2, and activity patterns. Our models achieved a sensitivity of 84% and specificity of 91% for Type 2 Diabetes onset.\n\nKey findings suggest that HRV degradation patterns, combined with nocturnal glucose fluctuations, are the strongest early predictors. The study was conducted in partnership with Stanford Medicine and Roche Diagnostics.`,
    video: null,
    figures: [
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1530026405186-ed1f139313f3?w=600&h=400&fit=crop',
    ],
  },
  {
    id: 2,
    category: 'White Paper',
    title: 'Privacy-Preserving AI in Regulated Healthcare Environments',
    subtitle: 'How federated learning enables compliant model training across hospital networks without centralising patient data.',
    date: 'February 2026',
    tag: 'Technical',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=500&fit=crop',
    body: `Centralising patient records for AI training creates significant regulatory and ethical challenges. This white paper outlines Obnone's federated learning architecture, which allows predictive models to be trained across distributed hospital networks without any raw data leaving the originating institution.\n\nWe detail the cryptographic techniques, differential privacy mechanisms, and audit trail systems that allow compliance with HIPAA, GDPR, and MDR simultaneously. Real-world deployment results from two pilot hospitals are included, demonstrating model accuracy within 2% of centralised baselines.\n\nThis architecture is now the foundation of Obnone's enterprise deployment infrastructure.`,
    video: null,
    figures: [
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop',
    ],
  },
  {
    id: 3,
    category: 'Clinical Trial',
    title: 'Obnone Companion in Post-Surgical Recovery: A Randomised Controlled Trial',
    subtitle: 'Evaluating the impact of AI-assisted recovery monitoring on readmission rates and patient-reported outcomes.',
    date: 'January 2026',
    tag: 'In Progress',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&h=500&fit=crop',
    body: `This randomised controlled trial enrolled 640 patients undergoing elective orthopaedic surgery across two academic medical centres. Participants in the intervention arm received access to the Obnone Companion, which provided personalised recovery guidance, symptom tracking, and escalation alerts.\n\nPreliminary 90-day results show a 23% reduction in unplanned readmissions and a statistically significant improvement in patient-reported outcome measures (PROMs) at both 30 and 60 days post-discharge.\n\nFull results are expected in Q3 2026. The trial is registered at ClinicalTrials.gov under NCT0521xxxx.`,
    video: null,
    figures: [
      'https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&h=400&fit=crop',
    ],
  },
  {
    id: 4,
    category: 'Research Report',
    title: 'Defence-Grade Data Integrity for Medical AI Systems',
    subtitle: 'Applying lessons from Rheinmetall\'s mission-critical systems to the design of fault-tolerant health AI pipelines.',
    date: 'December 2025',
    tag: 'Technical',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=500&fit=crop',
    body: `Medical AI systems operating in high-stakes clinical environments share many characteristics with defence and industrial control systems: they must function reliably under adversarial conditions, partial data loss, and network degradation.\n\nThis report draws on engineering principles developed at Rheinmetall's defence intelligence division to propose a new reliability framework for health AI. We introduce the concept of Graceful Diagnostic Degradation (GDD) — a set of protocols that ensure AI-assisted decisions remain clinically safe even when input data quality drops below threshold.\n\nThe framework has been integrated into Obnone's core inference pipeline and validated in simulated failure scenarios.`,
    video: null,
    figures: [
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop',
    ],
  },
  {
    id: 5,
    category: 'Publication',
    title: 'Natural Language Understanding of Patient-Reported Symptoms at Scale',
    subtitle: 'A benchmark evaluation of large language models for triage accuracy across 50,000 anonymised patient narratives.',
    date: 'November 2025',
    tag: 'Peer Reviewed',
    image: 'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=800&h=500&fit=crop',
    body: `Patient-reported symptom narratives contain clinically relevant information that structured intake forms consistently fail to capture. This publication presents a systematic benchmark of seven large language models evaluated on a dataset of 50,000 anonymised free-text symptom descriptions collected across urgent care and primary care settings.\n\nWe introduce a new evaluation metric — Clinical Triage Equivalence (CTE) — which measures how closely AI triage recommendations align with those of experienced nurse practitioners. Our fine-tuned model achieved a CTE score of 0.91, outperforming all baseline models.\n\nThe dataset, model weights, and evaluation code are available for academic research upon request.`,
    video: null,
    figures: [
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=400&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
    ],
  },
  {
    id: 6,
    category: 'Case Study',
    title: 'Obnone in the ICU: Real-Time Anomaly Detection in Critical Care',
    subtitle: 'A deployment case study from a 24-bed intensive care unit, measuring alert fatigue reduction and clinical response time.',
    date: 'October 2025',
    tag: 'Case Study',
    image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&h=500&fit=crop',
    body: `Alert fatigue is one of the leading causes of clinical error in intensive care settings. This case study documents the 6-month deployment of Obnone's anomaly detection system in a 24-bed ICU at a European academic hospital.\n\nThe system reduced non-actionable alarms by 61% while maintaining a false-negative rate below 0.3% for critical deterioration events. Mean clinical response time to actionable alerts improved from 4.2 minutes to 1.8 minutes.\n\nNurse and physician satisfaction scores increased significantly, with 89% of staff reporting reduced cognitive load during high-acuity shifts. The deployment methodology and integration architecture are documented in full.`,
    video: null,
    figures: [
      'https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=600&h=400&fit=crop',
    ],
  },
];

const tagColors = {
  'Peer Reviewed': { bg: '#EFF4FF', color: '#1D4ED8', border: '#BFCFFF' },
  'Technical':     { bg: '#F5F4F0', color: '#4A4A4A', border: '#E5E2DB' },
  'In Progress':   { bg: '#FFFBEB', color: '#92400E', border: '#FDE68A' },
  'Case Study':    { bg: '#F0FDF4', color: '#166534', border: '#BBF7D0' },
};

const Modal = ({ item, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  const tag = tagColors[item.tag] || tagColors['Technical'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      style={{ background: 'rgba(10,10,10,0.6)', backdropFilter: 'blur(6px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="relative w-full max-w-[780px] max-h-[90vh] overflow-y-auto"
        style={{
          background: '#FFFFFF',
          borderRadius: '20px',
          boxShadow: '0 24px 64px rgba(0,0,0,0.18)',
          border: '1px solid #E5E2DB',
        }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-10 flex items-center justify-center transition-all duration-150"
          style={{
            width: '36px',
            height: '36px',
            background: '#F5F4F0',
            border: '1px solid #E5E2DB',
            borderRadius: '8px',
            cursor: 'pointer',
            color: '#4A4A4A',
          }}
          onMouseEnter={e => e.currentTarget.style.background = '#EFEDE8'}
          onMouseLeave={e => e.currentTarget.style.background = '#F5F4F0'}
        >
          <X size={16} />
        </button>

        {/* Hero Image */}
        <div style={{ height: '260px', overflow: 'hidden', borderRadius: '20px 20px 0 0' }}>
          <img
            src={item.image}
            alt={item.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Meta */}
          <div className="flex items-center gap-3 mb-5 flex-wrap">
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                fontWeight: 500,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                background: tag.bg,
                color: tag.color,
                border: `1px solid ${tag.border}`,
                borderRadius: '100px',
                padding: '3px 10px',
              }}
            >
              {item.tag}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#8A8A8A', letterSpacing: '0.05em' }}>
              {item.category}
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#B8B8B8', letterSpacing: '0.05em', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Calendar size={11} /> {item.date}
            </span>
          </div>

          {/* Title */}
          <h2
            className="mb-3"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 500,
              fontSize: 'clamp(22px, 3vw, 30px)',
              letterSpacing: '-0.02em',
              color: '#0A0A0A',
              lineHeight: 1.2,
            }}
          >
            {item.title}
          </h2>

          {/* Subtitle */}
          <p
            className="mb-6"
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 400,
              fontSize: '15px',
              color: '#4A4A4A',
              lineHeight: 1.6,
            }}
          >
            {item.subtitle}
          </p>

          <div style={{ height: '1px', background: '#E5E2DB', marginBottom: '24px' }} />

          {/* Body */}
          {item.body.split('\n\n').map((para, i) => (
            <p
              key={i}
              className="mb-5"
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 300,
                fontSize: '15px',
                color: '#1A1A1A',
                lineHeight: 1.8,
              }}
            >
              {para}
            </p>
          ))}

          {/* Figures */}
          {item.figures && item.figures.length > 0 && (
            <div className="mt-6">
              <p
                className="mb-4"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11px',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: '#8A8A8A',
                }}
              >
                Figures & Visuals
              </p>
              <div className={`grid gap-3 ${item.figures.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                {item.figures.map((fig, i) => (
                  <img
                    key={i}
                    src={fig}
                    alt={`Figure ${i + 1}`}
                    style={{ width: '100%', borderRadius: '12px', border: '1px solid #E5E2DB', objectFit: 'cover', height: '180px' }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Research = () => {
  const [selected, setSelected] = useState(null);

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
              fontWeight: 400,
              fontSize: '13px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#4A4A4A',
            }}
          >
            Research & News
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
              maxWidth: '680px',
            }}
          >
            What we publish. What we learn.
          </h1>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              fontSize: '17px',
              color: '#4A4A4A',
              lineHeight: 1.7,
              maxWidth: '540px',
            }}
          >
            Peer-reviewed studies, white papers, and case studies from our clinical and engineering teams.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20">
        <div className="max-w-[1100px] mx-auto px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {research.map((item) => {
              const tag = tagColors[item.tag] || tagColors['Technical'];
              return (
                <button
                  key={item.id}
                  onClick={() => setSelected(item)}
                  className="text-left group transition-all duration-250"
                  style={{
                    background: 'linear-gradient(135deg, #FFFFFF 0%, #F8F7F4 100%)',
                    border: '1px solid #E5E2DB',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)'; e.currentTarget.style.borderColor = '#D0CEC8'; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.04)'; e.currentTarget.style.borderColor = '#E5E2DB'; }}
                >
                  {/* Image */}
                  <div style={{ height: '200px', overflow: 'hidden' }}>
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 500ms ease',
                      }}
                      className="group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {/* Meta row */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '10px',
                            fontWeight: 500,
                            letterSpacing: '0.08em',
                            textTransform: 'uppercase',
                            background: tag.bg,
                            color: tag.color,
                            border: `1px solid ${tag.border}`,
                            borderRadius: '100px',
                            padding: '3px 10px',
                          }}
                        >
                          {item.tag}
                        </span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#8A8A8A', letterSpacing: '0.05em' }}>
                          {item.category}
                        </span>
                      </div>
                      <ArrowUpRight size={16} style={{ color: '#B8B8B8', transition: 'color 150ms' }} className="group-hover:text-[#1D4ED8]" />
                    </div>

                    {/* Title */}
                    <h3
                      className="mb-2"
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 500,
                        fontSize: '20px',
                        letterSpacing: '-0.015em',
                        color: '#0A0A0A',
                        lineHeight: 1.25,
                      }}
                    >
                      {item.title}
                    </h3>

                    {/* Subtitle */}
                    <p
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontWeight: 300,
                        fontSize: '14px',
                        color: '#4A4A4A',
                        lineHeight: 1.6,
                      }}
                    >
                      {item.subtitle}
                    </p>

                    {/* Date */}
                    <p
                      className="mt-4"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        color: '#B8B8B8',
                        letterSpacing: '0.05em',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px',
                      }}
                    >
                      <Calendar size={11} /> {item.date}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />

      {/* Modal */}
      {selected && <Modal item={selected} onClose={() => setSelected(null)} />}
    </div>
  );
};

export default Research;
