import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import InsightsPage from './pages/InsightsPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import ContactPage from './pages/ContactPage';
import { X, Send, ShieldCheck } from 'lucide-react';
import { companyInfo } from './data/prasData';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [modalForm, setModalForm] = useState({
    name: '',
    company: '',
    phone: '',
    service: 'Transfer Pricing (Master/Local File)'
  });

  useEffect(() => {
    if (!quoteModalOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setQuoteModalOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [quoteModalOpen]);

  const handleModalSubmit = (e) => {
    e.preventDefault();
    const text = `Halo PRAS inc., request konsultasi dari Website Quick Modal:
- Nama: ${modalForm.name}
- Perusahaan: ${modalForm.company}
- No. WhatsApp: ${modalForm.phone}
- Layanan yang Diinginkan: ${modalForm.service}`;

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${companyInfo.contact.whatsapp}?text=${encoded}`, '_blank');
    setQuoteModalOpen(false);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <Header onOpenQuoteModal={() => setQuoteModalOpen(true)} />

        {/* Page Routes */}
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage onOpenQuoteModal={() => setQuoteModalOpen(true)} />} />
            <Route path="/layanan" element={<ServicesPage onOpenQuoteModal={() => setQuoteModalOpen(true)} />} />
            <Route path="/tentang" element={<AboutPage />} />
            <Route path="/wawasan" element={<InsightsPage onOpenQuoteModal={() => setQuoteModalOpen(true)} />} />
            <Route path="/wawasan/:slug" element={<ArticleDetailPage onOpenQuoteModal={() => setQuoteModalOpen(true)} />} />
            <Route path="/kontak" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />

      {/* Global Quick Consultation / Quote Request Modal */}
      {quoteModalOpen && (
        <div className="modal-overlay" onClick={() => setQuoteModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ padding: '36px', maxWidth: '540px' }}>
            <button
              onClick={() => setQuoteModalOpen(false)}
              aria-label="Tutup modal konsultasi"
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

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <ShieldCheck size={24} style={{ color: 'var(--color-burgundy)' }} />
              <h3 style={{ fontSize: '1.4rem', color: 'var(--color-slate-900)' }}>Jadwalkan Konsultasi</h3>
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--color-slate-600)', marginBottom: '24px' }}>
              Tim konsultan PRAS inc. akan segera merespons dan menyiapkan analisis kebutuhan perusahaan Anda.
            </p>

            <form onSubmit={handleModalSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-slate-700)', display: 'block', marginBottom: '6px' }}>
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Budi Santoso"
                  value={modalForm.name}
                  onChange={(e) => setModalForm({ ...modalForm, name: e.target.value })}
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--color-slate-300)', fontSize: '0.9rem' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-slate-700)', display: 'block', marginBottom: '6px' }}>
                  Nama Perusahaan / Korporasi *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: PT Industri Nusantara"
                  value={modalForm.company}
                  onChange={(e) => setModalForm({ ...modalForm, company: e.target.value })}
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--color-slate-300)', fontSize: '0.9rem' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-slate-700)', display: 'block', marginBottom: '6px' }}>
                  Nomor Telepon / WhatsApp Active *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="0812xxxxxxxx"
                  value={modalForm.phone}
                  onChange={(e) => setModalForm({ ...modalForm, phone: e.target.value })}
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--color-slate-300)', fontSize: '0.9rem' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-slate-700)', display: 'block', marginBottom: '6px' }}>
                  Pilih Layanan Utama
                </label>
                <select
                  value={modalForm.service}
                  onChange={(e) => setModalForm({ ...modalForm, service: e.target.value })}
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--color-slate-300)', fontSize: '0.9rem', background: '#FFF' }}
                >
                  <option value="Transfer Pricing (Master/Local File)">Transfer Pricing (Master / Local File PMK 172)</option>
                  <option value="Tax Audit & SP2DK Defense">Pendampingan Audit Pajak DJP & SP2DK</option>
                  <option value="Tax Objection & Banding">Keberatan & Banding Pengadilan Pajak</option>
                  <option value="Benchmarking Royalti/Bunga">Benchmarking Royalti & Bunga Pinjaman Afiliasi</option>
                  <option value="Valuation & Feasibility Study">Valuasi Usaha & Studi Kelayakan Bisnis</option>
                  <option value="Corporate Legal Advisory">Corporate Legal Services & License</option>
                </select>
              </div>

              <button type="submit" className="btn-gold" style={{ marginTop: '8px', justifyContent: 'center' }}>
                Kirim via WhatsApp Direct <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      )}
      </div>
    </BrowserRouter>
  );
}
