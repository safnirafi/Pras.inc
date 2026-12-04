import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ServicesSection from '../components/ServicesSection';
import WhyChooseUs from '../components/WhyChooseUs';
import ClientsSection from '../components/ClientsSection';
import { ArrowRight, MessageSquare, BookOpen } from 'lucide-react';

export default function HomePage({ onOpenQuoteModal }) {
  return (
    <>
      <Hero onOpenQuoteModal={onOpenQuoteModal} />
      <ServicesSection onOpenQuoteModal={onOpenQuoteModal} mode="summary" />
      <WhyChooseUs />
      <ClientsSection />

      {/* Executive Closing CTA Banner */}
      <section className="section-padding" style={{ background: '#FFFFFF', paddingTop: '80px', paddingBottom: '80px' }}>
        <div className="container">
          <div
            style={{
              background: 'linear-gradient(135deg, var(--color-burgundy) 0%, var(--color-burgundy-dark) 100%)',
              borderRadius: 'var(--radius-lg)',
              padding: '48px 44px',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '32px',
              flexWrap: 'wrap',
              boxShadow: 'var(--shadow-burgundy)'
            }}
          >
            <div style={{ maxWidth: '640px' }}>
              <span
                className="badge-gold"
                style={{
                  background: 'rgba(217, 158, 43, 0.2)',
                  color: '#F3BA45',
                  borderColor: 'rgba(217, 158, 43, 0.4)',
                  marginBottom: '14px'
                }}
              >
                SIAP MENDAMPINGI BISNIS ANDA
              </span>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: '#FFFFFF', marginBottom: '12px' }}>
                Diskusikan Strategi Transfer Pricing & Perpajakan Perusahaan Anda
              </h2>
              <p style={{ color: '#E2E8F0', fontSize: '1rem', lineHeight: 1.7 }}>
                Jadwalkan sesi konsultasi rahasia bersama tim konsultan PRAS inc. atau pelajari pembaruan regulasi DJP terkini.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <button onClick={onOpenQuoteModal} className="btn-gold">
                <MessageSquare size={17} /> Jadwalkan Konsultasi
              </button>
              <Link
                to="/wawasan"
                className="btn-secondary"
                style={{ background: 'rgba(255, 255, 255, 0.1)', color: '#FFFFFF', borderColor: 'rgba(255, 255, 255, 0.25)' }}
              >
                <BookOpen size={17} /> Baca Regulasi DJP <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
