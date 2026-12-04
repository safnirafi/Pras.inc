import React, { useState, useEffect } from 'react';
import { managingPartner, teamMembers } from '../data/prasData';
import { Users, GraduationCap, Award, Mail, X, CheckCircle2, ChevronRight } from 'lucide-react';

export default function TeamSection() {
  const [activeDept, setActiveDept] = useState('all');
  const [selectedMember, setSelectedMember] = useState(null);
  const [showAllCerts, setShowAllCerts] = useState(false);

  const departments = [
    { id: 'all', label: 'Semua Tim' },
    { id: 'Leadership', label: 'Managing Partner & Executive' },
    { id: 'Transfer Pricing', label: 'Transfer Pricing Specialists' },
    { id: 'Tax Advisory', label: 'Tax Advisory & Compliance' },
    { id: 'Advisory', label: 'Advisory & Audit' },
    { id: 'Legal', label: 'Legal Counsel' }
  ];

  const filteredTeam = activeDept === 'all'
    ? teamMembers
    : teamMembers.filter(m => m.dept === activeDept);

  useEffect(() => {
    if (!selectedMember) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedMember(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedMember]);

  const visibleCerts = showAllCerts
    ? managingPartner.certifications
    : managingPartner.certifications.slice(0, 8);
  const hiddenCertCount = managingPartner.certifications.length - 8;

  return (
    <section id="team" className="section-padding" style={{ background: '#FFFFFF' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 56px auto' }}>
          <div className="badge-burgundy" style={{ marginBottom: '16px' }}>
            <Users size={16} />
            <span>Keahlian Eksekutif</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', marginBottom: '16px' }}>
            Tim Konsultan Spesialis <span className="text-gradient-burgundy">PRAS inc.</span>
          </h2>
          <p style={{ color: 'var(--color-slate-600)', fontSize: '1.05rem', lineHeight: 1.7 }}>
            Dipimpin oleh Praktisi Berpengalaman Berlatar Belakang STAN, Hukum, dan Ekonomi UGM dengan Puluhan Sertifikasi Internasional.
          </p>
        </div>

        {/* Managing Partner Spotlight Card */}
        <div
          className="glass-card"
          style={{
            padding: '40px',
            marginBottom: '64px',
            background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
            color: '#FFFFFF',
            borderLeft: '6px solid var(--color-gold)'
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '40px', alignItems: 'center' }} className="mp-grid">
            {/* MP Photo */}
            <div style={{ position: 'relative', textAlign: 'center' }}>
              <img
                src={managingPartner.photo}
                alt={managingPartner.name}
                style={{
                  width: '100%',
                  maxHeight: '320px',
                  objectFit: 'cover',
                  borderRadius: 'var(--radius-md)',
                  border: '3px solid var(--color-gold)'
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  bottom: '-12px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'var(--color-gold)',
                  color: 'var(--color-slate-900)',
                  fontWeight: '800',
                  fontSize: '0.8rem',
                  padding: '4px 16px',
                  borderRadius: 'var(--radius-full)',
                  whiteSpace: 'nowrap'
                }}
              >
                Managing Partner
              </span>
            </div>

            {/* MP Content */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <h3 style={{ fontSize: '1.85rem', color: '#FFFFFF', fontWeight: 800 }}>{managingPartner.name}</h3>
              </div>
              <p style={{ color: 'var(--color-gold)', fontSize: '1.05rem', fontWeight: 600, marginBottom: '16px' }}>
                {managingPartner.subtitle}
              </p>

              {/* Education list */}
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: '#94A3B8', letterSpacing: '0.5px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <GraduationCap size={16} style={{ color: 'var(--color-gold)' }} /> Riwayat Pendidikan Utama:
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {managingPartner.education.map((edu, idx) => (
                    <li key={idx} style={{ fontSize: '0.9rem', color: '#E2E8F0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <CheckCircle2 size={14} style={{ color: 'var(--color-gold)' }} /> {edu}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Certifications preview */}
              <div>
                <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: '#94A3B8', letterSpacing: '0.5px', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Award size={16} style={{ color: 'var(--color-gold)' }} /> Gelar Professional & Sertifikasi:
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
                  {visibleCerts.map((cert) => (
                    <span
                      key={cert}
                      style={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: '1px solid rgba(255, 255, 255, 0.15)',
                        color: '#F8FAFC',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        padding: '4px 9px',
                        borderRadius: '6px'
                      }}
                    >
                      {cert}
                    </span>
                  ))}
                  {hiddenCertCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setShowAllCerts(!showAllCerts)}
                      style={{
                        background: 'rgba(217, 158, 43, 0.18)',
                        border: '1px solid rgba(217, 158, 43, 0.45)',
                        color: '#F3BA45',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        padding: '4px 10px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        transition: 'var(--transition-fast)'
                      }}
                    >
                      {showAllCerts ? 'Tampilkan Ringkas' : `+${hiddenCertCount} Sertifikasi Lainnya`}
                    </button>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Filter Buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '36px' }}>
          {departments.map((dept) => (
            <button
              key={dept.id}
              onClick={() => setActiveDept(dept.id)}
              style={{
                padding: '8px 20px',
                borderRadius: 'var(--radius-full)',
                border: activeDept === dept.id ? 'none' : '1px solid var(--color-slate-200)',
                background: activeDept === dept.id ? 'var(--color-burgundy)' : '#FFFFFF',
                color: activeDept === dept.id ? '#FFFFFF' : 'var(--color-slate-700)',
                fontWeight: '600',
                fontSize: '0.875rem',
                cursor: 'pointer',
                transition: 'var(--transition-fast)'
              }}
            >
              {dept.label}
            </button>
          ))}
        </div>

        {/* Team Grid */}
        <div className="grid-3">
          {filteredTeam.map((member) => (
            <div
              key={member.id}
              className="glass-card"
              onClick={() => setSelectedMember(member)}
              style={{
                padding: '24px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                cursor: 'pointer'
              }}
            >
              <img
                src={member.image}
                alt={member.name}
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2px solid var(--color-burgundy-light)'
                }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-slate-900)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {member.name}
                </h4>
                <p style={{ fontSize: '0.825rem', color: 'var(--color-burgundy)', fontWeight: 600, marginBottom: '4px' }}>
                  {member.role}
                </p>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-slate-500)', background: 'var(--color-slate-100)', padding: '2px 8px', borderRadius: '4px' }}>
                  {member.dept}
                </span>
              </div>
              <ChevronRight size={18} style={{ color: 'var(--color-slate-400)', flexShrink: 0 }} />
            </div>
          ))}
        </div>

        {/* Team Member Bio Modal */}
        {selectedMember && (
          <div className="modal-overlay" onClick={() => setSelectedMember(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ padding: '32px', maxWidth: '500px' }}>
              <button
                onClick={() => setSelectedMember(null)}
                aria-label="Tutup profil tim"
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: 'var(--color-slate-100)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: 'var(--color-slate-700)'
                }}
              >
                <X size={18} />
              </button>

              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <img
                  src={selectedMember.image}
                  alt={selectedMember.name}
                  style={{
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '3px solid var(--color-burgundy)',
                    marginBottom: '14px'
                  }}
                />
                <h3 style={{ fontSize: '1.4rem', color: 'var(--color-slate-900)' }}>{selectedMember.name}</h3>
                <p style={{ color: 'var(--color-burgundy)', fontWeight: 700, fontSize: '0.95rem' }}>{selectedMember.role}</p>
                <span className="badge-burgundy" style={{ marginTop: '8px' }}>{selectedMember.dept}</span>
              </div>

              <div style={{ background: 'var(--color-slate-50)', padding: '16px', borderRadius: '12px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-slate-700)', fontSize: '0.9rem' }}>
                  <Mail size={16} style={{ color: 'var(--color-burgundy)', flexShrink: 0 }} />
                  <span>
                    Email:{' '}
                    <a href={`mailto:${selectedMember.email}`} style={{ color: 'var(--color-slate-900)', fontWeight: 700, textDecoration: 'none' }}>
                      {selectedMember.email}
                    </a>
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <button onClick={() => setSelectedMember(null)} className="btn-primary" style={{ width: '100%' }}>
                  Tutup Profil
                </button>
              </div>
            </div>
          </div>
        )}

      </div>

      <style>{`
        @media (max-width: 992px) {
          .mp-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
