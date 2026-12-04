import React from 'react';
import PageHeader from '../components/PageHeader';
import InsightsSection from '../components/InsightsSection';
import { MessageSquare } from 'lucide-react';

export default function InsightsPage({ onOpenQuoteModal }) {
  return (
    <>
      <PageHeader
        badge="Pusat Regulasi & Wawasan"
        title="Wawasan Perpajakan &"
        highlight="Regulasi DJP"
        description="Pembaruan terkini mengenai kebijakan Direktorat Jenderal Pajak, implementasi Coretax, serta praktik terbaik Transfer Pricing PMK 172/2023."
        breadcrumbs={[
          { label: 'Beranda', to: '/' },
          { label: 'Wawasan DJP' }
        ]}
      />

      <InsightsSection hideHeader />

      {/* Advisory Callout */}
      <section style={{ background: '#F8FAFC', padding: '56px 24px' }}>
        <div className="container">
          <div
            className="glass-card"
            style={{
              padding: '36px 40px',
              background: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '24px',
              flexWrap: 'wrap',
              borderLeft: '5px solid var(--color-burgundy)'
            }}
          >
            <div style={{ maxWidth: '640px' }}>
              <h3 style={{ fontSize: '1.35rem', color: 'var(--color-slate-900)', marginBottom: '8px' }}>
                Butuh Kajian Dampak Regulasi Terbaru terhadap Bisnis Anda?
              </h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--color-slate-600)', lineHeight: 1.65 }}>
                Tim konsultan PRAS inc. dapat membantu meninjau implikasi peraturan baru DJP terhadap pelaporan SPT, sistem Coretax, dan transaksi afiliasi perusahaan Anda.
              </p>
            </div>
            <button onClick={onOpenQuoteModal} className="btn-primary">
              <MessageSquare size={16} /> Tanya Konsultan Kami
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
