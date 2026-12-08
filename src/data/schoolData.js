/**
 * PUSAT DATA MTs AL-MANSHURIYAH
 * -----------------------------
 * Berisi data bawaan (default) untuk profil madrasah, program akademik,
 * berita, galeri, jadwal SPMB, serta kontak WhatsApp resmi.
 * Saat Supabase terhubung, perubahan dari Dashboard Admin (/admin) akan
 * menimpa data bawaan ini secara otomatis.
 */

export const foundationInfo = {
  name: 'MTs Al-Manshuriyah',
  foundationName: 'Yayasan Perguruan Al-Manshuriyah',
  shortName: 'MTs Al-Manshuriyah',
  tagline: 'Membentuk Generasi Qur’ani, Unggul Sains, Disiplin & Berakhlak Mulia',
  subTagline:
    'Madrasah Tsanawiyah (setara SMP) di bawah naungan Yayasan Perguruan Al-Manshuriyah yang memadukan Kurikulum Merdeka & Kemenag, pembinaan prestasi olahraga, sains, dan karakter remaja.',
  foundedYear: 1998,
  address: 'Jl. Raya Pagelaran, Kec. Pagelaran, Kab. Cianjur, Jawa Barat 43266',
  email: 'info@mtsalmanshuriyah.sch.id',
  phone: '0812-3456-7890',
  whatsappCenter: '6281234567892',
  operationalHours: 'Senin – Sabtu, 07.00 – 15.00 WIB',
  mapEmbedUrl: 'https://www.google.com/maps?q=Jakarta,Indonesia&output=embed',
  social: {
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    facebook: 'https://facebook.com',
  },
  stats: [
    { label: 'Tahun Mengabdi', value: '28+', desc: 'Sejak 1998' },
    { label: 'Siswa Aktif', value: '480+', desc: 'Kelas 7 · 8 · 9' },
    { label: 'Pendidik & Staf', value: '36', desc: 'Bersertifikasi' },
    { label: 'Akreditasi', value: 'A', desc: 'BAN-S/M Unggul' },
  ],
  chairman: {
    name: 'Opay Sopandi, S.Pd',
    role: 'Kepala MTs Al-Manshuriyah',
    quote:
      'Masa remaja adalah waktu terbaik menanamkan kemandirian, kecintaan pada Al-Qur’an, dan semangat berprestasi dalam lingkungan yang hangat.',
    message: [
      'Assalamu’alaikum Warahmatullahi Wabarakatuh.',
      'Selamat datang di portal resmi Madrasah Tsanawiyah (MTs) Al-Manshuriyah. Kami hadir mendampingi putra-putri Anda di fase remaja (kelas 7–9) agar tumbuh menjadi pribadi yang kokoh imannya, santun akhlaknya, dan siap bersaing dalam bidang sains maupun teknologi.',
      'Melalui sinergi antara guru, pembina ekstrakurikuler, serta komunikasi erat bersama orang tua, kami memastikan setiap siswa merasa aman, dihargai, dan terarah potensinya.',
    ],
  },
  vision:
    'Menjadi Madrasah Tsanawiyah unggulan yang membentuk generasi Islami, berakhlak mulia, berprestasi, serta unggul dalam bidang akademik, olahraga, seni, dan pengembangan bakat di era modern.',
  missions: [
    'Menyelenggarakan pendidikan Islami yang mengintegrasikan nilai-nilai keagamaan, ilmu pengetahuan, dan pembentukan karakter peserta didik.',
    'Mengembangkan potensi, minat, dan bakat siswa melalui berbagai kegiatan ekstrakurikuler di bidang olahraga, seni, dan keterampilan.',
    'Mendorong prestasi siswa melalui pembinaan dan pendampingan secara berkelanjutan dalam bidang akademik maupun nonakademik, baik di tingkat daerah, provinsi, maupun nasional.',
    'Mengoptimalkan pembinaan olahraga, khususnya bola voli dan futsal, sebagai wadah untuk membentuk siswa yang disiplin, sportif, percaya diri, dan berprestasi.',
    'Membangun lingkungan madrasah yang aman, nyaman, religius, disiplin, kreatif, serta mendukung setiap siswa untuk berkembang sesuai potensinya.',
  ],
  pillars: [
    {
      title: 'Kurikulum Kemenag & Sains',
      desc: 'Perpaduan ilmu agama yang mendalam dengan penguatan Matematika, IPA, Bahasa Inggris, dan Informatika.',
      icon: 'GraduationCap',
    },
    {
      title: 'Pembiasaan Ibadah & Akhlak',
      desc: 'Shalat Dhuha & Dzuhur berjamaah, tadarus pagi, kajian kitab dasar, serta pembinaan karakter islami.',
      icon: 'BookOpen',
    },
    {
      title: 'Lingkungan Aman & Ramah Remaja',
      desc: 'Pendampingan wali kelas dan BK yang komunikatif untuk mencegah perundungan serta melatih tanggung jawab.',
      icon: 'HeartHandshake',
    },
    {
      title: 'Unggul Prestasi Olahraga (Voli & Futsal)',
      desc: 'Juara 3 Voli Putri Tingkat Provinsi Jawa Barat, Juara 1 Voli Putra & Putri se-Kabupaten Cianjur, serta Juara Futsal Putra se-Kabupaten Cianjur.',
      icon: 'Sparkles',
    },
  ],
  boardMembers: [
    { name: 'Opay Sopandi, S.Pd', position: 'Kepala MTs Al-Manshuriyah' },
    { name: 'Ust. Zainal Abidin, Lc.', position: 'Wakil Kepala Bidang Kesiswaan' },
    { name: 'Ratna Sari, M.Si.', position: 'Wakil Kepala Bidang Kurikulum' },
    { name: 'Hj. Siti Fatimah, M.Ag.', position: 'Kepala Tata Usaha & Administrasi' },
  ],
  sharedFacilities: [
    {
      name: 'Masjid Jami’ Al-Manshuriyah',
      desc: 'Pusat ibadah berjamaah, shalat Dhuha & Dzuhur, kultum siswa, dan kegiatan keagamaan.',
      image: '/images/gallery/yayasan-kampus.jpg',
    },
    {
      name: 'Laboratorium IPA Terpadu',
      desc: 'Sarana praktikum Biologi dan Fisika lengkap dengan mikroskop dan alat peraga sains.',
      image: '/images/gallery/mts-sains.jpg',
    },
    {
      name: 'Laboratorium Komputer & Multimedia',
      desc: 'Fasilitas praktik Informatika, literasi digital, dan pelaksanaan Asesmen Berbasis Komputer.',
      image: '/images/programs/program-futsal.jpg',
    },
    {
      name: 'Perpustakaan & Pojok Literasi',
      desc: 'Koleksi buku pelajaran, referensi olimpiade, kitab keislaman, dan area baca nyaman.',
      image: '/images/gallery/posmad-2026.jpg',
    },
    {
      name: 'Lapangan Olahraga & Upacara',
      desc: 'Area futsal, basket, pencak silat, upacara bendera, serta kegiatan Pramuka Penggalang.',
      image: '/images/uniforms/seragam-pramuka.jpg',
    },
    {
      name: 'Kantin Sehat & Ruang UKS',
      desc: 'Kantin higienis terawasi serta ruang Unit Kesehatan Sekolah dan layanan konseling.',
      image: '/images/gallery/yayasan-kampus.jpg',
    },
  ],
};

