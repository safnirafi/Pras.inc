// PRAS inc. Company Profile Master Data
export const companyInfo = {
  name: "PRAS inc.",
  legalName: "PRAS Incorporated Boutique Consulting",
  motto: "Devoted to You",
  tagline: "Your Trusted Partner in Transfer Pricing, Tax Advisory & Legal Services",
  shortDesc: "PRAS inc. adalah boutique consulting firm spesialis Transfer Pricing, Tax Advisory, Enterprise Valuation, dan Corporate Legal Services yang terpercaya di Indonesia.",
  fullDesc: "Berpusat di Bogor, tim konsultan berpengalaman PRAS inc. mendampingi perusahaan multinasional dan domestik dalam menavigasi kompleksitas regulasi perpajakan, dokumentasi transfer pricing, penanganan sengketa pajak, serta analisis kelayakan bisnis dengan pendekatan presisi tinggi dan personal.",
  
  stats: [
    { label: "TP Reports Delivered", value: "500+", subtext: "Laporan Transfer Pricing selesai tepat waktu" },
    { label: "Audit Success Rate", value: "99.8%", subtext: "Tingkat kepatuhan & hasil pendampingan" },
    { label: "Expert Consultants", value: "15+", subtext: "Spesialis pajak, hukum & valuasi berpengalaman" },
    { label: "Enterprise Clients", value: "100+", subtext: "Perusahaan nasional & multinasional" }
  ],

  contact: {
    address: "Jalan Pandu Raya No. 21, RT.01/RW.13, Tegal Gundil, Bogor Utara, Kota Bogor, Jawa Barat 16152",
    phone: "+62 856-1116-888",
    whatsapp: "628561116888",
    email: "corporate.secretary@pras.inc",
    mapsUrl: "https://maps.google.com/?q=PRAS+Inc+Bogor+Jalan+Pandu+Raya",
    hours: {
      weekday: "Mon - Fri: 8:00 am – 8:00 pm",
      saturday: "Saturday: 9:00 am – 7:00 pm",
      sunday: "Sunday: Closed"
    }
  }
};

export const servicesData = [
  {
    id: "transfer-pricing",
    category: "Transfer Pricing Services",
    iconName: "FileSpreadsheet",
    shortDesc: "Dokumentasi & strategi Transfer Pricing sesuai standar PMK 172/2023 & BEPS OECD.",
    badge: "Core Expertise",
    color: "#8C2020",
    features: [
      "Penyusunan Dokumentasi TP (Master File, Local File & CbCR)",
      "Penyusunan Form 3901 / 3902 Ikhtisar Dokumen TP",
      "Penyelesaian Sengketa TP (Objection, Appeal & Tax Court defense)",
      "Advance Pricing Agreements (APA) & Mutual Agreement Procedures (MAP)",
      "Benchmarking Study (Company Benchmarking, Royalty & Intercompany Loan Rates)",
      "Intangible Asset Functional Analysis & Economic Value Analysis"
    ],
    detailedOverview: "Pengaturan harga transfer (Transfer Pricing) menjadi fokus utama pemeriksaan Direktorat Jenderal Pajak (DJP). PRAS inc. menyediakan solusi komprehensif mulai dari penyusunan dokumen TP tahunan sesuai PMK 172/2023, pengujian Arm's Length Principle (PKKU), hingga mitigasi sengketa dalam negosiasi APA dan MAP."
  },
  {
    id: "tax-advisory",
    category: "Tax Services",
    iconName: "ShieldCheck",
    shortDesc: "Pendampingan pemeriksaan pajak, keberatan, banding, hingga compliance rutin.",
    badge: "High Demand",
    color: "#D99E2B",
    features: [
      "Pendampingan Audit Pajak (Tax Audit Defense & SP2DK response)",
      "Pengajuan Keberatan (Tax Objection) & Banding Pengadilan Pajak",
      "Kepatuhan Pajak Bulanan & Tahunan (SPT PPh Badan, PPN, PPh Pasal 21/23/26)",
      "Review Risiko Perpajakan (Tax Diagnostic Review)",
      "Restrukturisasi Pajak Korporasi & Tax Holiday / Tax Allowance Planning",
      "Tax Due Diligence untuk Transaksi M&A dan Pembelian Saham"
    ],
    detailedOverview: "Layanan perpajakan kami mencakup pendampingan end-to-end bagi wajib pajak korporat. Dari audit risiko awal hingga representasi di pengadilan pajak, tim ahli kami berdedikasi menjaga aset dan hak perpajakan bisnis Anda."
  },
  {
    id: "financial-advisory",
    category: "Advisory Services",
    iconName: "TrendingUp",
    shortDesc: "Studi kelayakan bisnis, penilaian entitas (Valuation), dan analisis risiko keuangan.",
    badge: "Strategic Advisory",
    color: "#0F172A",
    features: [
      "Studi Kelayakan Bisnis (Feasibility Study) & Business Plan Analysis",
      "Valuasi Perusahaan (Enterprise & Asset Valuation)",
      "Credit Rating & Financial Health Risk Analysis",
      "Service-Fee & Royalty Benchmarking Analysis",
      "Loan & Interest Rates Benchmarking Analysis",
      "Sustainability Reporting (ESG) & Costing Management Accounting"
    ],
    detailedOverview: "Mengambil keputusan finansial yang tepat memerlukan data yang akurat. Kami menyediakan studi valuasi yang independen dan kredibel untuk keperluan investasi, penjaminan pinjaman, maupun penentuan harga wajar transaksi afiliasi."
  },
  {
    id: "legal-services",
    category: "Legal Services",
    iconName: "Scale",
    shortDesc: "Perizinan usaha, legal due diligence, perancangan kontrak, dan kepatuhan regulasi.",
    badge: "Corporate Legal",
    color: "#8C2020",
    features: [
      "Perizinan Usaha & Regulatory Government Relations",
      "Legal Due Diligence (Uji Petik Hukum Transaksi Korporasi)",
      "Legal Commercial Drafting & Review Kontrak Bisnis",
      "Pendampingan Litigasi & Non-Litigasi Usaha",
      "Penyelesaian Sengketa Alternatif (Mediasi & Arbitrase)",
      "Kepatuhan Hukum PT & Joint Venture Restructuring"
    ],
    detailedOverview: "Layanan hukum korporat PRAS inc. memastikan seluruh aktivitas bisnis perusahaan berjalan selaras dengan regulasi hukum di Indonesia, meminimalkan risiko gugatan dan memperkuat kepastian transaksi usaha."
  }
];

