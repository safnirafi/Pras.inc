import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Award, FileText, CheckCircle2 } from 'lucide-react';
import { companyInfo } from '../data/prasData';

export default function Hero({ onOpenQuoteModal }) {
  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        background: 'linear-gradient(180deg, #F8FAFC 0%, #EDF2F7 100%)',
        paddingTop: '70px',
        paddingBottom: '90px',
        overflow: 'hidden'
      }}
    >
      {/* Background Decorative Glow Blobs */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: '550px',
          height: '550px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(140, 32, 32, 0.12) 0%, rgba(255, 255, 255, 0) 70%)',
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-10%',
          left: '-5%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(217, 158, 43, 0.15) 0%, rgba(255, 255, 255, 0) 70%)',
          pointerEvents: 'none'
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '48px', alignItems: 'center' }} className="hero-grid">
          
          {/* Left Column: Headline & Content */}
          <div className="animate-fade-in">
            {/* Top Badge */}
            <div className="badge-burgundy" style={{ marginBottom: '20px' }}>
              <ShieldCheck size={16} />
              <span>Boutique Transfer Pricing & Tax Firm</span>
            </div>

            {/* Main Headline */}
            <h1 style={{ fontSize: 'clamp(2.3rem, 4.5vw, 3.6rem)', fontWeight: 800, color: 'var(--color-slate-900)', marginBottom: '24px', letterSpacing: '-0.02em', lineHeight: 1.15 }}>
              Navigasi Kompleksitas <br />
              <span className="text-gradient-burgundy">Transfer Pricing</span> & <br />
              <span className="text-gradient-gold">Pajak Korporasi</span>
            </h1>

            {/* Paragraph */}
            <p style={{ fontSize: '1.125rem', color: 'var(--color-slate-600)', marginBottom: '36px', maxWidth: '580px', lineHeight: 1.7 }}>
              {companyInfo.shortDesc} Didukung pengalaman belasan tahun mendampingi sengketa audit DJP dan pengujian <em>Arm’s Length Principle</em> secara presisi.
            </p>

            {/* CTA Group */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '40px' }}>
              <Link to="/layanan" className="btn-primary">
                Jelajahi Layanan <ArrowRight size={18} />
              </Link>

              <button onClick={onOpenQuoteModal} className="btn-gold">
                Jadwalkan Konsultasi <FileText size={18} />
              </button>
            </div>

            {/* Trust Highlights */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap', paddingTop: '20px', borderTop: '1px solid var(--color-slate-200)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-slate-700)', fontWeight: 600, fontSize: '0.9rem' }}>
                <CheckCircle2 size={18} style={{ color: 'var(--color-burgundy)' }} /> PMK 172/2023 Compliant
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-slate-700)', fontWeight: 600, fontSize: '0.9rem' }}>
                <CheckCircle2 size={18} style={{ color: 'var(--color-gold)' }} /> STAN & UGM Alumni Lead
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-slate-700)', fontWeight: 600, fontSize: '0.9rem' }}>
                <CheckCircle2 size={18} style={{ color: 'var(--color-burgundy)' }} /> Global Benchmarking
              </div>
            </div>
          </div>

          {/* Right Column: Visual Card Showcase */}
          <div style={{ position: 'relative' }}>
            {/* Main Featured Executive Card */}
            <div
              className="glass-card"
              style={{
                padding: '36px',
                background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.9) 100%)',
                border: '2px solid rgba(140, 32, 32, 0.15)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div style={{ position: 'absolute', top: 0, right: 0, width: '120px', height: '120px', background: 'linear-gradient(135deg, rgba(217, 158, 43, 0.2) 0%, transparent 70%)', borderRadius: '0 0 0 100px' }} />

              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '24px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--color-burgundy)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF' }}>
                  <Award size={26} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-slate-900)' }}>PRAS inc. Core Values</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-burgundy)', fontWeight: 600 }}>Motto: "{companyInfo.motto}"</p>
                </div>
              </div>

              {/* Managing Partner Brief Spotlight */}
              <div style={{ background: 'rgba(15, 23, 42, 0.03)', padding: '20px', borderRadius: '14px', marginBottom: '24px', borderLeft: '4px solid var(--color-burgundy)' }}>
                <p style={{ fontSize: '0.925rem', color: 'var(--color-slate-800)', fontWeight: 600, fontStyle: 'italic', marginBottom: '8px' }}>
                  "Kami berkomitmen penuh mendampingi setiap langkah bisnis Anda dalam mencapai kepatuhan pajak optimal tanpa mengorbankan pertumbuhan perusahaan."
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-slate-900)' }}>Prasetyono Hendriarto</span>
                  <span style={{ fontSize: '0.75rem', background: 'var(--color-gold)', color: '#000', padding: '2px 8px', borderRadius: '6px', fontWeight: 700 }}>Managing Partner</span>
                </div>
              </div>

              {/* Mini Interactive Certifications Ribbon */}
              <div style={{ fontSize: '0.8rem', color: 'var(--color-slate-500)', fontWeight: 600, marginBottom: '10px' }}>
                Sertifikasi Eksekutif Utama:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '24px' }}>
                {['CPA (Aust.)', 'CFA', 'CRM', 'CRMP', 'QRAP', 'CVM', 'CERT-IFRS', 'CBV'].map((cert) => (
                  <span key={cert} style={{ background: '#FFFFFF', border: '1px solid var(--color-slate-200)', fontSize: '0.75rem', fontWeight: 700, padding: '4px 10px', borderRadius: '6px', color: 'var(--color-slate-700)' }}>
                    {cert}
                  </span>
                ))}
              </div>

              {/* Integrated Highlight Metrics Strip */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '12px', paddingTop: '20px', borderTop: '1px solid var(--color-slate-200)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#FFFFFF', padding: '12px 14px', borderRadius: '12px', border: '1px solid var(--color-slate-200)' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(140, 32, 32, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-burgundy)', flexShrink: 0 }}>
                    <FileText size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--color-burgundy)', lineHeight: 1.1 }}>500+</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--color-slate-500)', fontWeight: 600 }}>Dokumen TP Selesai</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#0F172A', padding: '12px 14px', borderRadius: '12px', color: '#FFFFFF' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(217, 158, 43, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-gold)', flexShrink: 0 }}>
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--color-gold)', lineHeight: 1.1 }}>99.8%</div>
                    <div style={{ fontSize: '0.72rem', color: '#94A3B8', fontWeight: 600 }}>Audit Defense Rate</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Dynamic Business Stats Banner */}
        <div
          style={{
            marginTop: '80px',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '24px',
            background: '#FFFFFF',
            padding: '32px',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-md)',
            border: '1px solid var(--color-slate-200)'
          }}
          className="hero-stats-banner"
        >
          {companyInfo.stats.map((stat, idx) => (
            <div key={idx} style={{ textAlign: 'center', borderRight: idx < 3 ? '1px solid var(--color-slate-200)' : 'none', padding: '0 12px' }}>
              <div style={{ fontSize: '2.2rem', fontWeight: 800, color: idx % 2 === 0 ? 'var(--color-burgundy)' : 'var(--color-gold-dark)', lineHeight: 1.1 }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-slate-800)', marginTop: '6px' }}>
                {stat.label}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-slate-500)', marginTop: '4px' }}>
                {stat.subtext}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .hero-stats-banner { grid-template-columns: repeat(2, 1fr) !important; gap: 20px !important; }
          .hero-stats-banner > div { border-right: none !important; }
        }
        @media (max-width: 576px) {
          .hero-stats-banner { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