export const units = {
  mts: {
    id: 'mts',
    code: 'MTs',
    name: 'MTs Al-Manshuriyah',
    level: 'Madrasah Tsanawiyah (Setara SMP · Kelas 7 – 9)',
    ageRange: 'Usia 12 – 15 Tahun',
    accreditation: 'Terakreditasi A',
    tagline: 'Disiplin Berkarakter, Unggul Sains, Berakhlak Qur’ani',
    shortDesc:
      'Masa pembentukan jati diri remaja dengan penguatan ilmu agama, sains, teknologi informatika, serta kepemimpinan OSIS dan Pramuka.',
    accentColor: 'sky',
    badgeClass: 'bg-sky-100 text-sky-900 border-sky-200',
    gradientClass: 'from-sky-600 via-blue-600 to-cyan-600',
    buttonClass: 'bg-sky-600 hover:bg-sky-700 text-white',
    whatsappAdmin: '6281234567892',
    adminName: 'Pak Awow (Admin SPMB MTs)',
    headmaster: {
      name: 'Opay Sopandi, S.Pd',
      title: 'Kepala MTs Al-Manshuriyah',
      greeting:
        'Fase remaja adalah masa emas menanamkan kemandirian dan tanggung jawab. MTs Al-Manshuriyah memadukan pendalaman ilmu keislaman, prestasi akademik sains, dan aktivitas organisasi agar siswa tumbuh tangguh di era digital.',
    },
    curriculum: [
      'Kurikulum Merdeka & Kementerian Agama RI (IPA, Matematika, Bahasa, PAI Lengkap)',
      'Pembiasaan Ibadah Harian (Shalat Dhuha, Dzuhur Berjamaah & Tadarus)',
      'Kajian Kitab Dasar (Aqidatul Awam, Safinatun Najah, Ta’lim Muta’allim)',
      'Informatika, Literasi Digital Sehat & Pembiasaan Bahasa Arab–Inggris',
    ],
    programs: [
      {
        title: 'Pembinaan Bola Voli (Putra & Putri)',
        desc: 'Latihan rutin terstruktur bersama pelatih berpengalaman untuk mencetak atlet berprestasi tingkat Kabupaten hingga Provinsi.',
        image: '/images/programs/program-voli.jpg',
      },
      {
        title: 'Tim Futsal & Badminton Prestasi',
        desc: 'Pembinaan teknik, strategi, dan mental bertanding yang rutin meraih juara di ajang POSMAD, HAB Kemenag, dan turnamen pelajar.',
        image: '/images/programs/program-futsal.jpg',
      },
      {
        title: 'Sanggar Tari ALMAN',
        desc: 'Pembinaan seni tari tradisional dan kreasi islami untuk mengasah bakat, keluwesan, dan kepercayaan diri siswi di berbagai pentas seni.',
        image: '/images/programs/program-tari.jpg',
      },
      {
        title: 'Asrama & Pondok Pesantren',
        desc: 'Fasilitas pondok pesantren yang nyaman dan terawasi bagi siswa-siswi yang tempat tinggalnya jauh dari madrasah.',
        image: '/images/programs/program-mabit.jpg',
      },
    ],
    extracurriculars: [
      'OSIS & MPK',
      'Pramuka Penggalang Inti',
      'Pencak Silat & Futsal',
      'Marawis & Hadroh Modern',
      'Jurnalistik & Fotografi Sekolah',
      'PMR (Palang Merah Remaja)',
      'KIR (Karya Ilmiah Remaja)',
      'Tilawah & Seni Baca Al-Qur’an',
    ],
    schedule: [
      { time: '06.45 – 07.20', activity: 'Apel Pagi, Shalat Dhuha & Tadarus Al-Qur’an' },
      { time: '07.20 – 10.10', activity: 'Kegiatan Belajar Mengajar Sesi 1' },
      { time: '10.10 – 10.35', activity: 'Istirahat 1' },
      { time: '10.35 – 12.15', activity: 'Kegiatan Belajar Mengajar Sesi 2' },
      { time: '12.15 – 13.00', activity: 'Shalat Dzuhur Berjamaah & Kultum Siswa' },
      { time: '13.00 – 14.30', activity: 'KBM Sesi 3 / Pembinaan Ekstrakurikuler' },
    ],
    achievements: [
      'Juara 3 PORSENI Madrasah MTs Tingkat Provinsi Jawa Barat 2026 di Tasikmalaya',
      'Grand Final Olimpiade Bahasa Inggris Tingkat Provinsi Jawa Barat (Keysha Bagja Munggaranti, Kelas VIIF) 2026',
      'Juara 2 Badminton Putri HAB Kemenag Ke-81 Wilayah 2 Kecamatan Pagelaran 2026',
      'Medali Perak Kompetisi Sains Madrasah (KSM) IPA Terintegrasi Tingkat Provinsi 2025',
      'Juara 1 Lomba Pidato Bahasa Arab Tingkat Kabupaten Cianjur 2025',
      'Juara 2 Turnamen Futsal Pelajar SMP/MTs Se-Kabupaten 2026',
      'Juara Umum Lomba Pramuka Penggalang Tingkat Kwartir Ranting 2026',
    ],
    achievementItems: [
      {
        id: 'ach-alman-porseni-2026',
        year: '2026',
        rank: 'Juara 3',
        title: 'PORSENI Madrasah MTs Tingkat Provinsi Jawa Barat 2026',
        level: 'Provinsi Jawa Barat',
        category: 'Olahraga',
        winner: 'Tim Voli Putri MTs Al-Manshuriyah Pagelaran (Kontingen Kab. Cianjur)',
        description:
          'Meraih Juara 3 pada ajang PORSENI Madrasah MTs Tingkat Provinsi Jawa Barat tahun 2026 di Tasikmalaya mewakili Kabupaten Cianjur.',
        image: '/images/gallery/porseni-2026.jpg',
      },
      {
        id: 'ach-alman-1',
        year: '2026',
        rank: 'Grand Finalis Provinsi',
        title: 'Olimpiade Bahasa Inggris — Olimpiade Obor Langit Tingkat Provinsi Jawa Barat',
        level: 'Provinsi Jawa Barat',
        category: 'Akademik',
        winner: 'Keysha Bagja Munggaranti (Kelas VIIF)',
        description:
          'Berhasil lolos ke babak Grand Final Tingkat Provinsi Jawa Barat pada ajang Olimpiade Obor Langit mata pelajaran Bahasa Inggris.',
        image: '/images/gallery/keysha-olimpiade.jpg',
      },
      {
        id: 'ach-alman-2',
        year: '2026',
        rank: 'Juara 2',
        title: 'Badminton Putri Hari Amal Bakti (HAB) Kemenag Ke-81',
        level: 'Kecamatan Pagelaran',
        category: 'Olahraga',
        winner: 'Tim Badminton Putri MTs Al-Manshuriyah',
        description:
          'Meraih Juara 2 cabang Badminton Putri pada peringatan Hari Amal Bakti (HAB) Kemenag Ke-81 Wilayah 2 Kecamatan Pagelaran (23–24 November 2026).',
        image: '/images/gallery/posmad-2026.jpg',
      },
      {
        id: 'ach-1',
        year: '2026',
        rank: 'Juara Umum',
        title: 'Lomba Pramuka Penggalang Tingkat Kwartir Ranting',
        level: 'Kecamatan',
        category: 'Pramuka',
        winner: 'Regu Inti Pramuka MTs Al-Manshuriyah',
        description:
          'Meraih piala bergilir setelah memenangkan kategori PBB, pionering, sandi morse, dan kekompakan regu di lapangan Pagelaran.',
        image: '/images/uniforms/seragam-pramuka.jpg',
      },
      {
        id: 'ach-2',
        year: '2026',
        rank: 'Juara 2',
        title: 'Turnamen Futsal Pelajar SMP/MTs Se-Kabupaten',
        level: 'Kabupaten',
        category: 'Olahraga',
        winner: 'Tim Futsal MTs Al-Manshuriyah',
        description:
          'Menembus babak final setelah mengalahkan 16 tim pelajar tingkat SMP/MTs dan membawa pulang trofi juara 2.',
        image: '/images/gallery/posmad-2026.jpg',
      },
      {
        id: 'ach-3',
        year: '2025',
        rank: 'Medali Perak',
        title: 'Kompetisi Sains Madrasah (KSM) IPA Terintegrasi',
        level: 'Provinsi',
        category: 'Sains & KSM',
        winner: 'Naufal Hakim (Kelas 8A)',
        description:
          'Berhasil menyisihkan ratusan peserta se-provinsi pada cabang IPA terintegrasi nilai keislaman di bawah bimbingan Klinik Olimpiade MTs.',
        image: '/images/gallery/mts-sains.jpg',
      },
      {
        id: 'ach-4',
        year: '2025',
        rank: 'Juara 1',
        title: 'Lomba Pidato Bahasa Arab (Khitobah)',
        level: 'Jabodetabek',
        category: 'Bahasa',
        winner: 'Aisyah Zahra (Kelas 9A)',
        description:
          'Meraih nilai tertinggi dalam lomba pidato Bahasa Arab antar madrasah melalui pembinaan rutin ekstrakurikuler Muhadhoroh.',
        image: '/images/gallery/yayasan-kampus.jpg',
      },
    ],
    teachers: [
      {
        id: 'st-1',
        name: 'Opay Sopandi, S.Pd',
        category: 'Pimpinan',
        role: 'Kepala MTs Al-Manshuriyah',
        homeroomClass: '',
        photo: '',
      },
      {
        id: 'st-2',
        name: 'Ratna Sari, M.Si.',
        category: 'Pimpinan',
        role: 'Waka Kurikulum & Pembina Olimpiade IPA',
        homeroomClass: 'Wali Kelas 9A',
        photo: '',
      },
      {
        id: 'st-3',
        name: 'Ust. Zainal Abidin, Lc.',
        category: 'Pimpinan',
        role: 'Waka Kesiswaan & Guru Bahasa Arab',
        homeroomClass: 'Wali Kelas 8A',
        photo: '',
      },
      {
        id: 'st-4',
        name: 'Ahmad Fauzi, S.Pd.',
        category: 'Guru',
        role: 'Guru Matematika & Pembina Pramuka',
        homeroomClass: 'Wali Kelas 7A',
        photo: '',
      },
      {
        id: 'st-5',
        name: 'Rizky Pratama, S.Kom.',
        category: 'Guru',
        role: 'Guru Informatika & Multimedia',
        homeroomClass: 'Wali Kelas 7B',
        photo: '',
      },
      {
        id: 'st-6',
        name: 'Hj. Siti Fatimah, M.Ag.',
        category: 'Guru',
        role: 'Guru Al-Qur’an Hadits & Pembina Keputrian',
        homeroomClass: 'Wali Kelas 8B',
        photo: '',
      },
      {
        id: 'st-7',
        name: 'Dewi Lestari, S.Pd.',
        category: 'Guru',
        role: 'Guru Bahasa Inggris & English Club',
        homeroomClass: 'Wali Kelas 9B',
        photo: '',
      },
      {
        id: 'st-8',
        name: 'Ust. Abdurrahman Hakim, S.Pd.I',
        category: 'Guru',
        role: 'Guru Fiqih & Pembina Keagamaan',
        homeroomClass: '',
        photo: '',
      },
      {
        id: 'st-9',
        name: 'Hendra Wijaya, S.E.',
        category: 'Staff TU',
        role: 'Kepala Tata Usaha & Admin SPMB',
        homeroomClass: '',
        photo: '',
      },
      {
        id: 'st-10',
        name: 'Nurul Aini, A.Md.',
        category: 'Staff TU',
        role: 'Staf Administrasi, Bendahara & Operator EMIS',
        homeroomClass: '',
        photo: '',
      },
      {
        id: 'st-11',
        name: 'M. Yusuf Pratama',
        category: 'Staff TU',
        role: 'Petugas Perpustakaan & Sarana Prasarana',
        homeroomClass: '',
        photo: '',
      },
    ],
    feeSummary: {
      formulir: 'Rp 200.000 (Biaya Masuk)',
      spp: 'Gratis (Rp 0 / bulan)',
      note: 'Hanya dikenakan biaya masuk sebesar Rp 200.000 sekali di awal. Setelah itu tidak ada biaya SPP atau pungutan lainnya.',
    },
  },
};

