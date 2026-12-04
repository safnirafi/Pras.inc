import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { servicesData } from '../data/prasData';
import { FileSpreadsheet, ShieldCheck, TrendingUp, Scale, ArrowRight, Check, X, FileText, ExternalLink } from 'lucide-react';

const iconMap = {
  FileSpreadsheet: FileSpreadsheet,
  ShieldCheck: ShieldCheck,
  TrendingUp: TrendingUp,
  Scale: Scale
};

export default function ServicesSection({ onOpenQuoteModal, mode = 'full', hideHeader = false }) {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedService, setSelectedService] = useState(null);

  const categories = [
    { id: 'all', label: 'Semua Layanan' },
    { id: 'transfer-pricing', label: 'Transfer Pricing' },
    { id: 'tax-advisory', label: 'Tax Advisory' },
    { id: 'financial-advisory', label: 'Advisory & Valuasi' },
    { id: 'legal-services', label: 'Legal Services' }
  ];

  const filteredServices = activeTab === 'all'
    ? servicesData
    : servicesData.filter(s => s.id === activeTab);

  useEffect(() => {
    if (!selectedService) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedService]);

  const isSingleFeatured = filteredServices.length === 1;

  return (
    <section id="services" className="section-padding" style={{ background: '#FFFFFF' }}>
      <div className="container">
        
        {/* Section Header / Filter Tabs */}
        {(!hideHeader || mode === 'full') && (
          <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 48px auto' }}>
            {!hideHeader && (
              <>
                <div className="badge-burgundy" style={{ marginBottom: '16px' }}>
                  <FileSpreadsheet size={16} />
                  <span>Solusi Terintegrasi</span>
                </div>
                <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', marginBottom: '16px' }}>
                  Layanan Konsultasi Utama <span className="text-gradient-burgundy">PRAS inc.</span>
                </h2>
                <p style={{ color: 'var(--color-slate-600)', fontSize: '1.05rem', lineHeight: 1.7 }}>
                  Kami menyediakan strategi perlindungan pajak dan legal yang komprehensif bagi perusahaan dalam merespons regulasi terkini di Indonesia.
                </p>
              </>
            )}

            {/* Category Tabs (Full mode) */}
            {mode === 'full' && (
              <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px', marginTop: hideHeader ? '0' : '32px' }}>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveTab(cat.id)}
                    style={{
                      padding: '10px 22px',
                      borderRadius: 'var(--radius-full)',
                      border: activeTab === cat.id ? 'none' : '1.5px solid var(--color-slate-200)',
                      background: activeTab === cat.id
                        ? 'linear-gradient(135deg, var(--color-burgundy) 0%, var(--color-burgundy-light) 100%)'
                        : '#FFFFFF',
                      color: activeTab === cat.id ? '#FFFFFF' : 'var(--color-slate-700)',
                      fontWeight: '600',
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      transition: 'var(--transition-fast)',
                      boxShadow: activeTab === cat.id ? 'var(--shadow-burgundy)' : 'none'
                    }}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Services Grid */}
        <div className={isSingleFeatured ? '' : 'grid-2'}>
          {filteredServices.map((service) => {
            const IconComponent = iconMap[service.iconName] || FileSpreadsheet;
            const visibleFeatures = isSingleFeatured ? service.features : service.features.slice(0, 4);

            return (
              <div
                key={service.id}
                className={`glass-card ${isSingleFeatured ? 'featured-service-card' : ''}`}
                style={{
                  padding: '36px',
                  display: isSingleFeatured ? 'grid' : 'flex',
                  gridTemplateColumns: isSingleFeatured ? '1fr 1.15fr' : undefined,
                  flexDirection: isSingleFeatured ? undefined : 'column',
                  justifyContent: isSingleFeatured ? undefined : 'space-between',
                  gap: isSingleFeatured ? '36px' : undefined,
                  alignItems: isSingleFeatured ? 'start' : undefined,
                  borderTop: `4px solid ${service.color}`
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                    <div
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '16px',
                        background: service.id === 'tax-advisory' ? 'rgba(217, 158, 43, 0.12)' : 'rgba(140, 32, 32, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: service.color
                      }}
                    >
                      <IconComponent size={28} />
                    </div>
                    <span
                      style={{
                        background: 'rgba(15, 23, 42, 0.05)',
                        color: 'var(--color-slate-700)',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        padding: '6px 12px',
                        borderRadius: 'var(--radius-full)'
                      }}
                    >
                      {service.badge}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.45rem', marginBottom: '12px', color: 'var(--color-slate-900)' }}>
                    {service.category}
                  </h3>

                  <p style={{ color: 'var(--color-slate-600)', fontSize: '0.95rem', marginBottom: isSingleFeatured ? '18px' : '24px', lineHeight: 1.6 }}>
                    {service.shortDesc}
                  </p>

                  {isSingleFeatured && (
                    <p style={{ color: 'var(--color-slate-700)', fontSize: '0.925rem', lineHeight: 1.7, background: 'var(--color-slate-50)', padding: '16px', borderRadius: '12px', borderLeft: `3px solid ${service.color}`, marginBottom: '24px' }}>
                      {service.detailedOverview}
                    </p>
                  )}

                  {isSingleFeatured && (
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                      <button
                        onClick={() => setSelectedService(service)}
                        className="btn-secondary"
                        style={{ padding: '12px 18px', fontSize: '0.875rem' }}
                      >
                        Detail Analisis <ExternalLink size={14} />
                      </button>

                      <button
                        onClick={onOpenQuoteModal}
                        className="btn-primary"
                        style={{ padding: '12px 22px', fontSize: '0.875rem' }}
                      >
                        Konsultasi Layanan Ini <ArrowRight size={14} />
                      </button>
                    </div>
                  )}

                  {!isSingleFeatured && (
                    <div style={{ borderTop: '1px solid var(--color-slate-100)', paddingTop: '20px', marginBottom: '28px' }}>
                      <h4 style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--color-slate-500)', marginBottom: '14px' }}>
                        Cakupan Penanganan Utama:
                      </h4>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {visibleFeatures.map((feat, idx) => (
                          <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.9rem', color: 'var(--color-slate-700)' }}>
                            <Check size={16} style={{ color: service.color, flexShrink: 0, marginTop: '3px' }} />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {isSingleFeatured ? (
                  <div style={{ background: 'var(--color-slate-50)', padding: '24px', borderRadius: '16px', border: '1px solid var(--color-slate-200)' }}>
                    <h4 style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--color-slate-500)', marginBottom: '16px' }}>
                      Seluruh Cakupan Penanganan:
                    </h4>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {visibleFeatures.map((feat, idx) => (
                        <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.925rem', color: 'var(--color-slate-800)', fontWeight: 500 }}>
                          <Check size={16} style={{ color: service.color, flexShrink: 0, marginTop: '3px' }} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <button
                      onClick={() => setSelectedService(service)}
                      className="btn-secondary"
                      style={{ flex: 1, padding: '12px 18px', fontSize: '0.875rem' }}
                    >
                      Detail Analisis <ExternalLink size={14} />
                    </button>

                    <button
                      onClick={onOpenQuoteModal}
                      className="btn-primary"
                      style={{ padding: '12px 20px', fontSize: '0.875rem' }}
                    >
                      Konsultasi <ArrowRight size={14} />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Summary mode link to full Services page */}
        {mode === 'summary' && (
          <div style={{ textAlign: 'center', marginTop: '44px' }}>
            <Link to="/layanan" className="btn-secondary">
              Lihat Rincian Layanan & Alur Pendampingan <ArrowRight size={16} />
            </Link>
          </div>
        )}

        {/* Detailed Service Modal Pop-up */}
        {selectedService && (
          <div className="modal-overlay" onClick={() => setSelectedService(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ padding: '36px' }}>
              <button
                onClick={() => setSelectedService(null)}
                aria-label="Tutup detail layanan"
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  background: 'var(--color-slate-100)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: 'var(--color-slate-700)'
                }}
              >
                <X size={20} />
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: selectedService.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF', flexShrink: 0 }}>
                  {React.createElement(iconMap[selectedService.iconName] || FileSpreadsheet, { size: 24 })}
                </div>
                <div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: selectedService.color }}>PRAS INC. SERVICE EXPLORER</span>
                  <h3 style={{ fontSize: '1.6rem', color: 'var(--color-slate-900)' }}>{selectedService.category}</h3>
                </div>
              </div>

              <div style={{ background: 'var(--color-slate-50)', padding: '20px', borderRadius: '12px', marginBottom: '24px', borderLeft: `4px solid ${selectedService.color}` }}>
                <p style={{ fontSize: '0.975rem', color: 'var(--color-slate-700)', lineHeight: 1.7 }}>
                  {selectedService.detailedOverview}
                </p>
              </div>

              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '14px' }}>Seluruh Fitur & Modul Layanan:</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px', marginBottom: '32px' }}>
                {selectedService.features.map((feat, idx) => (
                  <div key={idx} style={{ background: '#FFFFFF', border: '1px solid var(--color-slate-200)', padding: '12px 14px', borderRadius: '10px', display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.875rem' }}>
                    <Check size={16} style={{ color: selectedService.color, flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ color: 'var(--color-slate-800)', fontWeight: 500 }}>{feat}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '16px', justifyContent: 'flex-end', borderTop: '1px solid var(--color-slate-200)', paddingTop: '20px' }}>
                <button onClick={() => setSelectedService(null)} className="btn-secondary">
                  Tutup
                </button>
                <button
                  onClick={() => {
                    setSelectedService(null);
                    onOpenQuoteModal();
                  }}
                  className="btn-gold"
                >
                  <FileText size={16} /> Minta Penawaran Resmi
                </button>
              </div>
            </div>
          </div>
        )}

      </div>

      <style>{`
        @media (max-width: 992px) {
          .featured-service-card { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
