import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { companyInfo } from '../data/prasData';
import { ArrowUp, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#0F172A', color: '#94A3B8', paddingTop: '70px', paddingBottom: '36px', borderTop: '4px solid var(--color-burgundy)' }}>
      <div className="container">
        
        {/* Top Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.2fr', gap: '40px', marginBottom: '56px' }} className="footer-grid">
          
          {/* Col 1: Brand */}
          <div>
            <div style={{ marginBottom: '20px' }}>
              <Logo height={44} variant="light" />
            </div>
            <p style={{ fontSize: '0.9rem', color: '#CBD5E1', lineHeight: 1.7, marginBottom: '20px', maxWidth: '360px' }}>
              {companyInfo.shortDesc}
            </p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(217, 158, 43, 0.15)', color: 'var(--color-gold)', padding: '6px 14px', borderRadius: 'var(--radius-full)', fontSize: '0.8rem', fontWeight: 700 }}>
              <ShieldCheck size={14} /> Motto: "{companyInfo.motto}"
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 style={{ fontSize: '1rem', color: '#FFFFFF', marginBottom: '20px', letterSpacing: '0.5px' }}>Navigasi Situs</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.875rem' }}>
              <li><Link to="/" className="footer-link">Beranda</Link></li>
              <li><Link to="/layanan" className="footer-link">Layanan Konsultasi</Link></li>
              <li><Link to="/tentang" className="footer-link">Tentang & Tim Eksekutif</Link></li>
              <li><Link to="/wawasan" className="footer-link">Wawasan & Regulasi DJP</Link></li>
              <li><Link to="/kontak" className="footer-link">Kontak & Lokasi</Link></li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <h4 style={{ fontSize: '1rem', color: '#FFFFFF', marginBottom: '20px', letterSpacing: '0.5px' }}>Rumpun Layanan</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.875rem' }}>
              <li><Link to="/layanan" className="footer-link">Transfer Pricing (PMK 172)</Link></li>
              <li><Link to="/layanan" className="footer-link">Tax Audit Defense & SP2DK</Link></li>
              <li><Link to="/layanan" className="footer-link">Tax Objection & Banding</Link></li>
              <li><Link to="/layanan" className="footer-link">Enterprise Valuation</Link></li>
              <li><Link to="/layanan" className="footer-link">Royalty & Loan Benchmarking</Link></li>
              <li><Link to="/layanan" className="footer-link">Corporate Legal Services</Link></li>
            </ul>
          </div>

          {/* Col 4: Contact Brief */}
          <div>
            <h4 style={{ fontSize: '1rem', color: '#FFFFFF', marginBottom: '20px', letterSpacing: '0.5px' }}>Kantor Bogor</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.875rem' }}>
              <div style={{ display: 'flex', gap: '10px' }}>
                <MapPin size={16} style={{ color: 'var(--color-burgundy-light)', flexShrink: 0, marginTop: '3px' }} />
                <span>Jalan Pandu Raya No. 21, Tegal Gundil, Bogor Utara 16152</span>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <Phone size={16} style={{ color: 'var(--color-gold)', flexShrink: 0 }} />
                <span>+62 856-1116-888</span>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <Mail size={16} style={{ color: 'var(--color-gold)', flexShrink: 0 }} />
                <span>corporate.secretary@pras.inc</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            fontSize: '0.825rem'
          }}
        >
          <div>
            © {new Date().getFullYear()} <strong>PRAS inc.</strong> All rights reserved. Devoted to You.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <span>Kebijakan Privasi</span>
            <span>Syarat & Ketentuan Layanan</span>
            <button
              onClick={scrollToTop}
              aria-label="Kembali ke atas"
              style={{
                background: 'var(--color-burgundy)',
                color: '#FFF',
                border: 'none',
                borderRadius: '50%',
                width: '36px',
                height: '36px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'var(--transition-fast)'
              }}
              title="Kembali ke Atas"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 576px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
