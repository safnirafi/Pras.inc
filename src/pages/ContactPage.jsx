import React from 'react';
import PageHeader from '../components/PageHeader';
import ContactSection from '../components/ContactSection';

export default function ContactPage() {
  return (
    <>
      <PageHeader
        badge="Hubungi Kami"
        title="Konsultasikan Kebutuhan Pajak"
        highlight="Perusahaan Anda"
        description="Kantor boutique consulting PRAS inc. berlokasi di Jalan Pandu Raya, Bogor Utara. Hubungi tim sekretariat korporasi kami untuk penjadwalan diskusi."
        breadcrumbs={[
          { label: 'Beranda', to: '/' },
          { label: 'Kontak' }
        ]}
      />

      <ContactSection hideHeader />
    </>
  );
}
