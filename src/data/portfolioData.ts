export type Language = 'id' | 'en';

export interface ProjectData {
  id: string;
  title: { id: string; en: string };
  year: string;
  type: { id: string; en: string };
  isFeatured?: boolean;
  role: { id: string; en: string };
  description: { id: string; en: string };
  technologies: string[];
  image: string;
  simulationType: 'nfc-attendance' | 'scada-temperature' | 'smart-trash' | 'air-quality' | 'smart-parking';
}

export interface TimelineItem {
  id: string;
  category: 'work' | 'education' | 'organization';
  period: string;
  title: { id: string; en: string };
  institution: string;
  logo?: string;
  location: string;
  role?: { id: string; en: string };
  description?: { id: string; en: string };
  highlights: { id: string[]; en: string[] };
  badge?: { id: string; en: string };
}

export interface SkillCategory {
  id: string;
  name: { id: string; en: string };
  iconName: string;
  skills: string[];
}

export interface CredentialItem {
  id: string;
  type: 'certification' | 'achievement';
  title: { id: string; en: string };
  issuer: string;
  logo?: string;
  date: { id: string; en: string };
  image: string;
  description?: { id: string; en: string };
}

export const portfolioData = {
  personal: {
    name: 'Hafizh Ramadhana',
    titleDegree: 'Sarjana Terapan Teknologi Rekayasa Komputer Jaringan',
    titleDegreeEn: 'Applied Bachelor in Computer Network Engineering Technology',
    focus: {
      id: 'Jaringan • IoT • Pengembangan Aplikasi',
      en: 'Networking • IoT • Application Development',
    },
    location: 'Kota Juang, Bireuen, Aceh',
    whatsapp: '081376752304',
    whatsappUrl: 'https://wa.me/6281376752304',
    email: 'hafizhoppo37@gmail.com',
    photo: '/foto-hafizh.png',
    cvFile: '/cv.pdf',
    gpa: '3,76 / 4,00',
    honor: 'Cum Laude',
    statusAvailability: {
      id: 'Tersedia untuk Peluang Kerja / Operasional IT',
      en: 'Available for Career Opportunities / IT Operations',
    },
    summary: {
      id: 'Lulusan Sarjana Terapan Teknologi Rekayasa Komputer Jaringan (IPK 3,76/4,00, Cum Laude) dengan pengalaman magang pemeliharaan perangkat dan simulasi monitoring SCADA berbasis IP di PT PLN (Persero) UP2D Aceh, serta proyek IoT dan Cyber-Physical System. Terbiasa melakukan troubleshooting, pengujian sistem, dan dokumentasi teknis secara sistematis. Berpengalaman memimpin kegiatan organisasi, dan siap berkontribusi di bidang teknologi informasi, jaringan, maupun operasional perusahaan.',
      en: 'Graduate with an Applied Bachelor\'s Degree in Computer Network Engineering Technology (GPA 3.76/4.00, Cum Laude) with internship experience in hardware maintenance and IP-based SCADA monitoring simulation at PT PLN (Persero) UP2D Aceh, alongside IoT and Cyber-Physical System projects. Skilled in systematic troubleshooting, rigorous system testing, and technical documentation. Proven leadership in organizational programs, fully prepared to contribute in IT engineering, networking, and enterprise operations.',
    },
  },

  marqueeItems: [
    'JARINGAN KOMPUTER',
    'TEKNIK KOMPUTER',
    'CISCO PACKET TRACER',
    'PENGUJIAN & TROUBLESHOOTING SISTEM',
    'INTERNET OF THINGS (IOT)',
    'CYBER-PHYSICAL SYSTEM (CPS)',
    'NFC & SMART CARD',
    'FLUTTER & DART',
    'ANDROID DEVELOPMENT',
    'FIREBASE & CLOUD FIRESTORE',
    'MICROSOFT WORD, EXCEL & POWERPOINT',
    'KEPEMIMPINAN & PROBLEM SOLVING',
  ],

  stats: [
    {
      value: '3.76',
      unit: '/ 4.00',
      label: { id: 'IPK Cum Laude', en: 'Cum Laude GPA' },
      detail: { id: 'Predikat Kelulusan Tertinggi', en: 'Highest Honors Distinction' },
    },
    {
      value: '2026',
      unit: '',
      label: { id: 'Kelulusan Politeknik', en: 'Polytechnic Graduation' },
      detail: { id: 'Politeknik Negeri Lhokseumawe', en: 'State Polytechnic of Lhokseumawe' },
    },
    {
      value: '5+',
      unit: 'Proyek',
      label: { id: 'Rekayasa IoT & Sistem', en: 'IoT & Systems Projects' },
      detail: { id: 'CPS, SCADA & Embedded', en: 'CPS, SCADA & Embedded' },
    },
    {
      value: '6',
      unit: 'Bulan',
      label: { id: 'Magang Industri PLN', en: 'PLN Industrial Internship' },
      detail: { id: 'PT PLN (Persero) UP2D Aceh', en: 'PT PLN (Persero) UP2D Aceh' },
    },
  ],

  timeline: [
    {
      id: 'work-pln',
      category: 'work',
      period: 'Februari – Juli 2025',
      title: {
        id: 'Peserta Magang Bidang Pemeliharaan & SCADA IP',
        en: 'Maintenance & IP SCADA Systems Intern',
      },
      institution: 'PT PLN (Persero) UP2D Aceh',
      location: 'Banda Aceh',
      role: { id: 'Divisi Pemeliharaan Perangkat', en: 'Hardware Maintenance Division' },
      highlights: {
        id: [
          'Membantu pemeliharaan dan pemeriksaan perangkat sesuai prosedur kerja dan standar K3.',
          'Memeriksa kondisi peralatan transmisi/kontrol dan mengidentifikasi potensi gangguan operasional.',
          'Mendokumentasikan hasil pemeliharaan preventif dan korektif secara sistematis.',
          'Berkoordinasi dengan tim teknisi untuk kelancaran pekerjaan teknis dan operasional lapangan.',
        ],
        en: [
          'Assisted equipment maintenance and inspections following operational procedures and OHS (K3) standards.',
          'Inspected transmission/control devices and proactively identified potential operational disruptions.',
          'Systematically documented results of preventive and corrective maintenance activities.',
          'Coordinated seamlessly with technical teams to ensure smooth field and operational workflows.',
        ],
      },
      badge: { id: 'Pengalaman Industri', en: 'Industry Experience' },
    },
    {
      id: 'edu-pnl',
      category: 'education',
      period: '2022 – September 2026',
      title: {
        id: 'Sarjana Terapan (D4) Teknologi Rekayasa Komputer Jaringan',
        en: 'Applied Bachelor (D4) in Computer Network Engineering Technology',
      },
      institution: 'Politeknik Negeri Lhokseumawe',
      location: 'Lhokseumawe, Aceh',
      role: { id: 'Mahasiswa (IPK 3,76 / 4,00)', en: 'Undergraduate (GPA 3.76 / 4.00)' },
      highlights: {
        id: [
          'Lulus September 2026 dengan predikat kehormatan Cum Laude.',
          'Fokus riset tugas akhir/skripsi: Cyber-Physical System Presensi Smart Card berbasis NFC & Cloud Firestore.',
          'Menguasai jaringan komputer, simulasi Cisco Packet Tracer, Internet of Things (IoT), serta pengujian dan troubleshooting sistem.',
        ],
        en: [
          'Graduated September 2026 with Cum Laude honors distinction.',
          'Undergraduate thesis focus: Cyber-Physical System Smart Card Attendance using NFC & Cloud Firestore.',
          'Skilled in computer networks, Cisco Packet Tracer simulation, Internet of Things (IoT), and system testing & troubleshooting.',
        ],
      },
      badge: { id: 'Cum Laude (3.76)', en: 'Cum Laude (3.76)' },
    },
    {
      id: 'org-genbi',
      category: 'organization',
      period: '2023 – 2024',
      title: {
        id: 'Ketua Divisi Pendidikan dan Kebudayaan',
        en: 'Head of Education and Culture Division',
      },
      institution: 'GenBI (Generasi Baru Indonesia) Politeknik Negeri Lhokseumawe',
      location: 'Lhokseumawe',
      highlights: {
        id: [
          'Memimpin dan mengeksekusi 5 program kerja unggulan berorientasi pemberdayaan masyarakat:',
          '1) Explore with GenBI — Pengenalan inovasi sains dan teknologi untuk generasi muda.',
          '2) Sosialisasi BI — Edukasi kebanksentralan dan literasi keuangan digital (QRIS & Rupiah).',
          '3) Saweu Syehdara Literasi Pelosok Negeri — Pengabdian dan penguatan literasi baca di pedalaman.',
          '4) GenBI Lightreads — Diskusi bedah wawasan dan literasi publik.',
          '5) GenBI Trip to School — Kampanye motivasi studi lanjut dan pembentukan karakter pelajar.',
        ],
        en: [
          'Led and successfully executed 5 flagship community empowerment programs:',
          '1) Explore with GenBI — Fostering science and tech curiosity for youth.',
          '2) Sosialisasi BI — Digital financial literacy campaigns (QRIS & Central Bank education).',
          '3) Saweu Syehdara Literasi Pelosok Negeri — Rural community service and literacy outreach.',
          '4) GenBI Lightreads — Interactive educational discussions and knowledge sharing.',
          '5) GenBI Trip to School — Academic motivation and character development roadshow.',
        ],
      },
      badge: { id: 'Kepemimpinan', en: 'Leadership' },
    },
    {
      id: 'org-dpm',
      category: 'organization',
      period: 'Mei 2024',
      title: {
        id: 'Ketua Pelaksana Rapat Koordinasi I',
        en: 'Chief Organizing Committee for Coordination Meeting I',
      },
      institution: 'DPM (Dewan Perwakilan Mahasiswa) Politeknik Negeri Lhokseumawe',
      location: 'Lhokseumawe',
      highlights: {
        id: [
          'Mengkoordinasikan kepanitiaan lintas divisi dalam merencanakan serta menyelenggarakan forum legislatif mahasiswa.',
          'Mengelola manajemen waktu, alur acara, serta logistik teknis persidangan secara terstruktur.',
        ],
        en: [
          'Coordinated cross-functional committees in organizing the premier student legislative assembly.',
          'Managed timeline execution, agenda proceedings, and logistical operations seamlessly.',
        ],
      },
      badge: { id: 'Event Management', en: 'Event Management' },
    },
    {
      id: 'org-satgas',
      category: 'organization',
      period: '2021',
      title: {
        id: 'Ketua Umum Satuan Tugas Anti Narkoba',
        en: 'Chairman of Anti-Narcotics Student Task Force',
      },
      institution: 'SMA Negeri 1 Bireuen',
      location: 'Bireuen, Aceh',
      highlights: {
        id: [
          'Memimpin organisasi tingkat sekolah dalam kampanye edukasi preventif bahaya narkoba bagi pelajar.',
          'Membangun koordinasi intensif bersama pihak sekolah dan instansi pembina terkait.',
        ],
        en: [
          'Spearheaded school-level preventative awareness campaigns against substance abuse.',
          'Fostered close communication channels with school faculty and supervisory civic agencies.',
        ],
      },
      badge: { id: 'Ketua Umum', en: 'President' },
    },
  ] as TimelineItem[],

  projects: [
    {
      id: 'nfc-attendance-cps',
      title: {
        id: 'Cyber-Physical System Presensi Smart Card Berbasis NFC',
        en: 'Cyber-Physical System NFC Smart Card Attendance',
      },
      year: '2026',
      type: { id: 'Proyek Akhir / Skripsi', en: 'Undergraduate Thesis / Final Project' },
      isFeatured: true,
      role: { id: 'Perancang & Pengembang Sistem', en: 'System Designer & Developer' },
      description: {
        id: 'Merancang dan mengembangkan sistem presensi berbasis NFC smart card dengan mengintegrasikan NFC, geofencing GPS, Firebase Authentication, dan Cloud Firestore. Sistem diuji secara menyeluruh agar proses presensi dan penyimpanan data berjalan sesuai rancangan.',
        en: 'Designed and developed an NFC smart card attendance system integrating NFC, GPS geofencing, Firebase Authentication, and Cloud Firestore. Fully tested so attendance recording and data storage run as designed.',
      },
      technologies: ['NFC', 'Cyber-Physical System', 'GPS Geofencing', 'Firebase Authentication', 'Cloud Firestore'],
      image: '/proyek/proyek-presensi-nfc.jpg',
      simulationType: 'nfc-attendance',
    },
    {
      id: 'scada-server-monitoring',
      title: {
        id: 'Simulasi Monitoring Suhu Ruangan Server SCADA Berbasis IP Menggunakan Cisco',
        en: 'IP-Based SCADA Server Room Temperature Monitoring Simulation Using Cisco',
      },
      year: '2025',
      type: { id: 'Proyek Magang – PT PLN (Persero) UP2D Aceh', en: 'Internship Project – PT PLN (Persero) UP2D Aceh' },
      role: { id: 'Perancang Simulasi Jaringan', en: 'Network Simulation Designer' },
      description: {
        id: 'Merancang simulasi sistem monitoring suhu ruangan server SCADA berbasis IP menggunakan Cisco untuk membaca suhu, mengirim data lewat jaringan IP, dan menampilkannya pada panel monitoring.',
        en: 'Designed an IP-based SCADA server room temperature monitoring simulation using Cisco to read temperature, transmit over IP network, and display on the monitoring panel.',
      },
      technologies: ['Cisco', 'Cisco Packet Tracer', 'Jaringan IP', 'SCADA Monitoring'],
      image: '/proyek/proyek-scada-monitoring.jpg',
      simulationType: 'scada-temperature',
    },
    {
      id: 'smart-trash-bin',
      title: {
        id: 'Smart Trash Bin',
        en: 'Smart Trash Bin',
      },
      year: '2023',
      type: { id: 'Proyek Tim Berbasis IoT', en: 'IoT Team Project' },
      role: { id: 'Perancang & Penguji Sistem', en: 'System Designer & Tester' },
      description: {
        id: 'Perancangan dan pengujian sistem tempat sampah pintar berbasis IoT untuk memantau level pengisian tempat sampah hingga status penuh.',
        en: 'Design and testing of an IoT-based smart trash bin system to read waste fill level and update full status.',
      },
      technologies: ['IoT', 'Pengujian Sistem'],
      image: '/proyek/proyek-smart-trash.jpg',
      simulationType: 'smart-trash',
    },
    {
      id: 'air-quality-monitoring',
      title: {
        id: 'Air Quality Monitoring System',
        en: 'Air Quality Monitoring System',
      },
      year: '2024',
      type: { id: 'Proyek Tim Berbasis IoT', en: 'IoT Team Project' },
      role: { id: 'Perancang & Penguji Sistem', en: 'System Designer & Tester' },
      description: {
        id: 'Perancangan dan pengujian sistem monitoring kualitas udara berbasis IoT untuk membaca kondisi udara, menampilkan nilai, dan memperbarui status kualitas udara.',
        en: 'Design and testing of an IoT-based air quality monitoring system to read air condition, display values, and update quality status.',
      },
      technologies: ['IoT', 'Pengujian Sistem'],
      image: '/proyek/proyek-air-quality.jpg',
      simulationType: 'air-quality',
    },
    {
      id: 'smart-parking-system',
      title: {
        id: 'Smart Parking System',
        en: 'Smart Parking System',
      },
      year: '2024',
      type: { id: 'Proyek Tim Berbasis IoT', en: 'IoT Team Project' },
      role: { id: 'Perancang & Penguji Sistem', en: 'System Designer & Tester' },
      description: {
        id: 'Perancangan dan pengujian sistem monitoring parkir berbasis IoT untuk mendeteksi kendaraan yang masuk ke slot parkir dan memperbarui status slot.',
        en: 'Design and testing of an IoT-based smart parking monitoring system to detect incoming vehicles and update parking slot status.',
      },
      technologies: ['IoT', 'Pengujian Sistem'],
      image: '/proyek/proyek-smart-parking.svg',
      simulationType: 'smart-parking',
    },
  ] as ProjectData[],

  skillLogos: {
    'Cisco Packet Tracer': [{ src: '/logos/cisco.svg', alt: 'Logo Cisco' }],
    'Flutter & Dart': [
      { src: '/logos/flutter.svg', alt: 'Logo Flutter' },
      { src: '/logos/dart.svg', alt: 'Logo Dart' },
    ],
    'Android Development': [{ src: '/logos/android.svg', alt: 'Logo Android' }],
    'Firebase & Cloud Firestore': [{ src: '/logos/firebase.svg', alt: 'Logo Firebase' }],
    'Microsoft Word': [{ src: '/logos/microsoft-word.svg', alt: 'Logo Microsoft Word' }],
    'Microsoft PowerPoint': [{ src: '/logos/microsoft-powerpoint.svg', alt: 'Logo Microsoft PowerPoint' }],
    'Microsoft Excel': [{ src: '/logos/microsoft-excel.svg', alt: 'Logo Microsoft Excel' }],
  } as Record<string, Array<{ src: string; alt: string }>>,

  techLogos: {
    Cisco: { src: '/logos/cisco.svg', alt: 'Logo Cisco' },
    'Cisco Packet Tracer': { src: '/logos/cisco.svg', alt: 'Logo Cisco' },
    'Firebase Authentication': { src: '/logos/firebase.svg', alt: 'Logo Firebase' },
    'Cloud Firestore': { src: '/logos/firebase.svg', alt: 'Logo Firebase' },
    Flutter: { src: '/logos/flutter.svg', alt: 'Logo Flutter' },
    Dart: { src: '/logos/dart.svg', alt: 'Logo Dart' },
    Android: { src: '/logos/android.svg', alt: 'Logo Android' },
  } as Record<string, { src: string; alt: string }>,

  skillsByCategory: [
    {
      id: 'network-system',
      name: { id: 'Jaringan & Sistem', en: 'Networking & Systems' },
      iconName: 'Network',
      skills: [
        'Jaringan Komputer',
        'Teknik Komputer',
        'Cisco Packet Tracer',
        'Pengujian & Troubleshooting Sistem',
      ],
    },
    {
      id: 'iot-embedded',
      name: { id: 'IoT & Embedded', en: 'IoT & Embedded' },
      iconName: 'Cpu',
      skills: [
        'Internet of Things (IoT)',
        'Cyber-Physical System (CPS)',
        'NFC & Smart Card',
      ],
    },
    {
      id: 'app-dev',
      name: { id: 'Pengembangan Aplikasi', en: 'Application Development' },
      iconName: 'Smartphone',
      skills: [
        'Flutter & Dart',
        'Android Development',
        'Firebase & Cloud Firestore',
      ],
    },
    {
      id: 'office-docs',
      name: { id: 'Aplikasi Perkantoran', en: 'Office Applications' },
      iconName: 'FileText',
      skills: [
        'Microsoft Word',
        'Microsoft PowerPoint',
        'Microsoft Excel',
      ],
    },
    {
      id: 'soft-skills',
      name: { id: 'Soft Skills', en: 'Soft Skills' },
      iconName: 'Users',
      skills: [
        'Kepemimpinan',
        'Komunikasi',
        'Kerja Sama Tim',
        'Koordinasi',
        'Problem Solving',
        'Manajemen Waktu',
      ],
    },
  ] as SkillCategory[],

  credentials: [
    {
      id: 'cert-magang-pln-2025',
      type: 'certification',
      title: {
        id: 'Sertifikat Praktek Kerja Lapangan / Magang',
        en: 'Industrial Internship Certificate (Grade: Baik)',
      },
      issuer: 'PT PLN (Persero) UP2D Aceh',
      date: { id: 'Agustus 2025', en: 'August 2025' },
      image: '/sertifikat/sertifikat-magang-pln-2025.jpg',
      description: {
        id: 'Sertifikat penyelesaian Praktek Kerja Lapangan / Magang di PT PLN (Persero) Unit Pelaksana Pengatur Distribusi Aceh (3 Februari – 31 Juli 2025) dengan nilai Baik.',
        en: 'Completion certificate for Industrial Internship at PT PLN (Persero) UP2D Aceh (Feb 3 – Jul 31, 2025) with Good grade.',
      },
    },
    {
      id: 'cert-bnsp-content-creator',
      type: 'certification',
      title: {
        id: 'Sertifikat Kompetensi Content Creator',
        en: 'Competency Certificate in Content Creation',
      },
      issuer: 'BNSP (Badan Nasional Sertifikasi Profesi) x Bank Indonesia',
      date: { id: 'Desember 2024', en: 'December 2024' },
      image: '/sertifikat/sertifikat-bnsp-content-creator.jpg',
      description: {
        id: 'Sertifikasi kompetensi resmi berstandar nasional BNSP bidang Pembuatan Video Content Creator (No. 74149 3521 0 0002018 2024).',
        en: 'National competency standard certification accredited by BNSP in Video Content Creation (No. 74149 3521 0 0002018 2024).',
      },
    },
    {
      id: 'cert-toefl-pnl-2026',
      type: 'certification',
      title: {
        id: 'Certificate of Achievement — English Proficiency Test (TOEFL)',
        en: 'Certificate of Achievement — English Proficiency Test (TOEFL)',
      },
      issuer: 'Language Centre Politeknik Negeri Lhokseumawe',
      date: { id: 'Juni 2026', en: 'June 2026' },
      image: '/sertifikat/sertifikat-toefl-pnl-2026.jpg',
      description: {
        id: 'Sertifikat tes kemampuan bahasa Inggris (TOEFL Test) Politeknik Negeri Lhokseumawe dengan Total Score 400.',
        en: 'English Proficiency Test (TOEFL Test) certificate issued by Politeknik Negeri Lhokseumawe Language Centre with Total Score 400.',
      },
    },
    {
      id: 'cert-softskill-pnl',
      type: 'certification',
      title: {
        id: 'Softskill Training & Character Building (Grade: Excellent)',
        en: 'Softskill Training & Character Building (Grade: Excellent)',
      },
      issuer: 'Politeknik Negeri Lhokseumawe',
      date: { id: 'Juli 2026', en: 'July 2026' },
      image: '/sertifikat/softskill-training-pnl.jpg',
      description: {
        id: 'Pelatihan pembentukan karakter, Job Interview, Administrasi & CV, serta Psikotest dengan predikat Grade: EXCELLENT (20–27 Juli 2026).',
        en: 'Softskill Training & Character Building covering Character Building, Job Interview, Administrative & CV, and Psychotest with Grade: EXCELLENT.',
      },
    },
    {
      id: 'cert-dicoding-aws-2024',
      type: 'certification',
      title: {
        id: 'Belajar Dasar Cloud dan Gen AI di AWS',
        en: 'Cloud & Gen AI Basics on AWS',
      },
      issuer: 'Dicoding Indonesia',
      date: { id: 'Juli 2024', en: 'July 2024' },
      image: '/sertifikat/sertifikat-dicoding-aws-2024.jpg',
      description: {
        id: 'Sertifikat kompetensi kelulusan kelas Belajar Dasar Cloud dan Gen AI di AWS (ID Sertifikat: 81P2KLK1QXOY, total 13 jam pembelajaran).',
        en: 'Competency certificate for completing Cloud and Gen AI Basics on AWS class at Dicoding Academy (ID: 81P2KLK1QXOY).',
      },
    },
    {
      id: 'cert-career-bi',
      type: 'certification',
      title: {
        id: 'Pelatihan Persiapan Karier',
        en: 'Career Preparation & Professional Development',
      },
      issuer: 'Bank Indonesia x Belajarlagi',
      date: { id: 'Desember 2024', en: 'December 2024' },
      image: '/sertifikat/pelatihan-persiapan-karier-bi.jpg',
      description: {
        id: 'Sertifikat partisipasi Pelatihan Persiapan Karier dan Sertifikasi BNSP Content Creator Kantor Perwakilan Bank Indonesia Lhokseumawe.',
        en: 'Certificate of participation in Career Preparation and BNSP Content Creator training hosted by Bank Indonesia Lhokseumawe.',
      },
    },
    {
      id: 'cert-rakor-dpm-pnl-2024',
      type: 'certification',
      title: {
        id: 'Ketua Pelaksana Rapat Koordinasi I DPM PNL',
        en: 'Chief Organizing Committee — Coordination Meeting I DPM PNL',
      },
      issuer: 'Dewan Perwakilan Mahasiswa (DPM) Politeknik Negeri Lhokseumawe',
      date: { id: 'Mei 2024', en: 'May 2024' },
      image: '/sertifikat/sertifikat-rakor-dpm-pnl-2024.jpg',
      description: {
        id: 'Sertifikat sebagai Ketua Pelaksana Rapat Koordinasi I DPM Politeknik Negeri Lhokseumawe Periode 2023–2024 (10–12 Mei 2024).',
        en: 'Certificate of service as Chief Organizing Committee for Coordination Meeting I of DPM Politeknik Negeri Lhokseumawe (May 10–12, 2024).',
      },
    },
    {
      id: 'cert-pdk-tik-pnl',
      type: 'certification',
      title: {
        id: 'Pelatihan Dasar Kepemimpinan Terpadu TIK',
        en: 'Integrated Leadership Foundation Training in ICT',
      },
      issuer: 'Himpunan Mahasiswa TIK Politeknik Negeri Lhokseumawe',
      date: { id: 'Desember 2023', en: 'December 2023' },
      image: '/sertifikat/pelatihan-kepemimpinan-tik.png',
      description: {
        id: 'Sertifikat peserta Pelatihan Dasar Kepemimpinan Terpadu Teknologi Informasi dan Komputer 2023 (02 Desember 2023).',
        en: 'Participant certificate in Integrated Leadership Foundation Training in ICT 2023 (December 2, 2023).',
      },
    },
    {
      id: 'ach-kempo-aceh-2019',
      type: 'achievement',
      title: {
        id: 'Juara 2 (Medali Perak) Kejuaraan Nasional Shorinji Kempo se-Aceh',
        en: 'Silver Medalist - Aceh Shorinji Kempo Championship',
      },
      issuer: 'Pemerintah Aceh',
      date: { id: 'November 2019', en: 'November 2019' },
      image: '/sertifikat/prestasi-kempo-aceh-2019.jpg',
      description: {
        id: 'Piagam penghargaan Kejuaraan Nasional Shorinji Kempo Antar Kab/Kota Pemerintah Aceh Tahun 2019 (26 Nov – 1 Des 2019).',
        en: 'Certificate of participation and silver medal accolade in the Aceh Shorinji Kempo Championship 2019.',
      },
    },
    {
      id: 'ach-pramuka-bireuen-2019',
      type: 'achievement',
      title: {
        id: 'Juara 1 PBB Putra Perkemahan Pramuka se-Kabupaten Bireuen',
        en: '1st Place - Boys Marching Drill (PBB) Scouting Jamboree',
      },
      issuer: 'Kwartir Cabang Gerakan Pramuka Bireuen',
      date: { id: 'November 2019', en: 'November 2019' },
      image: '/sertifikat/prestasi-pramuka-bireuen-2019.jpg',
      description: {
        id: 'Juara pertama kompetisi Peraturan Baris Berbaris (PBB) putra pada perkemahan kepramukaan tingkat Kabupaten Bireuen.',
        en: 'First place honors in precision marching drill (PBB) at the Bireuen Regency level scouting jamboree.',
      },
    },
    {
      id: 'ach-kempo-dojo-2019',
      type: 'achievement',
      title: {
        id: 'Juara 1 Kejuaraan Shorinji Kempo Antar Dojo se-Kabupaten Bireuen',
        en: '1st Place - Inter-Dojo Shorinji Kempo Championship',
      },
      issuer: 'Pengkab Perkemi Bireuen',
      date: { id: 'Maret 2019', en: 'March 2019' },
      image: '/sertifikat/prestasi-kempo-dojo-2019.jpg',
      description: {
        id: 'Piagam penghargaan Kejuaraan Shorinji Kempo Antar Dojo se-Kabupaten Bireuen di SMP Negeri 1 Bireuen (30–31 Maret 2019).',
        en: 'Certificate from the Inter-Dojo Shorinji Kempo Championship in Bireuen Regency (March 30–31, 2019).',
      },
    },
  ] as CredentialItem[],

  translations: {
    nav: {
      about: { id: 'Tentang', en: 'About' },
      journey: { id: 'Perjalanan', en: 'Journey' },
      projects: { id: 'Proyek', en: 'Projects' },
      skills: { id: 'Keahlian', en: 'Skills' },
      credentials: { id: 'Sertifikat', en: 'Credentials' },
      contact: { id: 'Kontak', en: 'Contact' },
      contactMe: { id: 'Hubungi Saya', en: 'Get in Touch' },
    },
    hero: {
      viewProjects: { id: 'Eksplorasi Proyek', en: 'Explore Projects' },
      downloadCv: { id: 'Unduh CV Lengkap', en: 'Download Full CV' },
      cvNote: { id: 'Format PDF Resmi', en: 'Official PDF Format' },
      quickTags: [
        { id: 'IPK 3,76 Cum Laude', en: 'GPA 3.76 Cum Laude' },
        { id: 'Alumni Magang PLN UP2D', en: 'PLN UP2D Alum' },
        { id: 'IoT & Jaringan Komputer', en: 'IoT & Computer Networks' },
      ],
    },
    sections: {
      aboutNumber: '01',
      aboutTitle: { id: 'TENTANG SAYA', en: 'ABOUT ME' },
      aboutSubtitle: {
        id: 'Lulusan Sarjana Terapan dengan spesialisasi jaringan, IoT, dan kesiapan operasional teknis.',
        en: 'Applied engineering graduate specializing in network infrastructure, IoT, and technical operations.',
      },
      journeyNumber: '02',
      journeyTitle: { id: 'PERJALANAN & PENGALAMAN', en: 'JOURNEY & EXPERIENCE' },
      journeySubtitle: {
        id: 'Rekam jejak pengalaman industri, pendidikan vokasi formal, dan kepemimpinan organisasi.',
        en: 'Chronicle of industrial field experience, vocational engineering education, and civic leadership.',
      },
      projectsNumber: '03',
      projectsTitle: { id: 'PORTOFOLIO PROYEK', en: 'FEATURED PROJECTS' },
      projectsSubtitle: {
        id: 'Implementasi nyata sistem rekayasa dengan simulasi interaktif yang dapat dicoba langsung.',
        en: 'Real-world engineering implementations with interactive testable live simulations.',
      },
      skillsNumber: '04',
      skillsTitle: { id: 'KOMPETENSI & KEAHLIAN', en: 'TECHNICAL COMPETENCIES' },
      skillsSubtitle: {
        id: 'Penguasaan instrumen teknikal, arsitektur sistem, dan etos kerja profesional tanpa persentase artifisial.',
        en: 'Mastery of technical tools, system architectures, and operational work ethics without vanity percentages.',
      },
      credentialsNumber: '05',
      credentialsTitle: { id: 'SERTIFIKASI & PRESTASI', en: 'CREDENTIALS & ACHIEVEMENTS' },
      credentialsSubtitle: {
        id: 'Validasi kompetensi resmi BNSP, pelatihan profesional, serta rekam jejak prestasi disiplin.',
        en: 'Official BNSP competency credentials, professional workshops, and disciplined athletic achievements.',
      },
      contactNumber: '06',
      contactTitle: { id: 'HUBUNGI SAYA', en: 'GET IN TOUCH' },
      contactSubtitle: {
        id: 'Siap berdiskusi untuk peluang kerja, proyek implementasi sistem, atau kolaborasi teknis.',
        en: 'Ready to discuss full-time career opportunities, systems engineering projects, or technical collaboration.',
      },
    },
    contactForm: {
      nameLabel: { id: 'Nama Anda / Rekruter', en: 'Your Name / Recruiter' },
      namePlaceholder: { id: 'Contoh: Budi Santoso (HR Manager)', en: 'e.g. John Doe (Hiring Manager)' },
      companyLabel: { id: 'Instansi / Perusahaan', en: 'Company / Organization' },
      companyPlaceholder: { id: 'Contoh: PT Teknologi Maju Bersama', en: 'e.g. Enterprise Solutions Corp' },
      subjectLabel: { id: 'Tujuan Diskusi', en: 'Discussion Subject' },
      subjectPlaceholder: { id: 'Pilih Kategori...', en: 'Select Category...' },
      subjectOptions: [
        { id: 'Tawaran Kerja Jaringan / IT Support', en: 'Network / IT Support Job Offer' },
        { id: 'Tawaran Kerja IoT / Sistem Tertanam', en: 'IoT / Embedded Systems Opportunity' },
        { id: 'Tawaran Kerja Pengembang Aplikasi / Mobile', en: 'Application / Mobile Dev Opportunity' },
        { id: 'Proyek Implementasi Sistem / Konsultasi', en: 'Systems Implementation / Consulting' },
        { id: 'Lainnya', en: 'Other Inquiries' },
      ],
      messageLabel: { id: 'Isi Pesan', en: 'Message Details' },
      messagePlaceholder: {
        id: 'Tuliskan deskripsi singkat peluang kerja atau kebutuhan operasional Anda...',
        en: 'Write a brief description of the job opening or technical operational needs...',
      },
      buttonText: { id: 'Kirim Pesan via WhatsApp', en: 'Send Message via WhatsApp' },
      directCall: { id: 'Kontak Langsung:', en: 'Direct Contact:' },
      emailSubject: 'Peluang Kerja / Diskusi Kolaborasi - Hafizh Ramadhana',
    },
  },
};