export const managingPartner = {
  name: "Prasetyono Hendriarto",
  title: "Managing Partner & Founder",
  subtitle: "Expert in Transfer Pricing, International Taxation & Corporate Valuation",
  photo: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=600&q=80",
  education: [
    "Sarjana Sains Terapan (S.S.T.) - Sekolah Tinggi Akuntansi Negara (STAN)",
    "Sarjana Hukum (S.H.) - Universitas Terbuka (UT)",
    "Master of Economic Development (M.Ec.Dev.) - Universitas Gadjah Mada (UGM)"
  ],
  certifications: [
    "CPA (Aust.)", "CFA", "CRM", "CRMP", "QRAP", "CBFS", "QWP", "CPM", "CTS", "CVM", 
    "CSRA", "CSRS", "CSP", "CBV", "CIBA", "CERA", "CAPM", "CAPF", "CDMS", "CACWP", 
    "CSA", "CTA", "CGS", "CERT-IFRS", "CMA", "CBS", "CABK", "CLC", "CFM", "CIPM", "CWM"
  ],
  bio: "Prasetyono Hendriarto merupakan pendiri PRAS inc. yang memiliki rekam jejak ekstensif dalam bidang perpajakan internasional, dokumentasi transfer pricing, dan strategi keuangaan korporasi. Berbekal kombinasi latar belakang akuntansi STAN, hukum, dan ekonomi UGM serta puluhan sertifikasi profesional berskala internasional, beliau memimpin PRAS inc. memberikan layanan konsultasi tingkat tinggi dengan komitmen 'Devoted to You'."
};

export const teamMembers = [
  {
    id: 1,
    name: "Prasetyono Hendriarto",
    role: "Managing Partner",
    dept: "Leadership",
    email: "p.hendriarto@pras.inc",
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 2,
    name: "Mochamad Lutfi",
    role: "Senior Manager Tax & Transfer Pricing",
    dept: "Transfer Pricing",
    email: "m.lutfi@pras.inc",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 3,
    name: "Rizki Maulana",
    role: "Senior Tax Specialist",
    dept: "Tax Advisory",
    email: "r.maulana@pras.inc",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 4,
    name: "Nihal Catur Setyarini",
    role: "Assistant Manager Tax & Benchmarking",
    dept: "Tax Advisory",
    email: "n.setyarini@pras.inc",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 5,
    name: "Fansa Elari",
    role: "Legal Counsel",
    dept: "Legal",
    email: "f.elari@pras.inc",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 6,
    name: "Arby Yizhar Rifa",
    role: "TP Analyst",
    dept: "Transfer Pricing",
    email: "a.rifa@pras.inc",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 7,
    name: "Ray Tama Rahayu",
    role: "Assistant Auditor",
    dept: "Advisory",
    email: "r.rahayu@pras.inc",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 8,
    name: "Cis Qakn Septian Kusap",
    role: "Consultant Support",
    dept: "Tax Advisory",
    email: "c.septian@pras.inc",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 9,
    name: "Nurul Amdiah",
    role: "Corporate Secretary & Admin",
    dept: "Leadership",
    email: "corporate.secretary@pras.inc",
    image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=400&q=80"
  }
];

