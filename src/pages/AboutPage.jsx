import React from 'react';
import PageHeader from '../components/PageHeader';
import WhyChooseUs from '../components/WhyChooseUs';
import TeamSection from '../components/TeamSection';
import { companyInfo } from '../data/prasData';
import { ShieldCheck, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      <PageHeader
        badge="Profil & Tim Ahli"
        title="Mengenal Lebih Dekat"
        highlight="PRAS inc."
        description="Boutique consulting firm yang memadukan keahlian perpajakan, akuntansi, valuasi bisnis, dan hukum korporasi dengan pendekatan personal 'Devoted to You'."
        breadcrumbs={[
          { label: 'Beranda', to: '/' },
          { label: 'Tentang & Tim' }
        ]}
      />

      {/* Company Overview & Key Figures */}
      <section className="section-padding" style={{ background: '#FFFFFF' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.15fr 0.85fr',
              gap: '48px',
              alignItems: 'center'
            }}
            className="about-overview-grid"
          >
            <div>
              <div className="badge-burgundy" style={{ marginBottom: '16px' }}>
                <ShieldCheck size={15} />
                <span>Profil Perusahaan</span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)', marginBottom: '18px' }}>
                Mitra Strategis Kepatuhan & <span className="text-gradient-burgundy">Ketahanan Bisnis</span>
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--color-slate-700)', lineHeight: 1.8, marginBottom: '18px' }}>
                {companyInfo.fullDesc}
              </p>
              <div
                style={{
                  background: 'var(--color-slate-50)',
                  padding: '18px 22px',
                  borderRadius: 'var(--radius-md)',
                  borderLeft: '4px solid var(--color-gold)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px'
                }}
              >
                <Award size={26} style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-burgundy)' }}>
                    {companyInfo.legalName}
                  </div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--color-slate-800)' }}>
                    {companyInfo.tagline}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid-2" style={{ gap: '18px' }}>
              {companyInfo.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="glass-card"
                  style={{
                    padding: '24px 20px',
                    background: '#FFFFFF',
                    borderTop: `3px solid ${idx % 2 === 0 ? 'var(--color-burgundy)' : 'var(--color-gold)'}`
                  }}
                >
                  <div style={{ fontSize: '2rem', fontWeight: 800, color: idx % 2 === 0 ? 'var(--color-burgundy)' : 'var(--color-gold-dark)', lineHeight: 1.1 }}>
                    {stat.value}
                  </div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-slate-900)', marginTop: '8px' }}>
                    {stat.label}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-slate-500)', marginTop: '4px', lineHeight: 1.5 }}>
                    {stat.subtext}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 992px) {
            .about-overview-grid { grid-template-columns: 1fr !important; gap: 36px !important; }
          }
        `}</style>
      </section>

      <WhyChooseUs />
      <TeamSection />
    </>
  );
}
