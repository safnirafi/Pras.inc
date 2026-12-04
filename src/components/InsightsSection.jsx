import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { blogArticles } from '../data/prasData';
import { BookOpen, Search, Clock, Calendar, ArrowRight } from 'lucide-react';

export default function InsightsSection({ hideHeader = false }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'Regulasi Perpajakan', 'Tax Compliance', 'Transfer Pricing'];

  const filteredArticles = blogArticles.filter(art => {
    const matchesCategory = selectedCategory === 'all' || art.category === selectedCategory;
    const matchesSearch = art.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          art.snippet.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="insights" className="section-padding" style={{ background: '#FFFFFF' }}>
      <div className="container">
        
        {/* Section Header */}
        {!hideHeader && (
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 48px auto' }}>
            <div className="badge-burgundy" style={{ marginBottom: '16px' }}>
              <BookOpen size={16} />
              <span>Pusat Regulasi & Wawasan</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', marginBottom: '16px' }}>
              Wawasan Perpajakan & <span className="text-gradient-burgundy">Regulasi DJP</span>
            </h2>
            <p style={{ color: 'var(--color-slate-600)', fontSize: '1.05rem' }}>
              Dapatkan pembaruan terkini mengenai kebijakan Direktorat Jenderal Pajak, aturan Coretax, dan petunjuk teknis Transfer Pricing.
            </p>
          </div>
        )}

        {/* Search & Category Filter Bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '40px'
          }}
        >
          {/* Category Filter Pills */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-full)',
                  border: selectedCategory === cat ? 'none' : '1px solid var(--color-slate-200)',
                  background: selectedCategory === cat ? 'var(--color-burgundy)' : '#FFFFFF',
                  color: selectedCategory === cat ? '#FFFFFF' : 'var(--color-slate-700)',
                  fontWeight: '600',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'var(--transition-fast)'
                }}
              >
                {cat === 'all' ? 'Semua Berita' : cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
            <Search size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-slate-400)' }} />
            <input
              type="text"
              placeholder="Cari kata kunci regulasi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 14px 10px 40px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--color-slate-300)',
                fontSize: '0.875rem'
              }}
            />
          </div>
        </div>

        {/* Articles Grid or Empty State */}
        {filteredArticles.length === 0 ? (
          <div
            className="glass-card"
            style={{
              padding: '48px 24px',
              textAlign: 'center',
              background: 'var(--color-slate-50)'
            }}
          >
            <p style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--color-slate-700)', marginBottom: '12px' }}>
              Tidak ditemukan artikel yang cocok dengan kata kunci "{searchTerm}".
            </p>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
              style={{ padding: '10px 20px', fontSize: '0.875rem' }}
            >
              Reset Pencarian
            </button>
          </div>
        ) : (
        <div className="grid-3">
          {filteredArticles.map((art) => (
            <Link
              key={art.id}
              to={`/wawasan/${art.slug}`}
              className="glass-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                textDecoration: 'none',
                color: 'inherit'
              }}
            >
              <div style={{ position: 'relative', height: '180px', overflow: 'hidden' }}>
                <img
                  src={art.image}
                  alt={art.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'var(--transition-normal)'
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: '14px',
                    left: '14px',
                    background: 'var(--color-burgundy)',
                    color: '#FFF',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    padding: '4px 10px',
                    borderRadius: '6px'
                  }}
                >
                  {art.category}
                </span>
              </div>

              <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', gap: '16px', fontSize: '0.775rem', color: 'var(--color-slate-500)', marginBottom: '10px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={13} /> {art.date}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={13} /> {art.readTime}</span>
                  </div>

                  <h3 style={{ fontSize: '1.15rem', color: 'var(--color-slate-900)', marginBottom: '10px', lineHeight: 1.4 }}>
                    {art.title}
                  </h3>

                  <p style={{ fontSize: '0.875rem', color: 'var(--color-slate-600)', lineHeight: 1.6, marginBottom: '20px' }}>
                    {art.snippet}
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-burgundy)', fontWeight: 700, fontSize: '0.875rem' }}>
                  Baca Selengkapnya <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          ))}
        </div>
        )}

      </div>
    </section>
  );
}
