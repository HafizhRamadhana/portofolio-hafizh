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
    'CISCO NETWORKING',
    'CYBER-PHYSICAL SYSTEM',
    'NFC SMART CARD',
    'SCADA IP MONITORING',
    'FLUTTER & DART',
    'FIREBASE & CLOUD FIRESTORE',
    'HARDWARE MAINTENANCE & K3',
    'TROUBLESHOOTING & TESTING',
    'IOT SENSORS TELEMETRY',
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
          'Menguasai arsitektur jaringan komputer, routing/switching Cisco, protokol IoT, dan sistem tertanam.',
        ],
        en: [
          'Graduated September 2026 with Cum Laude honors distinction.',
          'Undergraduate thesis focus: Cyber-Physical System Smart Card Attendance using NFC & Cloud Firestore.',
          'Mastered computer network architectures, Cisco routing/switching, IoT protocols, and embedded engineering.',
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
      type: { id: 'Skripsi / Proyek Utama', en: 'Undergraduate Thesis / Flagship Project' },
      isFeatured: true,
      role: { id: 'Peneliti Utama & Pengembang Sistem', en: 'Lead Researcher & System Developer' },
      description: {
        id: 'Sistem presensi cerdas mengintegrasikan kartu fisik NFC (PN532/RC522), validasi radius geofencing GPS di aplikasi mobile, otentikasi Firebase Authentication, dan sinkronisasi realtime Cloud Firestore. Diuji menyeluruh dalam ketahanan pembacaan kartu, toleransi sinyal GPS, dan integritas data kehadiran.',
        en: 'Smart attendance architecture integrating physical NFC smart cards, mobile GPS geofencing radius validation, Firebase Authentication, and real-time Cloud Firestore synchronization. Fully tested for RFID/NFC read reliability, geofence accuracy, and tamper-resistant transaction logging.',
      },
      technologies: ['NFC', 'Cyber-Physical System', 'Flutter', 'Firebase Auth', 'Cloud Firestore', 'GPS Geofencing'],
      image: '/proyek/proyek-presensi-nfc.jpg',
      simulationType: 'nfc-attendance',
    },
    {
      id: 'scada-server-monitoring',
      title: {
        id: 'Simulasi Monitoring Suhu Ruang Server SCADA Berbasis IP dengan Cisco',
        en: 'IP-Based SCADA Server Room Temperature Monitoring Simulation with Cisco',
      },
      year: '2025',
      type: { id: 'Proyek Magang PLN UP2D Aceh', en: 'PLN UP2D Internship Project' },
      role: { id: 'Perancang Arsitektur & Simulasi Jaringan', en: 'Network Architecture & Simulation Designer' },
      description: {
        id: 'Simulasi arsitektur jaringan IP untuk pemantauan telemetri suhu dan kelembaban ruang server SCADA menggunakan Cisco Packet Tracer dan modul IoT. Menerapkan threshold otomatis untuk pemicu sistem pendingin darurat dan notifikasi alert ke workstation monitoring.',
        en: 'Simulation of an IP network infrastructure for telemetry monitoring of server room temperature and climate utilizing Cisco Packet Tracer and IoT components. Configured automated thermal thresholds triggering emergency airflow and network monitoring alerts.',
      },
      technologies: ['Cisco Packet Tracer', 'IP Networking', 'SCADA Architecture', 'IoT Gateway', 'Network Telemetry'],
      image: '/proyek/proyek-scada-monitoring.jpg',
      simulationType: 'scada-temperature',
    },
    {
      id: 'smart-trash-bin',
      title: {
        id: 'Smart Trash Bin IoT',
        en: 'IoT Smart Trash Bin',
      },
      year: '2023',
      type: { id: 'Proyek Rekayasa Tim', en: 'Team Engineering Project' },
      role: { id: 'Perancang Sistem & Pengujian Perangkat', en: 'Hardware Designer & Tester' },
      description: {
        id: 'Perancangan dan pengujian tempat sampah pintar dengan sensor ultrasonik untuk deteksi ketinggian muatan sampah dan aktuator pembuka otomatis. Dilengkapi indikator LED multi-level dan telemetri kapasitas.',
        en: 'Design and prototyping of an intelligent waste receptacle featuring ultrasonic fullness sensing and automated contactless opening. Equipped with multi-stage status indicators and telemetry reporting.',
      },
      technologies: ['IoT', 'Microcontroller', 'Ultrasonic Sensor', 'Servo Actuator', 'System Testing'],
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
      type: { id: 'Proyek Rekayasa Tim', en: 'Team Engineering Project' },
      role: { id: 'Integrasi Sensor & Kalibrasi', en: 'Sensor Integration & Calibration' },
      description: {
        id: 'Sistem pemantauan kualitas udara lingkungan menggunakan sensor partikulat gas (MQ series/MQ-135) yang membaca konsentrasi partikel polutan udara secara real-time ke panel gauge indikator status sehat/waspada.',
        en: 'Environmental air quality assessment system leveraging gas sensor arrays to evaluate atmospheric particulate concentration in real time, visualized on an active status gauge (healthy/warning/critical).',
      },
      technologies: ['IoT', 'Gas Sensors (MQ)', 'Data Acquisition', 'Calibration', 'Embedded Systems'],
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
      type: { id: 'Proyek Rekayasa Tim', en: 'Team Engineering Project' },
      role: { id: 'Pengujian Sensor & Logika Slot', en: 'Slot Logic & Sensor Testing' },
      description: {
        id: 'Perancangan prototipe sistem parkir cerdas berbasis deteksi sensor inframerah/ultrasonik pada tiap slot. Mengolah status ketersediaan ruang secara real-time dan menampilkan slot kosong pada display matriks panduan pengemudi.',
        en: 'Prototype design for an automated smart parking grid utilizing infrared/proximity sensors per slot. Computes vacant space in real time to guide incoming drivers efficiently.',
      },
      technologies: ['IoT', 'Infrared Sensors', 'Logic Controllers', 'Slot Allocation Algorithm', 'Embedded C'],
      image: '/proyek/proyek-smart-parking.jpg',
      simulationType: 'smart-parking',
    },
  ] as ProjectData[],

  skillsByCategory: [
    {
      id: 'network-system',
      name: { id: 'Jaringan & Sistem Komputer', en: 'Networking & Computer Systems' },
      iconName: 'Network',
      skills: [
        'Jaringan Komputer (Computer Networks)',
        'Cisco Packet Tracer & Topology Design',
        'IP Addressing & Subnetting',
        'Routing & Switching Fundamentals',
        'Sistem Monitoring SCADA berbasis IP',
        'Pengujian Sistem & Troubleshooting Jaringan',
      ],
    },
    {
      id: 'iot-embedded',
      name: { id: 'IoT & Cyber-Physical Systems', en: 'IoT & Cyber-Physical Systems' },
      iconName: 'Cpu',
      skills: [
        'Internet of Things (IoT)',
        'Cyber-Physical System (CPS)',
        'NFC & Smart Card Architecture',
        'Mikrokontroler & Interface Sensor',
        'Hardware Maintenance & Pengujian Perangkat',
        'Penerapan K3 Prosedural Kerja Lapangan',
      ],
    },
    {
      id: 'app-dev',
      name: { id: 'Pengembangan Aplikasi & Database', en: 'Application Dev & Cloud Databases' },
      iconName: 'Smartphone',
      skills: [
        'Flutter & Dart Development',
        'Android Application Engineering',
        'Firebase Authentication',
        'Cloud Firestore Database Realtime',
        'RESTful API & Integration',
        'Geofencing GPS Services',
      ],
    },
    {
      id: 'office-docs',
      name: { id: 'Dokumentasi & Perkantoran', en: 'Documentation & Technical Writing' },
      iconName: 'FileText',
      skills: [
        'Microsoft Word (Penyusunan SOP & Laporan Teknis)',
        'Microsoft PowerPoint (Presentasi Teknis & Manajerial)',
        'Dokumentasi Pemeliharaan Terstruktur',
        'Kompilasi Data Lapangan',
      ],
    },
    {
      id: 'soft-skills',
      name: { id: 'Kepemimpinan & Kolaborasi Kerja', en: 'Leadership & Collaboration' },
      iconName: 'Users',
      skills: [
        'Kepemimpinan Organisasi & Tim Proyek',
        'Komunikasi Teknis & Antar-Lembaga',
        'Kerja Sama Tim Lapangan',
        'Koordinasi Lintas Divisi',
        'Problem Solving & Analisis Akar Masalah',
        'Manajemen Waktu & Eksekusi Acara',
      ],
    },
  ] as SkillCategory[],

  credentials: [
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
        id: 'Sertifikasi kompetensi resmi berstandar nasional BNSP yang diselenggarakan melalui program pengembangan Bank Indonesia.',
        en: 'National competency standard certification accredited by BNSP through Bank Indonesia talent development initiative.',
      },
    },
    {
      id: 'cert-career-bi',
      type: 'certification',
      title: {
        id: 'Pelatihan Persiapan Karier',
        en: 'Career Preparation & Professional Development',
      },
      issuer: 'Bank Indonesia',
      date: { id: 'Desember 2024', en: 'December 2024' },
      image: '/sertifikat/pelatihan-persiapan-karier-bi.jpg',
      description: {
        id: 'Pelatihan intensif persiapan dunia profesional, etika kerja, dan pengembangan kapasitas diri oleh Bank Indonesia.',
        en: 'Intensive corporate readiness, professional ethics, and capacity building workshop organized by Bank Indonesia.',
      },
    },
    {
      id: 'cert-softskill-pnl',
      type: 'certification',
      title: {
        id: 'Softskill Training & Character Building',
        en: 'Softskill Training & Character Building',
      },
      issuer: 'Politeknik Negeri Lhokseumawe',
      date: { id: 'Juli 2026', en: 'July 2026' },
      image: '/sertifikat/softskill-training-pnl.jpg',
      description: {
        id: 'Pelatihan pembentukan karakter, etika keprofesian, dan kesiapan operasional industri bagi calon sarjana terapan.',
        en: 'Professional character building, ethical integrity, and industrial readiness program for graduating engineering technologists.',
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
      image: '/sertifikat/pelatihan-kepemimpinan-tik.jpg',
      description: {
        id: 'Pelatihan pembinaan kepemimpinan dasar, manajemen organisasi, dan koordinasi tim teknis bidang TIK.',
        en: 'Foundational leadership training, organizational governance, and technical teamwork alignment in ICT.',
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
        id: 'Penghargaan medali perak pada kejuaraan bela diri Shorinji Kempo tingkat provinsi Aceh yang diselenggarakan Pemerintah Aceh.',
        en: 'Silver medal accolade in the Aceh provincial Shorinji Kempo championship organized by the Government of Aceh.',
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
        id: 'Juara pertama kejuaraan Shorinji Kempo antar dojo se-Kabupaten Bireuen.',
        en: 'First place gold award in the inter-dojo Shorinji Kempo championship in Bireuen Regency.',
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
