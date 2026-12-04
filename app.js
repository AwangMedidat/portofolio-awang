(() => {
  'use strict';

  // --- Bilingual Dictionaries (EN / ID) ---
  const I18N = {
    en: {
      'nav.about': 'About',
      'nav.experience': 'Experience',
      'nav.projects': 'Projects',
      'nav.skills': 'Tech Stack',
      'nav.contact': 'Contact Me',
      'hero.badge': 'Available for Senior Frontend / Fullstack Roles',
      'hero.headline': 'Building Scalable Fintech & Enterprise Web, PWA & Mobile Experiences.',
      'hero.subtitle':
        'Software Engineer with 5+ years of experience specializing in React, Next.js, TypeScript, and React Native. Proven track record shipping secure financial platforms and high-performance dashboards.',
      'hero.ctaWork': 'View Selected Work',
      'hero.ctaCv': 'Download CV',
      'metrics.yearsExp': 'Years Experience',
      'metrics.yearsFe': 'Years Frontend Focus',
      'metrics.scale': 'Enterprise Scale',
      'projects.eyebrow': '01 / SELECTED WORK',
      'projects.heading': 'Built for real-world complexity.',
      'filter.all': 'All (4)',
      'filter.web': 'Web & PWA',
      'filter.mobile': 'Mobile',
      'filter.fintech': 'Fintech & Banking',
      'filter.backend': 'Backend & Ops',
      'p1.desc': 'Cross-platform financial super-app (Android/iOS) & PWA + Admin Dashboard.',
      'p2.overlayTitle': 'Restricted Banking UI',
      'p2.overlayDesc': 'Wireframe representation of internal Konsumtif & Produktif loan workflow.',
      'p2.badge': 'Internal',
      'p2.desc': 'Internal real-time loan-approval dashboard for Konsumtif & Produktif financing.',
      'p2.nda': 'Public link disabled (NDA)',
      'p3.desc': 'Securities crowdfunding platform with end-to-end investor & issuer flows.',
      'p4.badge': 'Archived',
      'p4.desc': 'B2B/B2C fresh supply chain platform & internal operations tooling.',
      'p4.archivedNote': 'Platform archived',
      'btn.visitPlatform': 'Visit Platform',
      'btn.caseStudy': 'Case Study',
      'btn.viewArch': 'View Architecture',
      'btn.viewCaseStudy': 'View Case Study',
      'btn.copy': 'Copy',
      'exp.eyebrow': '02 / EXPERIENCE',
      'exp.heading': 'A foundation in<br />reliable delivery.',
      'exp.subtitle': '5+ years across financial services, enterprise platforms, and commerce.',
      'skills.eyebrow': '03 / TECHNICAL SKILLS',
      'skills.heading': 'The right tools. A full-stack perspective.',
      'contact.eyebrow': '04 / LET’S CONNECT',
      'contact.heading': "Let's build reliable digital products together.",
      'contact.subtitle': 'Senior Frontend-Focused Fullstack Software Engineer',
      'modal.contributions': 'Key Contributions & Architecture',
      'modal.stack': 'Tech Stack',
      'modal.close': 'Close',
      'toast.emailCopied': 'Email copied',
      'toast.cvDownloading': 'Downloading Awang_CV.pdf...',
      'toast.langChanged': 'Language switched to English',
    },
    id: {
      'nav.about': 'Tentang',
      'nav.experience': 'Pengalaman',
      'nav.projects': 'Proyek',
      'nav.skills': 'Keahlian',
      'nav.contact': 'Hubungi Saya',
      'hero.badge': 'Tersedia untuk Peran Senior Frontend / Fullstack',
      'hero.headline': 'Membangun Pengalaman Web, PWA & Mobile Fintech Skala Enterprise.',
      'hero.subtitle':
        'Software Engineer dengan pengalaman 5+ tahun yang berfokus pada React, Next.js, TypeScript, dan React Native. Terbukti merilis platform keuangan yang aman dan dashboard berkinerja tinggi.',
      'hero.ctaWork': 'Lihat Proyek Pilihan',
      'hero.ctaCv': 'Unduh CV',
      'metrics.yearsExp': 'Tahun Pengalaman',
      'metrics.yearsFe': 'Tahun Fokus Frontend',
      'metrics.scale': 'Skala Enterprise',
      'projects.eyebrow': '01 / PROYEK PILIHAN',
      'projects.heading': 'Dibangun untuk kompleksitas nyata.',
      'filter.all': 'Semua (4)',
      'filter.web': 'Web & PWA',
      'filter.mobile': 'Mobile',
      'filter.fintech': 'Fintech & Perbankan',
      'filter.backend': 'Backend & Ops',
      'p1.desc': 'Super-app keuangan lintas platform (Android/iOS) & PWA + Admin Dashboard.',
      'p2.overlayTitle': 'Antarmuka Perbankan Terbatas',
      'p2.overlayDesc': 'Representasi wireframe alur persetujuan kredit Konsumtif & Produktif internal.',
      'p2.badge': 'Internal',
      'p2.desc': 'Dashboard persetujuan pinjaman real-time internal untuk pembiayaan Konsumtif & Produktif.',
      'p2.nda': 'Tautan publik dinonaktifkan (NDA)',
      'p3.desc': 'Platform urun dana efek (securities crowdfunding) dengan alur investor & penerbit end-to-end.',
      'p4.badge': 'Diarsipkan',
      'p4.desc': 'Platform rantai pasok produk segar B2B/B2C & perangkat operasional internal.',
      'p4.archivedNote': 'Platform diarsipkan',
      'btn.visitPlatform': 'Kunjungi Platform',
      'btn.caseStudy': 'Studi Kasus',
      'btn.viewArch': 'Lihat Arsitektur',
      'btn.viewCaseStudy': 'Lihat Studi Kasus',
      'btn.copy': 'Salin',
      'exp.eyebrow': '02 / PENGALAMAN',
      'exp.heading': 'Fondasi kuat dalam<br />pengiriman yang andal.',
      'exp.subtitle': '5+ tahun di layanan keuangan, platform enterprise, dan perdagangan digital.',
      'skills.eyebrow': '03 / KEAHLIAN TEKNIS',
      'skills.heading': 'Alat yang tepat. Perspektif full-stack.',
      'contact.eyebrow': '04 / MARI TERHUBUNG',
      'contact.heading': 'Mari bangun produk digital yang andal bersama.',
      'contact.subtitle': 'Senior Frontend-Focused Fullstack Software Engineer',
      'modal.contributions': 'Kontribusi Utama & Arsitektur',
      'modal.stack': 'Teknologi',
      'modal.close': 'Tutup',
      'toast.emailCopied': 'Email disalin',
      'toast.cvDownloading': 'Mengunduh Awang_CV.pdf...',
      'toast.langChanged': 'Bahasa diubah ke Indonesia',
    },
  };

  const PROJECT_DETAILS = {
    en: {
      'one-ifg': {
        eyebrow: '01 / Cross-Platform Fintech • Case Study',
        title: 'One by IFG',
        company: 'PT Bahana Pembinaan Usaha Indonesia (Persero)',
        summary:
          'IFG financial & insurance super-app ecosystem uniting protection, investment, and customer services across Android, iOS, Web PWA, and an internal Admin Dashboard.',
        highlights: [
          'Built and maintained cross-platform features using React Native (Android/iOS) and Next.js PWA.',
          'Implemented secure REST API integrations with authentication, refresh token, and session management.',
          'Optimized rendering performance and UI/UX consistency across mobile apps and web portals.',
          'Supported UAT, security/pentest remediation, and continuous production releases.',
        ],
        stack: ['React Native', 'Next.js', 'TypeScript', 'REST API', 'Auth & Session', 'PWA'],
        externalUrl: 'https://one.ifg.id/home',
        externalLabel: 'Visit Platform',
      },
      'pinang-connect': {
        eyebrow: '02 / Enterprise Lending • Technical Architecture',
        title: 'Pinang Connect',
        company: 'PT Bank Raya Indonesia Tbk',
        summary:
          'Internal real-time dashboard for monitoring and approving Konsumtif & Produktif loan applications in a digital banking environment.',
        highlights: [
          'Real-time Loan Approval Flow: Customer applications enter verification queue → eligibility & document validation → live status updates for analysts and approvers.',
          'Separated Konsumtif and Produktif financing modules with strict role-based access control (RBAC).',
          'Built with Next.js and SvelteKit for high responsiveness on high-volume data tables.',
          'All customer data and internal endpoints remain confidential (NDA) within internal banking networks.',
        ],
        stack: ['Next.js', 'SvelteKit', 'Real-time Data', 'RBAC & Security', 'Enterprise UI'],
        externalUrl: null,
        externalLabel: 'Confidential • Internal System',
      },
      sfund: {
        eyebrow: '03 / Securities Crowdfunding • Case Study',
        title: 'SFUND',
        company: 'PT Surya Fajar Urun Dana',
        summary:
          'Licensed Securities Crowdfunding platform connecting issuers (SMEs/corporations) and investors in an end-to-end investment workflow.',
        highlights: [
          'Developed public pages and investor/issuer dashboards using Next.js and Laravel.',
          'Improved organic visibility through technical SEO optimization (SSR, structured metadata, and semantic HTML).',
          'Ensured accessible UI and clear investment transaction flows from KYC to securities ordering.',
          'Collaborated across product and backend teams to maintain system reliability during active offerings.',
        ],
        stack: ['Next.js', 'Laravel', 'PHP', 'PostgreSQL/MySQL', 'SEO', 'Accessibility'],
        externalUrl: 'https://sfund.id/',
        externalLabel: 'Visit Platform',
      },
      pasarnow: {
        eyebrow: '04 / Commerce & Operations • Archived Case Study (2021–2022)',
        title: 'Pasarnow',
        company: 'PT Usaha Pintar Pratama',
        summary:
          'B2B/B2C fresh supply chain platform alongside warehouse operations, order fulfillment, and inventory synchronization tooling.',
        highlights: [
          'Architecture: Node.js REST API communicating bidirectionally with MongoDB to serve mobile apps and the Ops Dashboard.',
          'Backend Contributions: Developed and fixed API endpoints for order management, inventory, and operational reporting.',
          'Production Troubleshooting: Investigated production bugs, stock sync anomalies, and database query bottlenecks.',
          'Supported daily fulfillment operations so order statuses and stock availability remained accurate.',
        ],
        stack: ['Node.js', 'Express.js', 'MongoDB', 'REST API', 'Ops Dashboard', 'Troubleshooting'],
        externalUrl: null,
        externalLabel: 'Archived • 2021–2022',
      },
    },
    id: {
      'one-ifg': {
        eyebrow: '01 / Fintech Lintas Platform • Studi Kasus',
        title: 'One by IFG',
        company: 'PT Bahana Pembinaan Usaha Indonesia (Persero)',
        summary:
          'Super-app ekosistem keuangan & asuransi IFG yang menyatukan layanan proteksi, investasi, dan layanan nasabah di Android, iOS, Web PWA, serta Admin Dashboard internal.',
        highlights: [
          'Membangun dan memelihara fitur lintas platform menggunakan React Native (Android/iOS) dan Next.js PWA.',
          'Mengimplementasikan integrasi REST API yang aman dengan manajemen autentikasi, refresh token, dan session handling.',
          'Mengoptimalkan performa rendering serta konsistensi UI/UX antara aplikasi mobile dan portal web.',
          'Mendukung UAT, perbaikan temuan keamanan/pentest, serta rilis produksi berkelanjutan.',
        ],
        stack: ['React Native', 'Next.js', 'TypeScript', 'REST API', 'Auth & Session', 'PWA'],
        externalUrl: 'https://one.ifg.id/home',
        externalLabel: 'Kunjungi Platform',
      },
      'pinang-connect': {
        eyebrow: '02 / Pembiayaan Enterprise • Arsitektur Teknis',
        title: 'Pinang Connect',
        company: 'PT Bank Raya Indonesia Tbk',
        summary:
          'Dashboard internal real-time untuk pemantauan dan persetujuan pengajuan kredit Konsumtif & Produktif di lingkungan perbankan digital.',
        highlights: [
          'Alur Real-time Loan Approval: Pengajuan nasabah masuk ke antrean verifikasi → validasi kelayakan & dokumen → status diperbarui secara real-time untuk tim analis dan approver.',
          'Pemisahan modul pembiayaan Konsumtif dan Produktif dengan role-based access control (RBAC) yang ketat.',
          'Dibangun dengan Next.js dan SvelteKit untuk responsivitas tinggi pada tabel data bervolume besar.',
          'Seluruh data nasabah dan endpoint internal bersifat rahasia (NDA) dan dilindungi jaringan internal perbankan.',
        ],
        stack: ['Next.js', 'SvelteKit', 'Real-time Data', 'RBAC & Security', 'Enterprise UI'],
        externalUrl: null,
        externalLabel: 'Rahasia • Sistem Internal',
      },
      sfund: {
        eyebrow: '03 / Securities Crowdfunding • Studi Kasus',
        title: 'SFUND',
        company: 'PT Surya Fajar Urun Dana',
        summary:
          'Platform Securities Crowdfunding (urun dana efek) berizin yang menghubungkan penerbit (UMKM/perusahaan) dan investor dalam alur investasi end-to-end.',
        highlights: [
          'Mengembangkan halaman publik dan dashboard investor/penerbit menggunakan Next.js dan Laravel.',
          'Meningkatkan visibilitas organik dengan optimasi SEO teknis (SSR, metadata terstruktur, dan semantic HTML).',
          'Memastikan aksesibilitas antarmuka dan alur transaksi investasi yang jelas dari KYC hingga pemesanan efek.',
          'Berkolaborasi lintas tim produk dan backend untuk menjaga keandalan sistem selama masa penawaran aktif.',
        ],
        stack: ['Next.js', 'Laravel', 'PHP', 'PostgreSQL/MySQL', 'SEO', 'Accessibility'],
        externalUrl: 'https://sfund.id/',
        externalLabel: 'Kunjungi Platform',
      },
      pasarnow: {
        eyebrow: '04 / Perdagangan & Operasional • Studi Kasus Arsip (2021–2022)',
        title: 'Pasarnow',
        company: 'PT Usaha Pintar Pratama',
        summary:
          'Platform rantai pasok produk segar B2B/B2C beserta perangkat operasional gudang, pemenuhan pesanan, dan sinkronisasi stok.',
        highlights: [
          'Arsitektur: Node.js REST API berkomunikasi dua arah dengan MongoDB untuk melayani aplikasi mobile dan Ops Dashboard.',
          'Kontribusi Backend: Mengembangkan dan memperbaiki endpoint layanan pesanan, inventori, serta pelaporan operasional.',
          'Production Troubleshooting: Menangani investigasi bug produksi, anomali sinkronisasi stok, dan bottleneck query database.',
          'Mendukung kelancaran operasional harian tim fulfillment agar status pesanan dan ketersediaan barang tetap akurat.',
        ],
        stack: ['Node.js', 'Express.js', 'MongoDB', 'REST API', 'Ops Dashboard', 'Troubleshooting'],
        externalUrl: null,
        externalLabel: 'Diarsipkan • 2021–2022',
      },
    },
  };

  let currentLang = localStorage.getItem('portfolio_lang') === 'id' ? 'id' : 'en';
  let activeModalKey = null;

  // --- Toast Notification ---
  const toastEl = document.getElementById('toast');
  const toastMessageEl = document.getElementById('toast-message');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !toastMessageEl) return;
    toastMessageEl.textContent = message;
    toastEl.classList.remove('opacity-0', 'translate-y-3', 'pointer-events-none');
    toastEl.classList.add('opacity-100', 'translate-y-0');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('opacity-100', 'translate-y-0');
      toastEl.classList.add('opacity-0', 'translate-y-3', 'pointer-events-none');
    }, 2800);
  }

  // --- Apply Language ---
  function applyLanguage(lang, announce = false) {
    currentLang = lang === 'id' ? 'id' : 'en';
    localStorage.setItem('portfolio_lang', currentLang);
    document.documentElement.lang = currentLang;

    const dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key || !(key in dict)) return;
      if (key === 'exp.heading') {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const isSelected = btn.getAttribute('data-lang-btn') === currentLang;
      btn.classList.toggle('bg-[#10b981]', isSelected);
      btn.classList.toggle('text-[#0b0f19]', isSelected);
      btn.classList.toggle('font-medium', isSelected);
      btn.classList.toggle('text-[#94a3b8]', !isSelected);
    });

    if (activeModalKey) {
      openProjectModal(activeModalKey);
    }

    if (announce) {
      showToast(dict['toast.langChanged']);
    }
  }

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang-btn');
      if (lang && lang !== currentLang) {
        applyLanguage(lang, true);
      }
    });
  });

  // --- Copy Email to Clipboard ---
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }

  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-copy-email') || 'awangmedidat98@gmail.com';
      const prefix = I18N[currentLang]['toast.emailCopied'];
      try {
        await copyText(email);
        showToast(`${prefix}: ${email}`);
      } catch {
        showToast(`${prefix}: ${email}`);
      }
    });
  });

  // --- Mobile Navigation Toggle ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // --- Smooth Scroll Navbar ---
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // --- Direct CV Download (Blob download with safe new-tab fallback) ---
  const downloadCvBtn = document.getElementById('download-cv-btn');
  if (downloadCvBtn) {
    downloadCvBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      const cvUrl = downloadCvBtn.getAttribute('href') || 'assets/Awang_CV.pdf';
      showToast(I18N[currentLang]['toast.cvDownloading']);

      try {
        const res = await fetch(cvUrl);
        if (!res.ok) throw new Error('Fetch failed');
        const blob = await res.blob();
        const blobUrl = URL.createObjectURL(blob);
        const tempLink = document.createElement('a');
        tempLink.href = blobUrl;
        tempLink.download = 'Awang_CV.pdf';
        document.body.appendChild(tempLink);
        tempLink.click();
        document.body.removeChild(tempLink);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
      } catch {
        // Fallback when opened via file:// where fetch() is blocked by browser CORS
        window.open(cvUrl, '_blank', 'noopener,noreferrer');
      }
    });
  }

  // --- One by IFG Cross-Platform Preview Toggle ---
  const oneTabButtons = document.querySelectorAll('.one-tab-btn');
  const oneViewPanels = document.querySelectorAll('.one-view-panel');

  oneTabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetView = btn.getAttribute('data-one-view');
      if (!targetView) return;

      oneTabButtons.forEach((b) => {
        b.classList.remove('active', 'bg-[#10b981]', 'text-[#0b0f19]', 'font-medium');
        b.classList.add('text-[#a7c0cb]');
      });
      btn.classList.add('active', 'bg-[#10b981]', 'text-[#0b0f19]', 'font-medium');
      btn.classList.remove('text-[#a7c0cb]');

      oneViewPanels.forEach((panel) => {
        panel.classList.add('hidden');
      });
      const activePanel = document.getElementById(`one-view-${targetView}`);
      if (activePanel) {
        activePanel.classList.remove('hidden');
      }
    });
  });

  // --- Project Category Filter ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-filter') || 'all';

      filterButtons.forEach((b) => {
        b.classList.remove('active', 'border-[#10b981]', 'bg-[#0d2926]', 'text-[#62dbb0]');
        b.classList.add('border-[#25303e]', 'bg-[#101722]', 'text-[#94a3b8]');
      });
      btn.classList.add('active', 'border-[#10b981]', 'bg-[#0d2926]', 'text-[#62dbb0]');
      btn.classList.remove('border-[#25303e]', 'bg-[#101722]', 'text-[#94a3b8]');

      projectCards.forEach((card) => {
        const categories = (card.getAttribute('data-categories') || '').split(' ');
        const shouldShow = selected === 'all' || categories.includes(selected);
        card.classList.toggle('hidden', !shouldShow);
      });
    });
  });

  // --- Project Detail Modals ---
  const modal = document.getElementById('project-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalEyebrow = document.getElementById('modal-eyebrow');
  const modalTitle = document.getElementById('modal-title');
  const modalCompany = document.getElementById('modal-company');
  const modalBody = document.getElementById('modal-body');
  const modalFooter = document.getElementById('modal-footer');

  function openProjectModal(projectKey) {
    const data = PROJECT_DETAILS[currentLang]?.[projectKey];
    if (!data || !modal) return;
    activeModalKey = projectKey;
    const dict = I18N[currentLang];

    modalEyebrow.textContent = data.eyebrow;
    modalTitle.textContent = data.title;
    modalCompany.textContent = data.company;

    const highlightsHtml = data.highlights
      .map(
        (item) =>
          `<li class="flex items-start gap-2.5"><span class="text-[#10b981] font-mono mt-0.5">→</span><span>${item}</span></li>`
      )
      .join('');

    const stackHtml = data.stack
      .map(
        (tech) =>
          `<span class="bg-[#182230] border border-[#25303e] font-mono text-[11px] text-[#b6c3d4] px-2.5 py-1 rounded-[4px]">${tech}</span>`
      )
      .join('');

    modalBody.innerHTML = `
      <p class="text-[#cbd5e1]">${data.summary}</p>
      <div>
        <h4 class="font-mono text-[11px] text-[#10b981] uppercase tracking-wider mb-2.5">${dict['modal.contributions']}</h4>
        <ul class="space-y-2 text-[#ccd5e2]">${highlightsHtml}</ul>
      </div>
      <div>
        <h4 class="font-mono text-[11px] text-[#94a3b8] uppercase tracking-wider mb-2">${dict['modal.stack']}</h4>
        <div class="flex flex-wrap gap-1.5">${stackHtml}</div>
      </div>
    `;

    const actionHtml = data.externalUrl
      ? `<a href="${data.externalUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 bg-[#10b981] hover:bg-[#34d399] text-[#0b0f19] font-semibold text-[13px] px-4 py-2 rounded-[6px] transition-colors">
           <span>${data.externalLabel}</span>
           <img src="assets/icons/arrow.svg" alt="" class="w-4 h-4" />
         </a>`
      : `<span class="font-mono text-[11px] text-[#64748b] bg-[#182230] px-3 py-1.5 rounded-[4px]">${data.externalLabel}</span>`;

    modalFooter.innerHTML = `
      ${actionHtml}
      <button type="button" id="modal-done-btn" class="bg-[#111925] hover:bg-[#182230] border border-[#25303e] text-[#f8fafc] font-medium text-[13px] px-4 py-2 rounded-[6px] transition-colors">
        ${dict['modal.close']}
      </button>
    `;

    const doneBtn = document.getElementById('modal-done-btn');
    if (doneBtn) {
      doneBtn.addEventListener('click', closeProjectModal);
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.classList.add('overflow-hidden');
  }

  function closeProjectModal() {
    if (!modal) return;
    activeModalKey = null;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
  }

  document.querySelectorAll('[data-project-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-project-modal');
      if (key) openProjectModal(key);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      closeProjectModal();
    }
  });

  // Initialize language on load
  applyLanguage(currentLang, false);
})();
