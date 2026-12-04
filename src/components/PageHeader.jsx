import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHeader({ badge, title, highlight, description, breadcrumbs = [] }) {
  return (
    <section
      style={{
        position: 'relative',
        background: 'linear-gradient(135deg, #0B132B 0%, #1C2541 65%, #3B1018 100%)',
        color: '#FFFFFF',
        padding: '72px 24px 68px',
        overflow: 'hidden',
        borderBottom: '3px solid var(--color-gold)'
      }}
    >
      {/* Ambient Glow */}
      <div
        style={{
          position: 'absolute',
          top: '-30%',
          right: '-8%',
          width: '440px',
          height: '440px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(217, 158, 43, 0.16) 0%, transparent 70%)',
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-35%',
          left: '-5%',
          width: '380px',
          height: '380px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(140, 32, 32, 0.25) 0%, transparent 70%)',
          pointerEvents: 'none'
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Breadcrumbs */}
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '8px',
              fontSize: '0.85rem',
              color: '#CBD5E1',
              marginBottom: '20px'
            }}
          >
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <React.Fragment key={crumb.label}>
                  {idx > 0 && <ChevronRight size={14} style={{ color: '#64748B' }} />}
                  {crumb.to && !isLast ? (
                    <Link
                      to={crumb.to}
                      style={{ color: '#CBD5E1', textDecoration: 'none', transition: 'var(--transition-fast)' }}
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span style={{ color: '#F3BA45', fontWeight: 600 }}>{crumb.label}</span>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        )}

        <div style={{ maxWidth: '780px' }}>
          {badge && (
            <div
              className="badge-gold"
              style={{
                marginBottom: '16px',
                background: 'rgba(217, 158, 43, 0.16)',
                color: '#F3BA45',
                borderColor: 'rgba(217, 158, 43, 0.35)'
              }}
            >
              <span>{badge}</span>
            </div>
          )}

          <h1
            style={{
              fontSize: 'clamp(2.1rem, 4vw, 3.1rem)',
              color: '#FFFFFF',
              marginBottom: '16px',
              lineHeight: 1.18,
              letterSpacing: '-0.02em'
            }}
          >
            {title}{' '}
            {highlight && <span className="text-gradient-gold">{highlight}</span>}
          </h1>

          {description && (
            <p style={{ fontSize: '1.075rem', color: '#CBD5E1', lineHeight: 1.7, maxWidth: '680px' }}>
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
