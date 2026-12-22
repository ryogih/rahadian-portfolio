(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const languageToggle = document.getElementById('languageToggle');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  const translations = {
    id: {
      skip: 'Lewati ke konten', navProfile: 'Profile', navEducation: 'Pendidikan', navExperience: 'Pengalaman',
      navWork: 'Karya', navCredentials: 'Kredensial', navContact: 'Kontak', heroEyebrow: 'PORTFOLIO / 2026',
      heroRole: 'Aspiring Data Analyst <span>·</span> Production &amp; Process Operations',
      heroDescription: 'Menghubungkan latar belakang teknik, pengalaman operasional, dan analisis data untuk menghasilkan insight yang bermakna.',
      exploreWork: 'Jelajahi Proyek', getInTouch: 'Hubungi Saya', openTo: 'Terbuka untuk peluang profesional',
      heroCaption: 'Curiosity meets analysis.', scrollExplore: 'GULIR UNTUK MENJELAJAHI', profileLabel: 'PROFIL',
      profileTitle: 'Pola pikir praktis.<br><em>Arah berbasis data.</em>',
      profileLead: 'Saya adalah lulusan Teknik Kimia dengan pengalaman di bidang operasional produksi dan process engineering. Saat ini saya mengembangkan kompetensi Data Analytics untuk mengubah data menjadi dasar pengambilan keputusan yang lebih baik.',
      profileDetail: 'Ketertarikan saya berada pada irisan antara proses industri, efisiensi operasional, keberlanjutan manufaktur, serta analisis bisnis dan keuangan. Saya menikmati proses memahami masalah, mengolah informasi, dan menyampaikan temuan secara terstruktur.',
      principleLabel: 'MINAT PROFESIONAL', educationLabel: 'PENDIDIKAN', educationTitle: 'Fondasi akademik',
      degreeLabel: 'SARJANA', degree: 'Sarjana Teknik — Teknik Kimia',
      educationNote: 'Agustus 2019 – Desember 2024', educationSide: 'Teknik Kimia', researchLabel: 'PUBLIKASI PENELITIAN',
      researchTitle: 'Decreasing of Oxalate Content in Porang',
      researchText: 'Penelitian mengenai pengaruh bentuk sampel, waktu perendaman, suhu, dan larutan perendaman terhadap kandungan oksalat pada porang.',
      experienceLabel: 'PENGALAMAN', experienceTitle: 'Belajar melalui<br><em>operasional nyata.</em>', present: 'SEKARANG',
      job1: 'Production Operator', job1Desc: 'Bekerja pada lingkungan produksi oleokimia, dengan fokus pada pemantauan dan pengendalian proses melalui Distributed Control System (DCS).',
      job2Desc: 'Pengalaman dalam aktivitas manajemen produksi di lingkungan manufaktur, pada departemen ice maker.',
      job3Desc: 'Mendukung evaluasi proses waterglass melalui perhitungan mass balance, evaluasi heat balance, dan analisis efisiensi termal furnace.',
      job3Point1: 'Mass balance bahan baku silica sand dan soda ash.', job3Point2: 'Evaluasi distribusi energi dari Compressed Natural Gas (CNG).',
      job3Point3: 'Analisis efisiensi termal furnace untuk mendukung evaluasi proses.',
      workLabel: 'KEAHLIAN &amp; KARYA PILIHAN', workTitle: 'Mengubah pertanyaan<br><em>menjadi insight berguna.</em>',
      skillsKicker: 'PERANGKAT UTAMA', skillsTitle: 'Tools &amp; kemampuan', dataAnalytics: 'DATA &amp; ANALITIK',
      programming: 'PEMROGRAMAN &amp; BI', learning: 'Dipelajari', engineering: 'ENGINEERING &amp; TOOLS',
      approachKicker: 'PENDEKATAN KERJA', approachTitle: 'Pahami prosesnya. Pertanyakan datanya. Jelaskan insight-nya.',
      approachText: 'Menggabungkan pemahaman operasional dengan pola pikir analitis dan pembelajaran berkelanjutan.',
      selectedProjects: 'PROYEK PILIHAN', projectDisclaimer: 'Portfolio pembelajaran &amp; penelitian', bootcampProject: 'PROYEK BOOTCAMP',
      project1Title: 'Analisis Transaksi Penjualan', project1Desc: 'Latihan analisis data transaksi menggunakan SQL, termasuk data cleaning, pemeriksaan transaksi, diskon, dan pendapatan.',
      project2Title: 'Analisis Kinerja Cabang', project2Desc: 'Latihan membandingkan pendapatan antarcabang, pertumbuhan quarter-over-quarter, dan kontribusi produk untuk menyusun insight bisnis.',
      researchProject: 'PROYEK PENELITIAN', project3Title: 'Penelitian Oksalat Porang',
      project3Desc: 'Penelitian teknik kimia yang dipublikasikan di jurnal Eksergi, membahas variasi bentuk sampel dan kondisi perendaman.',
      readPublication: 'Baca publikasi', credentialsLabel: 'KREDENSIAL', credentialsTitle: 'Kredensial &amp; bahasa',
      certificationLabel: 'SERTIFIKASI', certificateIssuer: 'Sertifikasi tercantum pada profil LinkedIn',
      languageLabel: 'BAHASA', native: 'Penutur asli atau bilingual',
      credentialNote: 'Nama lembaga penerbit dan tahun sertifikasi belum dicantumkan karena belum tersedia pada data sumber.',
      publicationKicker: 'PUBLIKASI / EKsergi', publicationBanner: 'Riset sebagai fondasi pola pikir analitis.',
      viewPublication: 'Lihat Publikasi', contactTitle: 'Ada pertanyaan<br>atau peluang<span>?</span>',
      contactCopy: 'Saya terbuka untuk terhubung, bertukar ide, dan berdiskusi mengenai data, operasional, maupun peluang profesional.',
      contactLabel: 'HUBUNGI SAYA', backTop: 'Kembali ke atas ↑'
    },
    en: {
      skip: 'Skip to content', navProfile: 'Profile', navEducation: 'Education', navExperience: 'Experience',
      navWork: 'Work', navCredentials: 'Credentials', navContact: 'Contact', heroEyebrow: 'PORTFOLIO / 2026',
      heroRole: 'Aspiring Data Analyst <span>·</span> Production &amp; Process Operations',
      heroDescription: 'Connecting an engineering background, operational experience, and data analytics to generate meaningful insights.',
      exploreWork: 'Explore Projects', getInTouch: 'Get in Touch', openTo: 'Open to professional opportunities',
      heroCaption: 'Curiosity meets analysis.', scrollExplore: 'SCROLL TO EXPLORE', profileLabel: 'PROFILE',
      profileTitle: 'A practical mindset.<br><em>A data-driven direction.</em>',
      profileLead: 'I am a Chemical Engineering graduate with experience in production operations and process engineering. I am currently developing my Data Analytics capabilities to turn data into a stronger basis for decision-making.',
      profileDetail: 'My interests sit at the intersection of industrial processes, operational efficiency, sustainable manufacturing, and business and financial analysis. I enjoy understanding problems, working with information, and communicating findings in a structured way.',
      principleLabel: 'PROFESSIONAL INTEREST', educationLabel: 'EDUCATION', educationTitle: 'Academic foundation',
      degreeLabel: 'BACHELOR’S DEGREE', degree: 'Bachelor of Engineering — Chemical Engineering',
      educationNote: 'August 2019 – December 2024', educationSide: 'Chemical Engineering', researchLabel: 'RESEARCH PUBLICATION',
      researchTitle: 'Decreasing of Oxalate Content in Porang',
      researchText: 'Research on the effects of sample shape, soaking time, temperature, and soaking solutions on oxalate content in porang.',
      experienceLabel: 'EXPERIENCE', experienceTitle: 'Learning through<br><em>real operations.</em>', present: 'PRESENT',
      job1: 'Production Operator', job1Desc: 'Working in an oleochemical production environment, focusing on process monitoring and control through a Distributed Control System (DCS).',
      job2Desc: 'Experience supporting production management activities in a manufacturing environment, within the ice maker department.',
      job3Desc: 'Supported waterglass process evaluation through mass balance calculations, heat balance evaluation, and furnace thermal efficiency analysis.',
      job3Point1: 'Mass balance of silica sand and soda ash raw materials.', job3Point2: 'Evaluation of energy distribution from Compressed Natural Gas (CNG).',
      job3Point3: 'Furnace thermal efficiency analysis to support process evaluation.',
      workLabel: 'SKILLS &amp; SELECTED WORK', workTitle: 'Turning questions<br><em>into useful insights.</em>',
      skillsKicker: 'CORE TOOLKIT', skillsTitle: 'Tools &amp; capabilities', dataAnalytics: 'DATA &amp; ANALYTICS',
      programming: 'PROGRAMMING &amp; BI', learning: 'Learning', engineering: 'ENGINEERING &amp; TOOLS',
      approachKicker: 'WORKING APPROACH', approachTitle: 'Understand the process. Question the data. Explain the insight.',
      approachText: 'Combining operational understanding with analytical thinking and continuous learning.',
      selectedProjects: 'SELECTED PROJECTS', projectDisclaimer: 'Learning &amp; research portfolio', bootcampProject: 'BOOTCAMP PROJECT',
      project1Title: 'Sales Transaction Analysis', project1Desc: 'SQL practice analyzing transaction data, including data cleaning, transaction checks, discounts, and revenue.',
      project2Title: 'Branch Performance Analysis', project2Desc: 'Practice comparing branch revenue, quarter-over-quarter growth, and product contribution to develop business insights.',
      researchProject: 'RESEARCH PROJECT', project3Title: 'Porang Oxalate Research',
      project3Desc: 'Chemical engineering research published in Eksergi journal, examining sample shape and soaking conditions.',
      readPublication: 'Read publication', credentialsLabel: 'CREDENTIALS', credentialsTitle: 'Credentials &amp; languages',
      certificationLabel: 'CERTIFICATIONS', certificateIssuer: 'Certification listed on LinkedIn profile',
      languageLabel: 'LANGUAGES', native: 'Native or bilingual',
      credentialNote: 'Issuing organizations and certification years are not shown because they are not available in the source data.',
      publicationKicker: 'PUBLISHED RESEARCH / EKSERGI', publicationBanner: 'Research as a foundation for analytical thinking.',
      viewPublication: 'View Publication', contactTitle: 'Have a question<br>or an opportunity<span>?</span>',
      contactCopy: 'I am open to connecting, exchanging ideas, and discussing data, operations, or professional opportunities.',
      contactLabel: 'GET IN TOUCH', backTop: 'Back to top ↑'
    }
  };

  function setLanguage(language) {
    const dictionary = translations[language];
    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n;
      if (dictionary[key]) element.innerHTML = dictionary[key];
    });
    root.lang = language;
    languageToggle.textContent = language === 'id' ? 'EN' : 'ID';
    localStorage.setItem('portfolio-language', language);
  }

  function setTheme(theme) {
    root.dataset.theme = theme;
    themeToggle.querySelector('.theme-icon').textContent = theme === 'dark' ? '☀' : '☾';
    themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    document.querySelector('meta[name="theme-color"]').setAttribute('content', theme === 'dark' ? '#0d1524' : '#f8f5ef');
    localStorage.setItem('portfolio-theme', theme);
  }

  const savedTheme = localStorage.getItem('portfolio-theme');
  const savedLanguage = localStorage.getItem('portfolio-language');
  setTheme(savedTheme || 'light');
  setLanguage(savedLanguage || 'id');

  themeToggle.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  languageToggle.addEventListener('click', () => setLanguage(root.lang === 'id' ? 'en' : 'id'));

  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Tutup navigasi' : 'Buka navigasi');
  });
  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.main-nav a');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((section) => observer.observe(section));
  }

  document.getElementById('year').textContent = new Date().getFullYear();
})();