export const clientLogos = [
  { name: "TAF", category: "Multinational Finance" },
  { name: "SINO", category: "Manufacturing & Trade" },
  { name: "JUKEN", category: "Industrial Technology" },
  { name: "OGAN", category: "Energy & Infrastructure" },
  { name: "MSW", category: "Consumer Goods" },
  { name: "TAXANDTEAM", category: "Global Alliance" },
  { name: "KJPP Putri Anugrah", category: "Appraisal Partner" }
];

export const clientTestimonials = [
  {
    id: 1,
    client: "PT Sino Manufacturing Indonesia",
    role: "Finance & Tax Director",
    content: "Penyusunan Laporan Transfer Pricing (Local File & Master File) oleh tim PRAS inc. sangat komprehensif, presisi, dan berhasil lolos pengujian audit DJP tanpa koreksi yang signifikan.",
    rating: 5
  },
  {
    id: 2,
    client: "PT TAF Global Logistics",
    role: "VP Corporate Finance",
    content: "Kombinasi latar belakang hukum dan perpajakan tim Bapak Prasetyono memberikan rasa aman luar biasa saat penyelesaian keberatan sengketa pajak perusahaan kami.",
    rating: 5
  },
  {
    id: 3,
    client: "Juken Tech Corp",
    role: "Group Controller",
    content: "Analisis benchmarking royalti dan pinjaman pemegang saham yang dilakukan sangat objektif dan membantu kami memenuhi ketentuan PMK 172 secara sempurna.",
    rating: 5
  }
];

export const blogArticles = [
  {
    id: 1,
    slug: "tiga-aplikasi-layanan-djp-resmi-dihentikan",
    title: "Tiga Aplikasi Layanan DJP Resmi Dihentikan, Ini Peta Pengalihannya",
    category: "Regulasi Perpajakan",
    date: "01 Mar 2026",
    readTime: "2 menit baca",
    author: "PRAS Editorial",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
    snippet: "DJP menghentikan layanan e-Objection, Info KSWP, dan Portal Ex-1 lewat PENG-51/PJ.09/2026. Simak peta pengalihan layanan dan dampaknya bagi wajib pajak.",
    content: `Direktorat Jenderal Pajak (DJP) secara resmi menghentikan pengoperasian tiga aplikasi layanan perpajakan utama berdasarkan pengumuman resmi PENG-51/PJ.09/2026. Ketiga aplikasi tersebut adalah e-Objection, Info KSWP, dan Portal Ex-1.

    ### Peta Pengalihan Layanan
    Wajib Pajak yang hendak mengajukan keberatan atau memeriksa Konfirmasi Status Wajib Pajak (KSWP) kini diarahkan untuk memanfaatkan modul terintegrasi pada Coretax System.

    **Langkah Antisipasi Korporasi:**
    1. Pastikan akun Coretax perusahaan telah terverifikasi dan memiliki sertifikat elektronik yang aktif.
    2. Lakukan sinkronisasi data kuasi transaksi sebelum batas waktu pelaporan bulanan.
    3. Konsultasikan dengan spesialis perpajakan PRAS inc. untuk memastikan kepatuhan pengajuan dokumen sengketa.`
  },
  {
    id: 2,
    slug: "kriteria-baru-wajib-pajak-tidak-wajib-lapor-spt-per-03-pj-2025",
    title: "Kriteria Baru Wajib Pajak yang Tidak Wajib Lapor SPT Tahunan Berdasarkan PER-03/PJ/2025",
    category: "Tax Compliance",
    date: "27 Feb 2026",
    readTime: "4 menit baca",
    author: "Dwi Andita",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80",
    snippet: "Direktorat Jenderal Pajak menerbitkan Peraturan Direktur Jenderal Pajak PER-03/PJ/2025 tentang tata cara penyampaian, penerimaan, dan pengolahan SPT Tahunan.",
    content: `Peraturan terbaru PER-03/PJ/2025 menghadirkan perubahan signifikan terkait kewajiban penyampaian SPT Tahunan PPh bagi kategori wajib pajak orang pribadi dan badan tertentu.

    ### Poin Utama Peraturan:
    * Penghapusan kewajiban bagi Wajib Pajak Orang Pribadi dengan penghasilan di bawah PTKP yang tidak menjalankan usaha.
    * Penyesuaian kriteria Non-Efektif (NE) otomatis melalui sistem Coretax.
    * Ketentuan sanksi administrasi keterlambatan pelaporan PPh Badan.

    Penyesuaian ini menuntut manajemen keuangan perusahaan untuk meninjau ulang status kepatuhan karyawan dan transaksi afiliasi.`
  },
  {
    id: 3,
    slug: "praktik-terbaik-kepatuhan-transfer-pricing-pmk-172-2023",
    title: "Praktik Terbaik Kepatuhan Transfer Pricing Sesuai PMK 172/2023",
    category: "Transfer Pricing",
    date: "20 Feb 2026",
    readTime: "5 menit baca",
    author: "Prasetyono Hendriarto",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80",
    snippet: "Transfer pricing tetap menjadi fokus utama pemeriksaan pajak internasional. Pelajari cara membangun kebijakan TP yang patuh PMK 172/2023 dan tahan uji audit.",
    content: `Perusahaan multinasional maupun grup usaha domestik menghadapi pengawasan yang semakin ketat atas transaksi afiliasi. Memastikan penerapan Arm's Length Principle (PKKU) membutuhkan benchmarking ekonomi yang kuat, analisis fungsional yang jelas, serta dokumentasi tepat waktu.

    ### Pilar Utama Kepatuhan TP 2026:
    1. **Penyusunan Tepat Waktu (Contemporaneous):** Dokumen Master File & Local File wajib tersedia sebelum pelaporan SPT Tahunan PPh Badan.
    2. **Pendekatan Ex-Ante:** Kebijakan penetapan harga afiliasi sebaiknya ditetapkan saat transaksi terjadi, bukan sekadar penyesuaian di akhir tahun.
    3. **Benchmarking Komprehensif:** Menggunakan basis data pembanding global yang relevan untuk menguji kewajaran margin laba, royalti, dan bunga pinjaman afiliasi.`
  }
];

