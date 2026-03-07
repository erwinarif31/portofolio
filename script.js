// Initialize Lucide icons
lucide.createIcons();

// ===== LANGUAGE TOGGLE =====
const translations = {
    en: {
        nav_about: "About",
        nav_experience: "Experience",
        nav_projects: "Projects",
        nav_skills: "Skills",
        nav_back: "Back to Portfolio",
        greeting: "Hi, I'm",
        tagline: "Results-driven developer specializing in building and optimizing scalable, high-performance applications from front-end to back-end.",
        btn_email: "Email Me",
        btn_details: "View Details <i data-lucide='arrow-right' class='icon-sm'></i>",
        about_title: "About Me",
        about_p1: 'I am a <strong>Results-driven Full Stack Developer</strong> specializing in building and optimizing scalable, high-performance applications. My technical proficiency covers PHP, Python, TypeScript, and Go.',
        about_p2: "Throughout my career, I've had proven success in API development, database performance tuning, and re-architecting complex systems to improve data integrity and the overall user experience.",
        exp_title: "Work Experience",
        exp1_date: "Aug 2025 - Present",
        exp1_li1: "Engineered the interoperability module for the SatuSehat platform, mapping legacy medical records to HL7 FHIR standards to achieve 100% regulatory compliance with Ministry of Health data requirements.",
        exp1_li2: "Spearheaded the re-architecture of a legacy pharmacy management system, enforcing strict data validation patterns which cut data-related support tickets by 50%.",
        exp1_li3: "Converted 50+ high-fidelity UI/UX mockups into responsive, cross-browser compatible interfaces.",
        exp1_li4: "Overhauled database performance by optimizing SQL queries and implementing aggressive indexing, slashing data retrieval latency by half.",
        exp1_li5: "Partnered with QA engineers to streamline the defect lifecycle, reducing the average time-to-fix by 30% during critical release windows.",
        exp2_date: "Jun 2024 - Jun 2025",
        exp2_li1: "Designed and launched a scalable student registration and payment portal for B.J. Habibie Institute of Technology using the TALL Stack (Tailwind, Alpine.js, Laravel, Livewire), successfully processing over 1,000 applications.",
        exp2_li2: "Developed a robust service API using Express.js and Prisma ORM for a multi-tenant academic system, serving two universities with a combined student body of over 1,000.",
        exp3_date: "Feb 2024 - Jun 2024",
        exp3_role: "Back-End Developer - Internship",
        exp3_li1: "Implemented an asynchronous task queue using Celery and RabbitMQ to optimize a user account duplication feature, reducing average processing time by 80%.",
        exp3_li2: "Enabled seamless data integration with the 'Satu Sehat' national health platform and secured patient data access with OAuth 2.0.",
        exp3_li3: "Utilized SDUI framework to deliver reusable UI components.",
        exp3_li4: "Collaborated with QA to troubleshoot and resolve back-end defects during UAT.",
        proj_title: "Projects",
        proj1_name: "Capekka, SQL Practice Platform",
        proj1_desc: "Architected and developed a HackerRank-style application in Go to facilitate university-wide database course exercises and final semester contests. Leveraged Go's native concurrency primitives (goroutines and channels) to manage over 500 simultaneous code submissions with 99.9% uptime. Containerized with Docker.",
        proj1_full_desc: "Architected and developed a HackerRank-style application in Go to facilitate university-wide database course exercises and final semester contests. To handle significant load, the application leveraged Go's native concurrency primitives (goroutines and channels) to efficiently manage and execute over 500 simultaneous code submissions during peak contest periods, maintaining 99.9% uptime. The application and its database were also containerized using Docker, which simplified deployment for university lab environments and reduced setup time for teaching assistants by 90%.",
        proj2_desc: "Developed a high-performance REST API for content management using Node.js and Express, enhanced with TypeScript for strict type checking. Integrated Prisma ORM to streamline database operations and ensure synchronization between schema and logic.",
        proj2_full_desc: "Developed a high-performance REST API for content management using Node.js and Express, enhanced with TypeScript for strict type checking. Integrated Prisma ORM to streamline database operations, utilizing its auto-generated types to ensure synchronization between the database schema and application logic. This modernization reduced technical debt and accelerated the implementation of complex content relationships and filtering features.",
        proj3_name: "NPE Project Management App",
        proj3_desc: "Built a full-stack project management application for an internal team at NPE Digital, featuring task assignment, progress tracking, and deadline notifications. Developed the complete back-end infrastructure and RESTful APIs using Laravel.",
        proj3_full_desc: "Built a full-stack project management application for an internal team at NPE Digital, featuring task assignment, progress tracking, and deadline notifications. The project involved developing the complete back-end infrastructure and RESTful APIs using Laravel, designed to enable seamless integration with a planned future mobile client.",
        proj4_name: "Blog System Application",
        proj4_desc: "Built a full-featured blog system from the ground up to master the Laravel framework and core MVC design patterns. Includes user authentication, post creation with rich text editing, category/tag management, and an interactive comment system with likes.",
        proj4_full_desc: "To master the Laravel framework and core MVC design patterns, I built a full-featured blog system from the ground up. The application included key functionalities such as user authentication, post creation with rich text editing, comprehensive category and tag management, and an interactive comment system with likes.",
        skills_title: "Skills & Technologies",
        skills_lang: "Languages",
        skills_fw: "Frameworks & Libraries",
        skills_db: "Databases & ORM",
        skills_tools: "Tools & Architecture",
        edu_title: "Education",
        edu_degree: "Bachelor of Information Systems",
        edu_date: "Aug 2021 - Feb 2026 (Expected)",
        edu_coursework: "<strong>Relevant Coursework:</strong> Web Programming, Database Management System, Data Structure and Algorithm, Advanced Database System",
        copyright: `&copy; ${new Date().getFullYear()} Muhammad Erwin Arif. All rights reserved.`,
        photo_placeholder: "Project Screenshot / Demo Image"
    },
    id: {
        nav_about: "Tentang",
        nav_experience: "Pengalaman",
        nav_projects: "Proyek",
        nav_skills: "Keahlian",
        nav_back: "Kembali ke Portofolio",
        greeting: "Halo, Saya",
        tagline: "Developer yang berpengalaman dalam membangun dan mengoptimalkan aplikasi skalabel dan berperforma tinggi, dari front-end hingga back-end.",
        btn_email: "Email Saya",
        btn_details: "Lihat Detail <i data-lucide='arrow-right' class='icon-sm'></i>",
        about_title: "Tentang Saya",
        about_p1: 'Saya adalah seorang <strong>Full Stack Developer</strong> yang berspesialisasi dalam membangun dan mengoptimalkan aplikasi yang skalabel dan berperforma tinggi. Keahlian teknis saya mencakup PHP, Python, TypeScript, dan Go.',
        about_p2: "Sepanjang karier saya, saya telah membuktikan keberhasilan dalam pengembangan API, optimalisasi performa database, dan merancang ulang sistem yang kompleks untuk meningkatkan integritas data dan pengalaman pengguna secara keseluruhan.",
        exp_title: "Pengalaman Kerja",
        exp1_date: "Agu 2025 - Sekarang",
        exp1_li1: "Merancang modul interoperabilitas untuk platform SatuSehat, memetakan rekam medis lama ke standar HL7 FHIR untuk mencapai kepatuhan regulasi 100% terhadap persyaratan data Kementerian Kesehatan.",
        exp1_li2: "Memimpin perancangan ulang arsitektur sistem manajemen farmasi lama, menerapkan pola validasi data yang ketat sehingga mengurangi tiket dukungan terkait data sebesar 50%.",
        exp1_li3: "Mengkonversi 50+ mockup UI/UX menjadi antarmuka yang responsif dan kompatibel lintas browser.",
        exp1_li4: "Mengoptimalkan performa database dengan memperbaiki kueri SQL dan menerapkan indexing agresif, memangkas latensi pengambilan data hingga setengahnya.",
        exp1_li5: "Bermitra dengan tim QA untuk menyederhanakan siklus defect, mengurangi rata-rata waktu perbaikan sebesar 30% selama periode rilis kritis.",
        exp2_date: "Jun 2024 - Jun 2025",
        exp2_li1: "Merancang dan meluncurkan portal pendaftaran mahasiswa dan pembayaran yang skalabel untuk Institut Teknologi B.J. Habibie menggunakan TALL Stack (Tailwind, Alpine.js, Laravel, Livewire), berhasil memproses lebih dari 1.000 pendaftaran.",
        exp2_li2: "Mengembangkan service API yang robust menggunakan Express.js dan Prisma ORM untuk sistem akademik multi-tenant, melayani dua universitas dengan total lebih dari 1.000 mahasiswa.",
        exp3_date: "Feb 2024 - Jun 2024",
        exp3_role: "Back-End Developer - Magang",
        exp3_li1: "Mengimplementasikan antrian tugas asinkron menggunakan Celery dan RabbitMQ untuk mengoptimalkan fitur duplikasi akun pengguna, mengurangi waktu pemrosesan rata-rata sebesar 80%.",
        exp3_li2: "Mengintegrasikan data secara mulus dengan platform kesehatan nasional 'Satu Sehat' dan mengamankan akses data pasien dengan OAuth 2.0.",
        exp3_li3: "Menggunakan framework SDUI untuk menghasilkan komponen UI yang dapat digunakan kembali.",
        exp3_li4: "Berkolaborasi dengan tim QA untuk memecahkan masalah dan menyelesaikan defect back-end selama UAT.",
        proj_title: "Proyek",
        proj1_name: "Capekka, Platform Latihan SQL",
        proj1_desc: "Merancang dan mengembangkan aplikasi bergaya HackerRank menggunakan Go untuk memfasilitasi latihan mata kuliah database dan kontes akhir semester di seluruh universitas. Memanfaatkan primitif konkurensi native Go (goroutine dan channel) untuk mengelola lebih dari 500 pengiriman kode secara bersamaan dengan uptime 99.9%. Dikontainerisasi dengan Docker.",
        proj1_full_desc: "Merancang dan mengembangkan aplikasi bergaya HackerRank menggunakan Go untuk memfasilitasi latihan mata kuliah database dan kontes akhir semester di seluruh universitas. Untuk menangani beban tinggi, aplikasi memanfaatkan primitif konkurensi native Go (goroutine dan channel) untuk mengelola efisien lebih dari 500 pengiriman kode bersamaan selama periode puncak kontes, mempertahankan uptime 99.9%. Aplikasi dan databasenya juga dikontainerisasi dengan Docker, mempermudah deployment dan mengurangi waktu penyiapan oleh asisten pengajar sebesar 90%.",
        proj2_desc: "Mengembangkan REST API berperforma tinggi untuk manajemen konten menggunakan Node.js dan Express, diperkuat dengan TypeScript untuk pengecekan tipe yang ketat. Mengintegrasikan Prisma ORM untuk menyederhanakan operasi database dan memastikan sinkronisasi antara skema dan logika aplikasi.",
        proj2_full_desc: "Mengembangkan REST API berperforma tinggi untuk manajemen konten menggunakan Node.js dan Express, diperkuat dengan TypeScript untuk pengecekan tipe yang ketat. Mengintegrasikan Prisma ORM untuk menyederhanakan operasi database, memanfaatkannya untuk memastikan sinkronisasi antara skema database dan logika. Modernisasi ini mengurangi utang teknis dan mempercepat implementasi dari fitur keamanan yang rumit.",
        proj3_name: "Aplikasi Manajemen Proyek NPE",
        proj3_desc: "Membangun aplikasi manajemen proyek full-stack untuk tim internal di NPE Digital, dilengkapi dengan penugasan tugas, pelacakan progres, dan notifikasi tenggat waktu. Mengembangkan infrastruktur back-end lengkap dan RESTful API menggunakan Laravel.",
        proj3_full_desc: "Membangun aplikasi manajemen proyek full-stack untuk tim internal di NPE Digital, dilengkapi dengan penugasan tugas, pelacakan progres, dan notifikasi tenggat waktu. Proyek ini meliputi pengembangan infrastruktur back-end yang lengkap serta REST API menggunakan Laravel, didesain untuk integrasi langsung terhadap klien mobile ke depan.",
        proj4_name: "Aplikasi Sistem Blog",
        proj4_desc: "Membangun sistem blog lengkap dari awal untuk menguasai framework Laravel dan pola desain MVC. Mencakup autentikasi pengguna, pembuatan artikel dengan rich text editing, manajemen kategori/tag, dan sistem komentar interaktif dengan fitur like.",
        proj4_full_desc: "Untuk menguasai Laravel framework serta core desain MVC, saya membuat aplikasi sistem blogging. Aplikasi ini berisi beberapa fungsional terpusat untuk user authentication, komentar, sistem like, category/tag, dan editor format kaya (rich text).",
        skills_title: "Keahlian & Teknologi",
        skills_lang: "Bahasa Pemrograman",
        skills_fw: "Framework & Library",
        skills_db: "Database & ORM",
        skills_tools: "Tools & Arsitektur",
        edu_title: "Pendidikan",
        edu_degree: "Sarjana Sistem Informasi",
        edu_date: "Agu 2021 - Feb 2026 (Perkiraan)",
        edu_coursework: "<strong>Mata Kuliah Relevan:</strong> Pemrograman Web, Sistem Manajemen Basis Data, Struktur Data dan Algoritma, Sistem Basis Data Lanjutan",
        copyright: `&copy; ${new Date().getFullYear()} Muhammad Erwin Arif. Hak cipta dilindungi.`,
        photo_placeholder: "Screenshot Proyek / Gambar Demo"
    }
};

