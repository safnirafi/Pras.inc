import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogArticles } from '../data/prasData';
import { renderArticleContent } from '../utils/articleFormatter';
import { ArrowLeft, Calendar, Clock, User, ChevronRight, MessageSquare, ArrowRight } from 'lucide-react';

export default function ArticleDetailPage({ onOpenQuoteModal }) {
  const { slug } = useParams();
  const article = blogArticles.find((item) => item.slug === slug);

  if (!article) {
    return (
      <section className="section-padding" style={{ background: '#F8FAFC' }}>
        <div className="container" style={{ maxWidth: '720px', textAlign: 'center' }}>
          <div className="glass-card" style={{ padding: '48px 32px', background: '#FFFFFF' }}>
            <h1 style={{ fontSize: '1.8rem', marginBottom: '12px' }}>Artikel Tidak Ditemukan</h1>
            <p style={{ color: 'var(--color-slate-600)', marginBottom: '24px' }}>
              Artikel yang Anda cari mungkin telah dipindahkan atau URL tidak sesuai.
            </p>
            <Link to="/wawasan" className="btn-primary">
              <ArrowLeft size={16} /> Kembali ke Wawasan DJP
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const relatedArticles = blogArticles.filter((item) => item.slug !== article.slug);

  return (
    <>
      {/* Article Header Band */}
      <section
        style={{
          background: 'linear-gradient(135deg, #0B132B 0%, #1C2541 100%)',
          color: '#FFFFFF',
          padding: '56px 24px 64px',
          borderBottom: '3px solid var(--color-gold)'
        }}
      >
        <div className="container" style={{ maxWidth: '880px' }}>
          <nav
            aria-label="Breadcrumb"
            style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '8px',
              fontSize: '0.85rem',
              color: '#CBD5E1',
              marginBottom: '22px'
            }}
          >
            <Link to="/" style={{ color: '#CBD5E1', textDecoration: 'none' }}>Beranda</Link>
            <ChevronRight size={14} style={{ color: '#64748B' }} />
            <Link to="/wawasan" style={{ color: '#CBD5E1', textDecoration: 'none' }}>Wawasan DJP</Link>
            <ChevronRight size={14} style={{ color: '#64748B' }} />
            <span style={{ color: '#F3BA45', fontWeight: 600 }}>{article.category}</span>
          </nav>

          <span
            className="badge-gold"
            style={{
              marginBottom: '16px',
              background: 'rgba(217, 158, 43, 0.16)',
              color: '#F3BA45',
              borderColor: 'rgba(217, 158, 43, 0.35)'
            }}
          >
            {article.category}
          </span>

          <h1 style={{ fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)', color: '#FFFFFF', lineHeight: 1.22, marginBottom: '20px' }}>
            {article.title}
          </h1>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', fontSize: '0.9rem', color: '#CBD5E1' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><User size={15} style={{ color: '#F3BA45' }} /> {article.author}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Calendar size={15} style={{ color: '#F3BA45' }} /> {article.date}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Clock size={15} style={{ color: '#F3BA45' }} /> {article.readTime}</span>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="section-padding" style={{ background: '#FFFFFF', paddingTop: '56px', paddingBottom: '72px' }}>
        <div className="container" style={{ maxWidth: '880px' }}>
          <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: '36px', boxShadow: 'var(--shadow-md)', maxHeight: '380px' }}>
            <img
              src={article.image}
              alt={article.title}
              style={{ width: '100%', height: '380px', objectFit: 'cover', display: 'block' }}
            />
          </div>

          <p
            style={{
              fontSize: '1.1rem',
              fontWeight: 600,
              color: 'var(--color-slate-800)',
              lineHeight: 1.75,
              padding: '20px 24px',
              background: 'var(--color-slate-50)',
              borderLeft: '4px solid var(--color-burgundy)',
              borderRadius: '0 12px 12px 0',
              marginBottom: '28px'
            }}
          >
            {article.snippet}
          </p>

          <div style={{ fontSize: '1.02rem', marginBottom: '48px' }}>
            {renderArticleContent(article.content)}
          </div>

          {/* Consultation CTA */}
          <div
            style={{
              background: 'linear-gradient(135deg, #0B132B 0%, #1C2541 100%)',
              color: '#FFFFFF',
              padding: '32px',
              borderRadius: 'var(--radius-lg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '24px',
              flexWrap: 'wrap',
              marginBottom: '56px'
            }}
          >
            <div style={{ maxWidth: '540px' }}>
              <h3 style={{ fontSize: '1.3rem', color: '#FFFFFF', marginBottom: '8px' }}>
                Perusahaan Anda Membutuhkan Pendampingan Terkait Topik Ini?
              </h3>
              <p style={{ fontSize: '0.925rem', color: '#CBD5E1', lineHeight: 1.6 }}>
                Hubungi tim spesialis Transfer Pricing & Tax Advisory PRAS inc. untuk diskusi langsung.
              </p>
            </div>
            <button onClick={onOpenQuoteModal} className="btn-gold">
              <MessageSquare size={16} /> Jadwalkan Konsultasi
            </button>
          </div>

          {/* Related Articles */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
              <h3 style={{ fontSize: '1.35rem', color: 'var(--color-slate-900)' }}>Artikel Regulasi Lainnya</h3>
              <Link to="/wawasan" style={{ color: 'var(--color-burgundy)', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <ArrowLeft size={15} /> Semua Artikel
              </Link>
            </div>

            <div className="grid-2" style={{ gap: '24px' }}>
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/wawasan/${rel.slug}`}
                  className="glass-card"
                  style={{
                    padding: '24px',
                    textDecoration: 'none',
                    color: 'inherit',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '14px'
                  }}
                >
                  <div>
                    <span className="badge-burgundy" style={{ marginBottom: '10px', fontSize: '0.72rem' }}>{rel.category}</span>
                    <h4 style={{ fontSize: '1.08rem', color: 'var(--color-slate-900)', lineHeight: 1.4, marginBottom: '8px' }}>
                      {rel.title}
                    </h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-slate-600)', lineHeight: 1.6 }}>
                      {rel.snippet}
                    </p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-burgundy)', fontWeight: 700, fontSize: '0.85rem' }}>
                    Baca Artikel <ArrowRight size={14} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