export const serviceProcessSteps = [
  {
    step: "01",
    title: "Diagnostic & Risk Mapping",
    desc: "Penelaahan awal transaksi afiliasi, struktur korporasi, serta identifikasi potensi eksposur SP2DK atau koreksi pemeriksaan DJP."
  },
  {
    step: "02",
    title: "Economic & Functional Analysis",
    desc: "Wawancara FAR (Functions, Assets, Risks), pemilihan metode Transfer Pricing paling tepat, dan penarikan data pembanding independen."
  },
  {
    step: "03",
    title: "Documentation & Defense Pack",
    desc: "Penyusunan laporan resmi Master File, Local File, kertas kerja valuasi, atau memo hukum yang siap dipertanggungjawabkan."
  },
  {
    step: "04",
    title: "Audit Assistance & Ongoing Advisory",
    desc: "Pendampingan aktif saat klarifikasi SP2DK, pemeriksaan, keberatan, hingga pengadilan pajak agar posisi perusahaan terlindungi."
  }
];

export const serviceFaqs = [
  {
    q: "Kapan perusahaan wajib menyusun Master File dan Local File sesuai PMK 172/2023?",
    a: "Wajib Pajak dengan transaksi afiliasi wajib menyusun TP Doc apabila memenuhi ambang batas peredaran bruto di atas Rp 50 miliar, nilai transaksi afiliasi barang berwujud di atas Rp 20 miliar, atau transaksi jasa/bunga/royalti di atas Rp 5 miliar pada tahun pajak sebelumnya, maupun transaksi dengan pihak di negara bertarif pajak lebih rendah."
  },
  {
    q: "Apakah PRAS inc. melayani pendampingan SP2DK atau pemeriksaan pajak mendadak?",
    a: "Ya. Tim Tax Advisory dan Legal Counsel kami menangani penyusunan tanggapan tertulis SP2DK, rekonstruksi pembuktian transaksi, hingga pendampingan tatap muka bersama pemeriksa DJP."
  },
  {
    q: "Bagaimana alur kerja sama konsultasi untuk perusahaan di luar Bogor?",
    a: "Meski kantor utama kami berada di Bogor, PRAS inc. melayani klien nasional dan multinasional di seluruh Indonesia melalui kombinasi rapat daring terstruktur, pertukaran data terenkripsi, dan kunjungan langsung sesuai kebutuhan."
  }
];