let currentLang = localStorage.getItem('lang') || 'id';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;

    // Update all translatable elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    // Update toggle button if it exists
    const toggle = document.getElementById('lang-toggle');
    if (toggle) {
        if (lang === 'en') {
            toggle.querySelector('.lang-flag').textContent = '🇬🇧';
            toggle.querySelector('.lang-label').textContent = 'EN';
        } else {
            toggle.querySelector('.lang-flag').textContent = '🇮🇩';
            toggle.querySelector('.lang-label').textContent = 'ID';
        }
    }
}

// Toggle handler
const toggleBtn = document.getElementById('lang-toggle');
if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
        setLanguage(currentLang === 'en' ? 'id' : 'en');
    });
}

// Apply saved language on load
setLanguage(currentLang);

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.getAttribute('href') !== "#") {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (nav) {
        if (window.scrollY > 50) {
            nav.style.backgroundColor = 'rgba(10, 10, 10, 0.85)';
            nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
        } else {
            nav.style.backgroundColor = 'rgba(10, 10, 10, 0.5)';
            nav.style.boxShadow = 'none';
        }
    }
});

// ===== LIGHTBOX LOGIC =====
document.addEventListener('DOMContentLoaded', () => {
    const galleryImages = document.querySelectorAll('.gallery-image-wrapper img');
    if (galleryImages.length > 0) {
        // Create lightbox elements
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';

        const lightboxImg = document.createElement('img');
        lightboxImg.className = 'lightbox-img';

        const closeBtn = document.createElement('button');
        closeBtn.className = 'lightbox-close';
        closeBtn.innerHTML = '&times;';

        lightbox.appendChild(lightboxImg);
        lightbox.appendChild(closeBtn);
        document.body.appendChild(lightbox);

        // Add click events to all gallery images
        galleryImages.forEach(img => {
            img.style.cursor = 'zoom-in';
            img.addEventListener('click', () => {
                lightboxImg.src = img.src;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        // Close lightbox on click
        lightbox.addEventListener('click', (e) => {
            if (e.target !== lightboxImg) {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
});
