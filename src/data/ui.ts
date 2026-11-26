import { Language, LocalizedText } from '../types/portfolio';

export const languageLabels: Record<Language, string> = {
  id: 'ID',
  en: 'EN',
  zh: '中文',
};

export const uiStrings = {
  nav: {
    home: { id: 'Beranda', en: 'Home', zh: '首页' },
    about: { id: 'Tentang', en: 'About', zh: '关于' },
    expertise: { id: 'Keahlian', en: 'Expertise', zh: '专业领域' },
    portfolio: { id: 'Portofolio', en: 'Portfolio', zh: '作品集' },
    experience: { id: 'Pengalaman', en: 'Experience', zh: '工作经历' },
    education: { id: 'Pendidikan', en: 'Education', zh: '教育背景' },
    credentials: { id: 'Sertifikasi', en: 'Credentials', zh: '资质证书' },
    recognition: { id: 'Penghargaan', en: 'Recognition', zh: '荣誉认可' },
    contact: { id: 'Kontak', en: 'Contact', zh: '联系方式' },
    menuLabel: { id: 'Buka menu navigasi', en: 'Open navigation menu', zh: '打开导航菜单' },
  },
  home: {
    eyebrow: {
      id: 'Profesional Digital Multidisiplin • 4+ Tahun Pengalaman',
      en: 'Multidisciplinary Digital Professional • 4+ Years Experience',
      zh: '跨领域数字专业人士 • 4年以上经验',
    },
    ctaPortfolio: {
      id: 'Lihat Portofolio',
      en: 'Explore Portfolio',
      zh: '查看作品集',
    },
    ctaContact: {
      id: 'Hubungi Saya',
      en: 'Get in Touch',
      zh: '联系我',
    },
    featuredEyebrow: {
      id: 'Proyek Unggulan',
      en: 'Featured Work',
      zh: '精选项目',
    },
    featuredTitle: {
      id: 'Karya Terpilih Lintas Disiplin',
      en: 'Selected Cross-Disciplinary Projects',
      zh: '跨领域精选案例',
    },
    featuredSubtitle: {
      id: 'Tiga proyek utama di bidang UI/UX Design, perancangan sistem web & mobile, serta rebranding produk dan kemasan.',
      en: 'Three flagship engagements spanning UI/UX product design, web & mobile systems, and brand & packaging rebranding.',
      zh: '涵盖 UI/UX 产品设计、Web 与移动端系统架构以及品牌重塑与包装设计的三大核心项目。',
    },
    viewAllProjects: {
      id: 'Lihat Semua Proyek',
      en: 'View All Projects',
      zh: '查看全部项目',
    },
    disciplinesEyebrow: {
      id: 'Empat Pilar Keahlian',
      en: 'Four Core Pillars',
      zh: '四大核心能力',
    },
    disciplinesTitle: {
      id: 'Menjembatani Desain, Bisnis & Sistem Teknis',
      en: 'Bridging Visual Craft, Commerce & Technical Systems',
      zh: '连接视觉设计、电商运营与技术系统支持',
    },
    exploreExpertise: {
      id: 'Pelajari Detail Keahlian',
      en: 'Explore Full Expertise',
      zh: '查看完整能力介绍',
    },
    recognitionEyebrow: {
      id: 'Penghargaan & Pencapaian',
      en: 'Recognition & Milestones',
      zh: '荣誉与重要贡献',
    },
  },
  portfolio: {
    filterAll: { id: 'Semua', en: 'All', zh: '全部' },
    filterUiUx: { id: 'UI/UX Design', en: 'UI/UX Design', zh: 'UI/UX 设计' },
    filterBranding: { id: 'Desain Grafis & Cetak', en: 'Branding & Print', zh: '品牌与印刷设计' },
    filterEcommerce: { id: 'E-Commerce & Konten', en: 'E-Commerce & Content', zh: '电商运营与内容' },
    filterNoc: { id: 'NOC & Sistem Teknis', en: 'NOC & Systems', zh: '网络运维与系统' },
    viewProject: { id: 'Buka Detail Proyek', en: 'View Case Study', zh: '查看项目详情' },
    backToPortfolio: { id: 'Kembali ke Portofolio', en: 'Back to Portfolio', zh: '返回作品集' },
    roleLabel: { id: 'Peran', en: 'Role', zh: '担任角色' },
    orgLabel: { id: 'Organisasi', en: 'Organization', zh: '所属机构' },
    periodLabel: { id: 'Periode', en: 'Period', zh: '时间周期' },
    overviewLabel: { id: 'Ringkasan Proyek', en: 'Project Overview', zh: '项目概述' },
    responsibilitiesLabel: {
      id: 'Ruang Lingkup & Tanggung Jawab Terverifikasi',
      en: 'Verified Scope & Responsibilities',
      zh: '已核实的工作内容与职责',
    },
    deliverablesLabel: { id: 'Hasil & Keluaran', en: 'Key Deliverables', zh: '核心交付成果' },
    toolsLabel: { id: 'Perangkat & Teknologi', en: 'Tools & Stack', zh: '使用工具' },
    assetsLabel: { id: 'Dokumentasi Visual Proyek', en: 'Project Visual Assets', zh: '项目视觉展示' },
    linksLabel: { id: 'Tautan Terkait', en: 'Reference Links', zh: '相关链接' },
    placeholderTag: {
      id: 'Placeholder Aset Asli — Menunggu Gambar Sumber',
      en: 'Original Asset Placeholder — Awaiting Source Media',
      zh: '原始素材占位区 — 等待上传原始图片',
    },
    linkPending: {
      id: 'Tautan verifikasi tersedia atas permintaan',
      en: 'Direct verification link available upon request',
      zh: '可根据需要提供验证链接',
    },
    prevProject: { id: 'Proyek Sebelumnya', en: 'Previous Project', zh: '上一个项目' },
    nextProject: { id: 'Proyek Berikutnya', en: 'Next Project', zh: '下一个项目' },
  },
  credentials: {
    issuerLabel: { id: 'Lembaga Penerbit', en: 'Issuing Organization', zh: '颁发机构' },
    dateLabel: { id: 'Tanggal', en: 'Issued', zh: '颁发时间' },
    idLabel: { id: 'Nomor / ID Kredensial', en: 'Credential ID', zh: '证书编号' },
    recipientLabel: { id: 'Penerima', en: 'Recipient', zh: '持证人' },
    competenciesLabel: { id: 'Kompetensi', en: 'Competencies', zh: '核心课程与能力' },
    verifyPending: {
      id: 'Berkas PDF sertifikat tersedia atas permintaan',
      en: 'Official PDF certificate file available upon request',
      zh: '官方 PDF 证书文件可应要求提供',
    },
  },
  contact: {
    copyEmail: { id: 'Salin Alamat Email', en: 'Copy Email Address', zh: '复制邮箱地址' },
    copied: { id: 'Email Tersalin!', en: 'Email Copied!', zh: '邮箱已复制！' },
    sendEmail: { id: 'Kirim Email', en: 'Send Email', zh: '发送邮件' },
    privacyNote: {
      id: 'Demi menjaga privasi, nomor telepon dan dokumen CV lengkap tidak dipublikasikan secara terbuka dan dapat diberikan langsung melalui email atau LinkedIn.',
      en: 'For privacy, direct phone numbers and full source CV documents are not publicly published and can be shared upon request via email or LinkedIn.',
      zh: '出于隐私保护，网页不公开显示个人电话号码及完整简历原件，如有需要可通过邮件或 LinkedIn 联系获取。',
    },
  },
  footer: {
    builtWith: {
      id: 'Disusun dari data CV terverifikasi tanpa metrik rekayasa.',
      en: 'Built strictly from verified credentials without fabricated metrics.',
      zh: '基于真实履历信息构建，无任何虚构数据或指标。',
    },
    quickLinks: { id: 'Navigasi Halaman', en: 'Sitemap', zh: '网站导航' },
    externalLinks: { id: 'Tautan Profesional', en: 'Profiles & Archives', zh: '社交与作品档案' },
  },
} satisfies Record<string, Record<string, LocalizedText>>;
