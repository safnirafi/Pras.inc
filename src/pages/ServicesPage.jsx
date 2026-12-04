import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import ServicesSection from '../components/ServicesSection';
import { serviceProcessSteps, serviceFaqs } from '../data/prasData';
import { ChevronDown, ArrowRight, ShieldCheck } from 'lucide-react';

export default function ServicesPage({ onOpenQuoteModal }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <PageHeader
        badge="Solusi Terintegrasi"
        title="Layanan Konsultasi Utama"
        highlight="PRAS inc."
        description="Strategi Transfer Pricing, Tax Advisory, Valuasi Usaha, dan Corporate Legal Services yang dirancang khusus untuk kepastian hukum dan kepatuhan bisnis Anda."
        breadcrumbs={[
          { label: 'Beranda', to: '/' },
          { label: 'Layanan' }
        ]}
      />

      <ServicesSection onOpenQuoteModal={onOpenQuoteModal} mode="full" hideHeader />

      {/* 4-Step Methodology Band */}
      <section
        className="section-padding"
        style={{
          background: 'linear-gradient(180deg, #0B132B 0%, #16203C 100%)',
          color: '#FFFFFF'
        }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 48px auto' }}>
            <div
              className="badge-gold"
              style={{
                marginBottom: '16px',
                background: 'rgba(217, 158, 43, 0.16)',
                color: '#F3BA45',
                borderColor: 'rgba(217, 158, 43, 0.35)'
              }}
            >
              <span>Metodologi Kerja</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.5rem)', color: '#FFFFFF', marginBottom: '14px' }}>
              Alur Pendampingan <span className="text-gradient-gold">Terstruktur & Presisi</span>
            </h2>
            <p style={{ color: '#CBD5E1', fontSize: '1rem', lineHeight: 1.7 }}>
              Setiap penugasan dijalankan secara sistematis dari pemetaan risiko hingga pendampingan pemeriksaan.
            </p>
          </div>

          <div className="grid-4">
            {serviceProcessSteps.map((item) => (
              <div
                key={item.step}
                className="glass-card-dark"
                style={{
                  padding: '28px 24px',
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.75rem',
                    fontWeight: 800,
                    color: 'var(--color-gold)',
                    lineHeight: 1
                  }}
                >
                  {item.step}
                </span>
                <h3 style={{ fontSize: '1.15rem', color: '#FFFFFF', lineHeight: 1.35 }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#CBD5E1', lineHeight: 1.65 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding" style={{ background: '#F8FAFC' }}>
        <div className="container" style={{ maxWidth: '880px' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div className="badge-burgundy" style={{ marginBottom: '14px' }}>
              <ShieldCheck size={15} />
              <span>Pertanyaan Umum</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.3rem)' }}>
              Informasi Seputar <span className="text-gradient-burgundy">Layanan Konsultasi</span>
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '44px' }}>
            {serviceFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="glass-card"
                  style={{
                    background: '#FFFFFF',
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    borderLeft: isOpen ? '4px solid var(--color-burgundy)' : '1px solid var(--color-slate-200)'
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    style={{
                      width: '100%',
                      padding: '20px 24px',
                      background: 'transparent',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '16px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.05rem',
                      fontWeight: 700,
                      color: 'var(--color-slate-900)'
                    }}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={20}
                      style={{
                        color: 'var(--color-burgundy)',
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'var(--transition-fast)'
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div style={{ padding: '0 24px 20px', fontSize: '0.95rem', color: 'var(--color-slate-600)', lineHeight: 1.7 }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center' }}>
            <button onClick={onOpenQuoteModal} className="btn-gold">
              Konsultasikan Kebutuhan Perusahaan Anda <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
