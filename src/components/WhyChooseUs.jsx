import React from 'react';
import { Link } from 'react-router-dom';
import { Award, ShieldCheck, HeartHandshake, Zap, Building2, ArrowRight } from 'lucide-react';

export default function WhyChooseUs() {
  const pillars = [
    {
      num: '01',
      icon: HeartHandshake,
      title: 'Devoted to You (Boutique Approach)',
      desc: 'Setiap klien korporasi ditangani langsung oleh Managing Partner & Senior Specialist dengan pendekatan berdedikasi dan terpersonalisasi.',
      accent: 'var(--color-gold)'
    },
    {
      num: '02',
      icon: ShieldCheck,
      title: 'Kombinasi Akuntansi & Hukum',
      desc: 'Memadukan keahlian akuntansi STAN, ekonomi UGM, dan gelar Hukum untuk perlindungan menyeluruh dalam sengketa pajak.',
      accent: 'var(--color-burgundy-light)'
    },
    {
      num: '03',
      icon: Zap,
      title: 'Respon Cepat & Aksesibel',
      desc: 'Komunikasi langsung tanpa birokrasi berbelit. Tim kami siap merespons pertanyaan dan audit SP2DK DJP dalam hitungan jam.',
      accent: 'var(--color-gold)'
    },
    {
      num: '04',
      icon: Building2,
      title: 'Reputasi & Kepatuhan Teruji',
      desc: 'Rekam jejak lebih dari 500 dokumen Transfer Pricing tersusun presisi sesuai standar PMK 172/2023 dan pedoman BEPS OECD.',
      accent: 'var(--color-burgundy-light)'
    }
  ];

  return (
    <section
      id="why-us"
      className="section-padding"
      style={{
        background: 'linear-gradient(180deg, #0B132B 0%, #16203C 100%)',
        color: '#FFFFFF',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Subtle Ambient Glow */}
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          right: '-10%',
          width: '480px',
          height: '480px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(217, 158, 43, 0.12) 0%, transparent 70%)',
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-20%',
          left: '-10%',
          width: '440px',
          height: '440px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(140, 32, 32, 0.2) 0%, transparent 70%)',
          pointerEvents: 'none'
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '0.95fr 1.15fr',
            gap: '48px',
            alignItems: 'start'
          }}
          className="why-us-layout"
        >
          {/* Left Column: Narrative + Executive CTA Card */}
          <div>
            <div
              className="badge-gold"
              style={{
                marginBottom: '18px',
                background: 'rgba(217, 158, 43, 0.15)',
                color: '#F3BA45',
                borderColor: 'rgba(217, 158, 43, 0.35)'
              }}
            >
              <Award size={16} />
              <span>Mengapa Pilihan Utama Klien</span>
            </div>

            <h2 style={{ fontSize: 'clamp(2rem, 3.4vw, 2.75rem)', color: '#FFFFFF', marginBottom: '20px', lineHeight: 1.2 }}>
              Nilai Utama & Motto <br />
              <span className="text-gradient-gold">"Devoted to You"</span>
            </h2>

            <p style={{ color: '#CBD5E1', fontSize: '1.05rem', lineHeight: 1.75, marginBottom: '36px' }}>
              Sebagai boutique consulting firm di Bogor, keamanan posisi perpajakan dan ketenangan operasional bisnis Anda adalah prioritas absolut dalam setiap analisis kami.
            </p>

            {/* Executive Callout Box */}
            <div
              style={{
                background: 'linear-gradient(135deg, rgba(140, 32, 32, 0.92) 0%, rgba(102, 18, 18, 0.96) 100%)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                borderRadius: 'var(--radius-lg)',
                padding: '32px',
                boxShadow: 'var(--shadow-xl)'
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.8px',
                  textTransform: 'uppercase',
                  color: '#F3BA45',
                  marginBottom: '10px'
                }}
              >
                Reputasi Terjaga & Rahasia Terjamin
              </span>
              <h3 style={{ fontSize: '1.35rem', color: '#FFFFFF', marginBottom: '10px', lineHeight: 1.35 }}>
                Membutuhkan Review Pajak atau Pendampingan Audit DJP?
              </h3>
              <p style={{ color: '#E2E8F0', fontSize: '0.925rem', lineHeight: 1.65, marginBottom: '22px' }}>
                Tim ahli PRAS inc. siap menelaah posisi perpajakan dan dokumentasi Transfer Pricing perusahaan Anda secara menyeluruh.
              </p>
              <Link to="/kontak" className="btn-gold" style={{ width: '100%', padding: '14px 24px' }}>
                Hubungi Konsultasi Sekarang <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Right Column: 4 Numbered Architectural Pillars */}
          <div className="grid-2" style={{ gap: '20px' }}>
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.num}
                  className="glass-card-dark pillar-card"
                  style={{
                    padding: '28px 24px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                    transition: 'var(--transition-normal)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '12px',
                        background: p.accent === 'var(--color-gold)' ? 'rgba(217, 158, 43, 0.15)' : 'rgba(166, 43, 43, 0.25)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: p.accent === 'var(--color-gold)' ? '#F3BA45' : '#FCA5A5'
                      }}
                    >
                      <Icon size={22} />
                    </div>
                    <span
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.5rem',
                        fontWeight: 800,
                        color: 'rgba(255, 255, 255, 0.18)',
                        letterSpacing: '-0.02em'
                      }}
                    >
                      {p.num}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.125rem', color: '#FFFFFF', lineHeight: 1.35 }}>
                    {p.title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: '#CBD5E1', lineHeight: 1.65 }}>
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .pillar-card:hover {
          background: rgba(255, 255, 255, 0.07) !important;
          border-color: rgba(217, 158, 43, 0.4) !important;
          transform: translateY(-4px);
        }
        @media (max-width: 992px) {
          .why-us-layout { grid-template-columns: 1fr !important; gap: 36px !important; }
        }
      `}</style>
    </section>
  );
}
