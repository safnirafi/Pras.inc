import React, { useState } from 'react';
import { companyInfo } from '../data/prasData';
import { MapPin, Phone, Clock, Send, MessageSquare, CheckCircle2, ExternalLink } from 'lucide-react';

export default function ContactSection({ hideHeader = false }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Halo PRAS inc., pesan dari Website Redesign Form:
- Nama: ${formData.firstName} ${formData.lastName}
- Email: ${formData.email}
- Subjek: ${formData.subject}
- Pesan: ${formData.message}`;

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${companyInfo.contact.whatsapp}?text=${encoded}`, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding" style={{ background: '#F8FAFC' }}>
      <div className="container">
        
        {/* Section Header */}
        {!hideHeader && (
          <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 56px auto' }}>
            <div className="badge-burgundy" style={{ marginBottom: '16px' }}>
              <MessageSquare size={16} />
              <span>Hubungi Kami</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', marginBottom: '16px' }}>
              Konsultasikan Kebutuhan Pajak <span className="text-gradient-burgundy">Perusahaan Anda</span>
            </h2>
            <p style={{ color: 'var(--color-slate-600)', fontSize: '1.05rem' }}>
              Kantor boutique consulting PRAS inc. berlokasi strategis di Jalan Pandu Raya, Bogor. Hubungi tim sekretariat korporasi kami untuk penjadwalan diskusi.
            </p>
          </div>
        )}

        {/* Info Cards Row */}
        <div className="grid-3" style={{ marginBottom: '48px' }}>
          {/* Address Card */}
          <div className="glass-card" style={{ padding: '28px', borderTop: '4px solid var(--color-burgundy)' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(140, 32, 32, 0.1)', color: 'var(--color-burgundy)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
              <MapPin size={24} />
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--color-slate-900)' }}>Alamat Kantor</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-slate-600)', lineHeight: 1.6 }}>
              {companyInfo.contact.address}
            </p>
          </div>

          {/* Contact Card */}
          <div className="glass-card" style={{ padding: '28px', borderTop: '4px solid var(--color-gold)' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(217, 158, 43, 0.15)', color: 'var(--color-gold-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
              <Phone size={24} />
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--color-slate-900)' }}>Kontak Direct & WA</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-slate-600)', marginBottom: '4px' }}>
              <strong>WA:</strong> {companyInfo.contact.phone}
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-slate-600)' }}>
              <strong>Email:</strong> {companyInfo.contact.email}
            </p>
          </div>

          {/* Operating Hours Card */}
          <div className="glass-card" style={{ padding: '28px', borderTop: '4px solid var(--color-slate-800)' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(15, 23, 42, 0.08)', color: 'var(--color-slate-800)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
              <Clock size={24} />
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--color-slate-900)' }}>Jam Operasional</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-slate-600)', marginBottom: '2px' }}>
              {companyInfo.contact.hours.weekday}
            </p>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-slate-600)', marginBottom: '2px' }}>
              {companyInfo.contact.hours.saturday}
            </p>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-slate-500)', fontStyle: 'italic' }}>
              {companyInfo.contact.hours.sunday}
            </p>
          </div>
        </div>

        {/* Interactive Form & Maps Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '32px' }} className="contact-grid">
          
          {/* Form */}
          <div className="glass-card" style={{ padding: '36px' }}>
            <h3 style={{ fontSize: '1.35rem', marginBottom: '8px', color: 'var(--color-slate-900)' }}>Kirim Pesan Resmi</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-slate-600)', marginBottom: '24px' }}>
              Isi formulir di bawah ini untuk terhubung langsung dengan Sekretariat Korporasi PRAS inc.
            </p>

            {submitted ? (
              <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid var(--color-success)', padding: '24px', borderRadius: '12px', textAlign: 'center' }}>
                <CheckCircle2 size={40} style={{ color: 'var(--color-success)', marginBottom: '12px' }} />
                <h4 style={{ fontSize: '1.2rem', color: 'var(--color-slate-900)' }}>Pesan Berhasil Dikirim!</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-slate-600)', marginTop: '6px' }}>
                  Aplikasi WhatsApp Anda telah dibuka secara otomatis. Tim kami akan segera menindaklanjuti permintaan Anda.
                </p>
                <button onClick={() => setSubmitted(false)} className="btn-secondary" style={{ marginTop: '16px' }}>
                  Kirim Pesan Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="form-name-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-slate-700)', display: 'block', marginBottom: '6px' }}>Nama Depan *</label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--color-slate-300)', fontSize: '0.9rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-slate-700)', display: 'block', marginBottom: '6px' }}>Nama Belakang</label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--color-slate-300)', fontSize: '0.9rem' }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-slate-700)', display: 'block', marginBottom: '6px' }}>Email Perusahaan *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--color-slate-300)', fontSize: '0.9rem' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-slate-700)', display: 'block', marginBottom: '6px' }}>Topik / Subjek Perihal *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Dokumen TP PMK 172 / Audit SP2DK / Restrukturisasi"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--color-slate-300)', fontSize: '0.9rem' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-slate-700)', display: 'block', marginBottom: '6px' }}>Pesan / Ringkasan Kebutuhan *</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--color-slate-300)', fontSize: '0.9rem' }}
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ marginTop: '8px' }}>
                  Kirim Pesan via WhatsApp Direct <Send size={16} />
                </button>
              </form>
            )}
          </div>

          {/* Map & Office Visual */}
          <div className="glass-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ borderRadius: '12px', overflow: 'hidden', flex: 1, minHeight: '340px' }}>
              <iframe
                title="Lokasi Kantor PRAS inc. Bogor"
                src="https://maps.google.com/maps?q=Jalan%20Pandu%20Raya%20No.%2021,%20Tegal%20Gundil,%20Bogor%20Utara&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '340px', display: 'block' }}
                allowFullScreen=""
                loading="lazy"
              />
            </div>
            <a
              href={companyInfo.contact.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
              style={{ width: '100%', padding: '11px 18px', fontSize: '0.875rem' }}
            >
              Buka Rute di Google Maps <ExternalLink size={15} />
            </a>
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 576px) {
          .form-name-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