export const newsItems = [
  {
    id: 107,
    category: 'MTs',
    date: '15 Juli 2026',
    title: 'Kebersamaan MPLS 2026: Makan Bersama & Shalat Berjamaah',
    excerpt:
      'Peserta didik baru MTs Al-Manshuriyah 2026 mengisi energi dengan makan bersama dan melaksanakan shalat berjamaah di sela kegiatan MPLS.',
    content: [
      'Di sela rangkaian kegiatan Masa Pengenalan Lingkungan Sekolah (MPLS) MTs Al-Manshuriyah 2026, seluruh peserta didik baru mengikuti kegiatan makan bersama untuk menjaga semangat dan kebersamaan.',
      'Selain makan bersama, para siswa juga dibiasakan melaksanakan shalat berjamaah sebagai bagian dari pembinaan karakter islami di lingkungan madrasah.',
    ],
    highlight: false,
    image: '/images/gallery/mpls-makan-bersama-2026.jpg',
  },
  {
    id: 106,
    category: 'MTs',
    date: '15 Juli 2026',
    title: 'Penutupan MPLS MTs Al-Manshuriyah 2026 Berjalan Lancar',
    excerpt:
      'Kegiatan Masa Pengenalan Lingkungan Sekolah (MPLS) MTs Al-Manshuriyah 2026 resmi ditutup dengan penuh kegembiraan dan kebersamaan.',
    content: [
      'Penutupan Masa Pengenalan Lingkungan Sekolah (MPLS) MTs Al-Manshuriyah 2026 telah terlaksana dengan lancar dan tertib.',
      'Terima kasih kepada seluruh panitia, guru, dan pihak yang terlibat, serta selamat datang di keluarga besar ALMAN bagi seluruh peserta didik baru.',
      'Semoga betah, bahagia, dan mendapatkan ilmu yang bermanfaat sehingga menjadi anak-anak yang sholeh dan sholehah.',
    ],
    highlight: true,
    image: '/images/gallery/penutupan-mpls-2026.jpg',
  },
  {
    id: 105,
    category: 'MTs',
    date: '04 Desember 2026',
    title: 'Jumat Bersalawat & Siraman Ilmu Bersama Bapak Sulthan Shall',
    excerpt:
      'Kegiatan rutin Jumat Bersalawat dan siraman ilmu di MTs Al-Manshuriyah untuk menambah wawasan keagamaan serta membentuk karakter siswa.',
    content: [
      'MTs Al-Manshuriyah Pagelaran melaksanakan kegiatan Jumat Bersalawat dan siraman ilmu yang disampaikan oleh Bapak Sulthan Shall.',
      'Seluruh siswa mengikuti kegiatan dengan khidmat dan antusias. Semoga menambah wawasan keagamaan dan dapat diamalkan sebagai bekal kehidupan sehari-hari.',
    ],
    highlight: true,
    image: '/images/gallery/jumat-bersalawat.jpg',
  },
  {
    id: 104,
    category: 'MTs',
    date: '10 Agustus 2026',
    title: 'Apresiasi Atlet POSMAD: Tim Voli & Futsal MTs Al-Manshuriyah Melaju ke Provinsi',
    excerpt:
      'Tim Voli Putra, Voli Putri, serta Tim Futsal MTs Al-Manshuriyah resmi melaju mewakili Kabupaten Cianjur di tingkat Provinsi Jawa Barat.',
    content: [
      'MTs Al-Manshuriyah Pagelaran memberikan apresiasi setinggi-tingginya kepada para atlet POSMAD yang telah berjuang dan mengharumkan nama madrasah.',
      'Tim Voli Putra, Tim Voli Putri, serta Tim Futsal MTs Al-Manshuriyah berhasil lolos dan akan melaju mewakili Kabupaten Cianjur di ajang tingkat Provinsi Jawa Barat.',
      'Semoga seluruh tim diberikan kelancaran, kekompakan, dan hasil terbaik pada pertandingan tingkat provinsi mendatang.',
    ],
    highlight: true,
    image: '/images/gallery/posmad-2026.jpg',
  },
  {
    id: 101,
    category: 'MTs',
    date: '06 Desember 2026',
    title: 'Armada Khusus Siswa ALMAN TRANS Resmi Beroperasi di Pagelaran',
    excerpt:
      'Yayasan Perguruan Islam Al-Manshuriyah Pagelaran meluncurkan armada antar-jemput khusus siswa MTs Al-Manshuriyah untuk memudahkan akses belajar.',
    content: [
      'Manajemen Yayasan Perguruan Islam Al-Manshuriyah Pagelaran resmi mengoperasikan Armada Khusus Siswa MTs Al-Manshuriyah (ALMAN TRANS) mulai Senin, 7 Desember 2026.',
      'Rute layanan meliputi Caringin – Rawakalong – Simpang Tangkil – Pasar Pasir Pari – Cibeureum – Kampus ALMAN Pagelaran (serta rute sebaliknya pada jam pulang sekolah).',
      'Program ini hadir untuk memberikan kenyamanan, keamanan, dan ketepatan waktu bagi seluruh siswa MTs Al-Manshuriyah.',
    ],
    highlight: true,
    image: '/images/gallery/yayasan-kampus.jpg',
  },
  {
    id: 102,
    category: 'MTs',
    date: '04 Desember 2026',
    title: 'Class Meeting MTs Al-Manshuriyah Pagelaran: Bersama Meraih Prestasi',
    excerpt:
      'Kegiatan Class Meeting pasca-ujian digelar 07–15 Desember dengan cabang lomba Seni & Kreativitas, Keagamaan, hingga Olahraga.',
    content: [
      'MTs Al-Manshuriyah Pagelaran menyelenggarakan Class Meeting pada 07–15 Desember dengan tema "Bersama Meraih Prestasi, Bersatu Dalam Kreasi".',
      'Berbagai perlombaan digelar untuk menyalurkan bakat siswa, meliputi Baca Sajak/Puisi, Pop Song, Pentas Seni, Kaligrafi, Lomba Adzan & Dakwah, serta Futsal Putra, Voli, Badminton, dan E-Sport.',
    ],
    highlight: true,
    image: '/images/gallery/class-meeting-2026.jpg',
  },
  {
    id: 103,
    category: 'MTs',
    date: '28 November 2026',
    title: 'Pelaksanaan ASAS Tahun Ajaran 2026–2027 Berjalan Tertib dan Lancar',
    excerpt:
      'Siswa-siswi MTs Al-Manshuriyah Pagelaran mengikuti Asesmen Sumatif Akhir Semester (ASAS) 2026–2027 dengan penuh semangat dan kedisiplinan.',
    content: [
      'Asesmen Sumatif Akhir Semester (ASAS) Tahun Ajaran 2026–2027 di MTs Al-Manshuriyah Pagelaran berlangsung tertib dan lancar.',
      'Dokumentasi kegiatan dan informasi resmi madrasah juga dapat diikuti melalui Saluran WhatsApp resmi ALMAN 72.',
    ],
    highlight: false,
    image: '/images/gallery/asas-2026.jpg',
  },
  {
    id: 1,
    category: 'MTs',
    date: '28 November 2026',
    title: 'Pembukaan SPMB MTs Al-Manshuriyah Tahun Ajaran 2027/2028 Gelombang 1',
    excerpt:
      'Pendaftaran siswa baru kelas 7 MTs Al-Manshuriyah resmi dibuka dengan potongan biaya pengembangan 30% dan jalur beasiswa prestasi.',
    content: [
      'MTs Al-Manshuriyah resmi membuka Sistem Penerimaan Murid Baru (SPMB) Gelombang 1 untuk Tahun Ajaran 2027/2028 mulai 1 Desember 2026 hingga 28 Februari 2027.',
      'Calon siswa lulusan SD/MI dapat mendaftar secara praktis melalui halaman SPMB website ini atau berkonsultasi langsung via WhatsApp dengan Admin SPMB MTs.',
      'Pada Gelombang 1 tersedia potongan Uang Pengembangan 30%, gratis seragam olahraga, serta jalur khusus beasiswa prestasi olahraga dan akademik.',
    ],
    highlight: true,
    image: '/images/gallery/yayasan-kampus.jpg',
  },
  {
    id: 2,
    category: 'MTs',
    date: '19 November 2026',
    title: 'Tim Sains MTs Al-Manshuriyah Raih Medali Perak KSM Tingkat Provinsi',
    excerpt:
      'Ananda Naufal Hakim (Kelas 8A) berhasil membawa pulang medali perak pada ajang Kompetisi Sains Madrasah cabang IPA Terintegrasi.',
    content: [
      'Kabar membanggakan datang dari ajang Kompetisi Sains Madrasah (KSM) tingkat Provinsi. Siswa MTs Al-Manshuriyah, Naufal Hakim, sukses meraih Medali Perak setelah bersaing dengan ratusan peserta dari berbagai daerah.',
      'Pembina Klinik Olimpiade MTs berkomitmen terus memperluas pembinaan minat sains agar semakin banyak siswa yang berani berkompetisi di tingkat nasional.',
    ],
    image: '/images/gallery/mts-sains.jpg',
  },
  {
    id: 3,
    category: 'MTs',
    date: '10 November 2026',
    title: 'Latihan Dasar Kepemimpinan Siswa (LDKS) Pengurus OSIS & MPK Baru',
    excerpt:
      'Sebanyak 42 pengurus OSIS terpilih mengikuti pembinaan kepemimpinan, manajemen acara, dan etika organisasi selama dua hari.',
    content: [
      'Wakil Kepala Bidang Kesiswaan bersama pembina OSIS menyelenggarakan kegiatan LDKS bertema “Pemimpin Muda Berakhlak & Inovatif” di lingkungan kampus MTs Al-Manshuriyah.',
      'Para peserta mendapatkan materi public speaking, penyusunan program kerja madrasah, hingga simulasi kerja tim.',
    ],
    image: '/images/uniforms/seragam-pramuka.jpg',
  },
  {
    id: 4,
    category: 'MTs',
    date: '02 November 2026',
    title: 'Wisuda Tahfidz Juz 30 & Apresiasi Juara Pidato Bahasa Arab',
    excerpt:
      'Suasana haru menyelimuti aula madrasah saat para siswa MTs menuntaskan setoran hafalan dan menerima penghargaan lomba bahasa.',
    content: [
      'Sebanyak 58 siswa kelas 8 dan 9 mengikuti prosesi uji publik dan wisuda tahfidz Al-Qur’an di hadapan para orang tua wali murid.',
      'Dalam kesempatan yang sama, madrasah juga memberikan apresiasi kepada tim Muhadhoroh yang berhasil meraih juara 1 lomba pidato Bahasa Arab tingkat Jabodetabek.',
    ],
    image: '/images/gallery/posmad-2026.jpg',
  },
];

