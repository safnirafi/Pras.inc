import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import Logo from './Logo';
import { Menu, X, PhoneCall, ArrowRight, ShieldCheck } from 'lucide-react';
import { companyInfo } from '../data/prasData';

export default function Header({ onOpenQuoteModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', to: '/' },
    { name: 'Layanan', to: '/layanan' },
    { name: 'Tentang & Tim', to: '/tentang' },
    { name: 'Wawasan DJP', to: '/wawasan' },
    { name: 'Kontak', to: '/kontak' },
  ];

  return (
    <>
      {/* Top Banner Contact Line */}
      <div style={{ background: '#0F172A', color: '#94A3B8', fontSize: '0.825rem', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="container top-banner-inner" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 24px', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#E2E8F0' }}>
              <ShieldCheck size={14} style={{ color: '#D99E2B', flexShrink: 0 }} />
              <span>Spesialis Transfer Pricing & Tax Advisory Terpercaya</span>
            </span>
            <span className="top-banner-hours" style={{ color: '#64748B' }}>|</span>
            <span className="top-banner-hours" style={{ color: '#94A3B8' }}>{companyInfo.contact.hours.weekday}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexShrink: 0 }}>
            <a href={`https://wa.me/${companyInfo.contact.whatsapp}`} target="_blank" rel="noreferrer" style={{ color: '#F3BA45', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px', fontWeight: '600' }}>
              <PhoneCall size={13} />
              {companyInfo.contact.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: isScrolled ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: isScrolled ? '1px solid rgba(140, 32, 32, 0.15)' : '1px solid rgba(226, 232, 240, 0.8)',
          transition: 'var(--transition-normal)',
          boxShadow: isScrolled ? '0 10px 30px rgba(15, 23, 42, 0.08)' : 'none'
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 24px' }}>
          {/* Logo */}
          <Link to="/" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: 'none' }}>
            <Logo height={44} />
          </Link>

          {/* Desktop Nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '28px' }} className="desktop-nav">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}
                style={({ isActive }) => ({
                  color: isActive ? 'var(--color-burgundy)' : 'var(--color-slate-800)',
                  fontWeight: isActive ? '700' : '600',
                  fontSize: '0.925rem',
                  textDecoration: 'none',
                  padding: '6px 0',
                  borderBottom: isActive ? '2px solid var(--color-burgundy)' : '2px solid transparent',
                  transition: 'var(--transition-fast)',
                })}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Header Action Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={onOpenQuoteModal}
              className="btn-gold header-cta-btn"
              style={{ padding: '10px 20px', fontSize: '0.875rem' }}
            >
              Jadwalkan Konsultasi <ArrowRight size={15} />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              style={{
                background: 'transparent',
                border: '1px solid var(--color-slate-200)',
                padding: '8px',
                borderRadius: '8px',
                cursor: 'pointer',
                color: 'var(--color-slate-800)',
                display: 'none'
              }}
              className="mobile-menu-btn"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div
            style={{
              background: '#FFFFFF',
              borderTop: '1px solid var(--color-slate-200)',
              padding: '20px 24px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              boxShadow: 'var(--shadow-xl)'
            }}
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                style={({ isActive }) => ({
                  color: isActive ? 'var(--color-burgundy)' : 'var(--color-slate-800)',
                  fontWeight: isActive ? '700' : '600',
                  fontSize: '1.05rem',
                  textDecoration: 'none',
                  padding: '8px 0',
                  borderBottom: '1px solid var(--color-slate-100)'
                })}
              >
                {link.name}
              </NavLink>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuoteModal();
              }}
              className="btn-gold"
              style={{ marginTop: '8px', width: '100%' }}
            >
              Jadwalkan Konsultasi <ArrowRight size={15} />
            </button>
          </div>
        )}
      </header>

      <style>{`
        .nav-link-item:hover {
          color: var(--color-burgundy) !important;
        }
        @media (max-width: 992px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .top-banner-hours { display: none !important; }
        }
        @media (max-width: 576px) {
          .header-cta-btn { display: none !important; }
          .top-banner-inner { font-size: 0.75rem; flex-direction: column; align-items: flex-start !important; gap: 4px !important; }
        }
      `}</style>
    </>
  );
}
