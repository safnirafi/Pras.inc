import React, { useState } from 'react';
import { clientLogos, clientTestimonials } from '../data/prasData';
import { Star, Building, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function ClientsSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % clientTestimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + clientTestimonials.length) % clientTestimonials.length);
  };

  return (
    <section id="clients" className="section-padding" style={{ background: '#F8FAFC' }}>
      <div className="container">
        
        {/* Section Title */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 48px auto' }}>
          <div className="badge-gold" style={{ marginBottom: '16px' }}>
            <Building size={16} />
            <span>Kemitraan Korporasi</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', marginBottom: '16px' }}>
            Dipercaya Perusahaan <span className="text-gradient-burgundy">Nasional & Multinasional</span>
          </h2>
          <p style={{ color: 'var(--color-slate-600)', fontSize: '1.05rem' }}>
            Komitmen mutu dan kerahasiaan tinggi membawa PRAS inc. menjadi mitra konsultan utama berbagai sektor industri.
          </p>
        </div>

        {/* Client Logos Grid */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '64px'
          }}
        >
          {clientLogos.map((client, idx) => {
            const initials = client.name
              .split(' ')
              .slice(0, 2)
              .map((w) => w[0])
              .join('')
              .toUpperCase();
            return (
              <div
                key={idx}
                className="glass-card"
                style={{
                  padding: '14px 22px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  borderRadius: 'var(--radius-md)',
                  background: '#FFFFFF'
                }}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: idx % 2 === 0 ? 'rgba(140, 32, 32, 0.08)' : 'rgba(217, 158, 43, 0.14)',
                    color: idx % 2 === 0 ? 'var(--color-burgundy)' : 'var(--color-gold-dark)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: '0.85rem',
                    letterSpacing: '0.5px',
                    flexShrink: 0
                  }}
                >
                  {initials}
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--color-slate-900)', lineHeight: 1.2 }}>{client.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-slate-500)', marginTop: '2px' }}>{client.category}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Testimonials Carousel Card */}
        <div
          className="glass-card"
          style={{
            maxWidth: '900px',
            margin: '0 auto',
            padding: '48px',
            position: 'relative',
            background: 'linear-gradient(145deg, #FFFFFF 0%, #F8FAFC 100%)',
            borderTop: '5px solid var(--color-burgundy)'
          }}
        >
          <Quote
            size={56}
            style={{
              position: 'absolute',
              top: '24px',
              right: '32px',
              color: 'rgba(140, 32, 32, 0.08)',
              pointerEvents: 'none'
            }}
          />

          {/* Testimonial Content */}
          <div style={{ minHeight: '160px' }}>
            <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
              {[...Array(clientTestimonials[currentSlide].rating)].map((_, i) => (
                <Star key={i} size={20} fill="#D99E2B" color="#D99E2B" />
              ))}
            </div>

            <p style={{ fontSize: '1.15rem', color: 'var(--color-slate-800)', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '24px' }}>
              "{clientTestimonials[currentSlide].content}"
            </p>

            <div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--color-slate-900)' }}>
                {clientTestimonials[currentSlide].client}
              </h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-burgundy)', fontWeight: 600 }}>
                {clientTestimonials[currentSlide].role}
              </p>
            </div>
          </div>

          {/* Carousel Controls */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '32px', borderTop: '1px solid var(--color-slate-200)', paddingTop: '20px' }}>
            <div style={{ display: 'flex', gap: '6px' }}>
              {clientTestimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Tampilkan testimoni ${idx + 1}`}
                  style={{
                    width: idx === currentSlide ? '28px' : '10px',
                    height: '10px',
                    borderRadius: '5px',
                    background: idx === currentSlide ? 'var(--color-burgundy)' : 'var(--color-slate-300)',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)'
                  }}
                />
              ))}
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={prevSlide}
                aria-label="Testimoni sebelumnya"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  border: '1px solid var(--color-slate-300)',
                  background: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: 'var(--color-slate-700)'
                }}
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextSlide}
                aria-label="Testimoni berikutnya"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  border: '1px solid var(--color-slate-300)',
                  background: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: 'var(--color-slate-700)'
                }}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