export const ppdbInfo = {
  academicYear: '2027/2028',
  waves: [
    {
      name: 'Gelombang 1 (Early Bird)',
      period: '1 Desember 2026 – 28 Februari 2027',
      benefit: 'Potongan Uang Pengembangan 30% & Gratis Seragam Olahraga',
      status: 'Sedang Dibuka',
    },
    {
      name: 'Gelombang 2 (Reguler)',
      period: '1 Maret – 31 Mei 2027',
      benefit: 'Potongan Uang Pengembangan 15%',
      status: 'Segera',
    },
    {
      name: 'Gelombang 3 (Akhir)',
      period: '1 Juni – 10 Juli 2027',
      benefit: 'Selama kuota kelas masih tersedia',
      status: 'Menyusul',
    },
  ],
  steps: [
    {
      step: '01',
      title: 'Isi Form & Hubungi Admin SPMB',
      desc: 'Lengkapi data calon siswa melalui formulir di halaman ini lalu kirim ke WhatsApp Admin MTs Al-Manshuriyah.',
    },
    {
      step: '02',
      title: 'Lengkapi Berkas Pendaftaran',
      desc: 'Menyerahkan fotokopi Rapor kelas 5 & 6, Akta Kelahiran, Kartu Keluarga, NISN, dan Pas Foto.',
    },
    {
      step: '03',
      title: 'Pemetaan Akademik & Baca Qur’an',
      desc: 'Calon siswa mengikuti tes literasi dasar, numerasi, dan pemetaan kemampuan membaca Al-Qur’an.',
    },
    {
      step: '04',
      title: 'Pengumuman & Daftar Ulang',
      desc: 'Hasil seleksi diumumkan maksimal 3 hari kerja, dilanjutkan pengukuran seragam dan daftar ulang.',
    },
  ],
  requirements: {
    mts: [
      'Lulusan SD/MI atau sedang duduk di kelas 6 tahun ajaran 2026/2027',
      'Fotokopi Rapor kelas 5 & 6 yang dilegalisir',
      'Fotokopi Akta Kelahiran, Kartu Keluarga (2 lembar), dan bukti NISN',
      'Pas foto berwarna ukuran 3x4 sebanyak 4 lembar',
      'Fotokopi piagam/sertifikat prestasi akademik atau olahraga (jika mendaftar jalur prestasi)',
    ],
  },
};

export const galleryItems = [
  {
    id: 'gal-1',
    category: 'MTs',
    tag: 'Kampus & Masjid',
    date: 'November 2026',
    title: 'Suasana Pagi Lingkungan Kampus & Masjid MTs Al-Manshuriyah',
    caption:
      'Lingkungan belajar asri, bersih, dan nyaman dengan Masjid Jami’ sebagai pusat pembiasaan shalat berjamaah dan kegiatan keagamaan.',
    image: '/images/gallery/yayasan-kampus.jpg',
  },
  {
    id: 'gal-2',
    category: 'MTs',
    tag: 'Praktikum Sains',
    date: 'November 2026',
    title: 'Praktikum Laboratorium IPA Terpadu Siswa MTs',
    caption:
      'Pendalaman materi sains melalui pengamatan mikroskop dan eksperimen terbimbing oleh guru pembina.',
    image: '/images/gallery/mts-sains.jpg',
  },
  {
    id: 'gal-3',
    category: 'MTs',
    tag: 'Prestasi',
    date: 'November 2026',
    title: 'Apresiasi Juara Kompetisi Akademik & Sains Siswa',
    caption:
      'Siswa-siswi MTs Al-Manshuriyah terus menorehkan prestasi membanggakan di tingkat kabupaten hingga provinsi.',
    image: '/images/gallery/posmad-2026.jpg',
  },
  {
    id: 'gal-4',
    category: 'MTs',
    tag: 'Multimedia & TIK',
    date: 'Oktober 2026',
    title: 'Pembelajaran Informatika & Desain di Lab Komputer',
    caption:
      'Membekali siswa MTs dengan keterampilan teknologi digital, pemrograman dasar, dan desain kreatif.',
    image: '/images/programs/program-futsal.jpg',
  },
  {
    id: 'gal-5',
    category: 'MTs',
    tag: 'Pramuka',
    date: 'Oktober 2026',
    title: 'Kegiatan Pramuka & Permainan Kekompakan di Lapangan',
    caption:
      'Melatih jiwa kepemimpinan, kerja sama tim, dan kedisiplinan siswa melalui aktivitas kepramukaan.',
    image: '/images/uniforms/seragam-pramuka.jpg',
  },
];
