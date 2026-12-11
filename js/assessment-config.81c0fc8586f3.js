/* ========================================================
   assessment-config.js
   Konfigurasi assessment per grade dan quarter.
   Dipakai bersama oleh dashboard guru dan detail siswa.
   ======================================================== */

const DC_Q1_ASSESSMENTS = [
  {
    id: "personalWebpage",
    number: "01",
    title: "Personal Webpage",
    subtitle: "Privasi & informasi pribadi",
    type: "Formatif",
    weight: 12,
    color: "#73d31d",
    criteria: [
      { id: "safe", label: "Tidak menampilkan informasi privat", max: 15 },
      { id: "core", label: "Memiliki judul, bio, dan tiga bagian lengkap", max: 15 },
      { id: "sections", label: "Setiap bagian memiliki heading, gambar, dan deskripsi", max: 10 },
      { id: "sentences", label: "Bio dan setiap deskripsi menggunakan 2-4 kalimat lengkap", max: 15 },
      { id: "original", label: "Judul, isi, gambar, dan tema dibuat dalam versi siswa sendiri", max: 15 },
      { id: "html", label: "Menggunakan heading, paragraph, image, dan id dengan tepat", max: 10 },
      { id: "css", label: "CSS warna, teks, dan ukuran huruf sudah dipersonalisasi", max: 10 },
      { id: "finish", label: "Semua bagian selesai, tanpa placeholder, dan website rapi", max: 10 },
    ],
  },
  {
    id: "onlineSafety",
    number: "02",
    title: "Online Safety Guide",
    subtitle: "Komunikasi aman & red flags",
    type: "Formatif",
    weight: 12,
    color: "#11bfb6",
    criteria: [
      { id: "benefits", label: "Menjelaskan minimal tiga manfaat komunikasi online", max: 10 },
      { id: "risks", label: "Menjelaskan minimal tiga risiko komunikasi online", max: 10 },
      { id: "responses", label: "Menjelaskan minimal tiga cara merespons red flags", max: 10 },
      { id: "sentences", label: "Setiap penjelasan menggunakan kalimat lengkap dan jelas", max: 15 },
      { id: "original", label: "Contoh dan penjelasan dibuat dalam versi siswa sendiri", max: 15 },
      { id: "html", label: "Menggunakan title, section, ul, li, span, atau class", max: 15 },
      { id: "css", label: "CSS telah dipersonalisasi dan bukan tampilan awal", max: 10 },
      { id: "accuracy", label: "Saran keamanan benar, realistis, dan dapat diterapkan", max: 5 },
      { id: "finish", label: "Semua bagian selesai, berfungsi, dan tidak memiliki placeholder", max: 10 },
    ],
  },
  {
    id: "digitalFootprint",
    number: "03",
    title: "Digital Footprint Trivia",
    subtitle: "Jejak digital & logika JavaScript",
    type: "Formatif",
    weight: 16,
    color: "#f0b81b",
    criteria: [
      { id: "questions", label: "Memiliki tiga pertanyaan tentang digital footprint", max: 10 },
      { id: "accuracy", label: "Pertanyaan dan jawaban benar sesuai materi", max: 10 },
      { id: "sentences", label: "Pertanyaan ditulis dalam kalimat lengkap dan jelas", max: 10 },
      { id: "original", label: "Judul, tagline, pertanyaan, dan tampilan merupakan versi siswa", max: 15 },
      { id: "interface", label: "Memiliki judul, tagline, dan tombol Play", max: 10 },
      { id: "events", label: "Menggunakan onclick, function, prompt(), dan alert()", max: 10 },
      { id: "logic", label: "Menggunakan variable, if/else, dan operator perbandingan", max: 10 },
      { id: "score", label: "Sistem penambahan skor dan skor akhir bekerja dengan benar", max: 10 },
      { id: "feedback", label: "Tiga pertanyaan berjalan dan memberi umpan balik yang tepat", max: 5 },
      { id: "finish", label: "Tidak ada placeholder, error, atau bagian kosong", max: 10 },
    ],
  },
  {
    id: "evaluatingNews",
    number: "04",
    title: "Evaluating News Quiz Maker",
    subtitle: "REAL Test & kuis interaktif",
    type: "Sumatif",
    weight: 40,
    color: "#8b6cf0",
    criteria: [
      { id: "concept", label: "Isi menunjukkan pemahaman fake information dan REAL Test", max: 20 },
      { id: "questions", label: "Memiliki tiga pertanyaan dan masing-masing empat pilihan", max: 10 },
      { id: "accuracy", label: "Jawaban benar ditentukan secara akurat", max: 10 },
      { id: "sentences", label: "Pertanyaan dan pilihan ditulis dalam kalimat lengkap", max: 10 },
      { id: "original", label: "Judul, pertanyaan, contoh, dan tampilan merupakan versi siswa", max: 10 },
      { id: "data", label: "Menggunakan const, string, object, dan array dengan benar", max: 10 },
      { id: "index", label: "Menggunakan index untuk menentukan jawaban benar", max: 5 },
      { id: "function", label: "Ketiga pertanyaan dapat ditampilkan dan dijawab", max: 10 },
      { id: "score", label: "Umpan balik dan perhitungan skor berfungsi", max: 5 },
      { id: "design", label: "Tampilan rapi, mudah digunakan, dan dipersonalisasi", max: 5 },
      { id: "finish", label: "Tidak ada placeholder, error, atau bagian kosong", max: 5 },
    ],
  },
];

const DC_Q1_FINAL_QUIZ = {
  id: "finalQuiz",
  number: "05",
  title: "Digital Citizenship Assessment",
  subtitle: "25 soal pilihan ganda",
  type: "Sumatif",
  weight: 20,
  color: "#ef6a54",
};

// Grade 8 uses the same Q1 assessment model as Grade 9, while the task briefs
// follow the Grade 8 activity list and the supplied Digital Footprint and
// Evaluating News workbooks.
const G8_Q1_BRIEFS = {
  personalWebpage:
    "Buat personal webpage yang hanya membagikan informasi pribadi yang aman. Sertakan judul, bio singkat, tiga bagian lengkap, gambar yang sesuai, serta HTML/CSS yang dipersonalisasi tanpa informasi privat atau placeholder.",
  onlineSafety:
    "Buat panduan online safety yang menjelaskan minimal tiga manfaat, tiga risiko, dan tiga respons praktis terhadap online red flags. Setiap saran harus akurat, realistis, dan ditulis dengan kata-kata siswa sendiri.",
  digitalFootprint:
    "Buat trivia game berisi tiga pertanyaan tentang digital footprint, persistence, invisible audience, dan pilihan online yang positif. Game harus memiliki judul, tagline, tombol Play, function, prompt(), alert(), variable, logika if/else, feedback, dan skor akhir yang berfungsi.",
  evaluatingNews:
    "Buat kuis pilihan ganda berisi tiga pertanyaan tentang alasan fake information dibuat dan REAL Test: Reliable, Evidence, Author, dan Logic. Setiap pertanyaan memiliki empat pilihan, index jawaban yang akurat, feedback, skor, dan struktur data JavaScript yang benar.",
};

const G8_Q1_FINAL_QUIZ = {
  ...DC_Q1_FINAL_QUIZ,
  subtitle: "25 soal: privacy, online safety, digital footprint, dan evaluating information",
};

const DC_Q2_ASSESSMENTS = [
  {
    id: "vrFundamentals",
    number: "01",
    title: "Project 1 · Halo, dunia virtual!",
    subtitle: "BSD Explore + Set up A-Frame · steps 70 + challenge 30",
    type: "Formatif",
    weight: 12,
    color: "#73d31d",
    groups: [
      { id: "steps", label: "A. Ketuntasan steps course BSD", max: 70, completeAll: true },
      { id: "challenge", label: "B. Challenge project 1", max: 30 },
    ],
    criteria: [
      { id: "explore", group: "steps", label: "Steps BSD “Explore Code Your Own World with VR” selesai", max: 20 },
      { id: "setupAframe", group: "steps", label: "Steps BSD “Set up A-Frame” selesai (library, <a-scene>, objek pertama)", max: 50 },
      { id: "secondObject", group: "challenge", label: "Objek kedua dengan warna berbeda ada di scene (link BSD terbuka)", max: 9 },
      { id: "layout", group: "challenge", label: "Kedua objek terlihat jelas, posisinya tidak bertumpuk", max: 6 },
      { id: "colorCode", group: "challenge", label: "Menjelaskan kode yang menentukan warna (color/hex)", max: 6 },
      { id: "positionCode", group: "challenge", label: "Menjelaskan kode yang menentukan posisi (position x y z)", max: 6 },
      { id: "reflection", group: "challenge", label: "Refleksi dijawab dengan kalimat sendiri", max: 3 },
    ],
  },
  {
    id: "modelsAnimation",
    number: "02",
    title: "Project 2 · Bentuk jadi sebuah cerita",
    subtitle: "BSD A-Frame Modeling · steps 70 + challenge 30",
    type: "Formatif",
    weight: 12,
    color: "#11bfb6",
    groups: [
      { id: "steps", label: "A. Ketuntasan steps course BSD", max: 70, completeAll: true },
      { id: "challenge", label: "B. Challenge project 2", max: 30 },
    ],
    criteria: [
      { id: "modeling", group: "steps", label: "Steps BSD “A-Frame Modeling” selesai (bentuk, koordinat, rotasi, objek induk)", max: 70 },
      { id: "compositeModel", group: "challenge", label: "Model gabungan (pohon/kursi/meja) tersusun dari beberapa bentuk", max: 9 },
      { id: "parentEntity", group: "challenge", label: "Bentuk-bentuk dikelompokkan dalam satu objek induk", max: 6 },
      { id: "parentTransform", group: "challenge", label: "Memindah atau memutar seluruh model lewat objek induk berhasil", max: 6 },
      { id: "explain", group: "challenge", label: "Menjelaskan perubahan posisi/rotasi yang terjadi melalui induk", max: 6 },
      { id: "reflection", group: "challenge", label: "Refleksi dijawab dengan kalimat sendiri", max: 3 },
    ],
  },
  {
    id: "interactiveVr",
    number: "03",
    title: "Project 3 · Ciptakan suasananya",
    subtitle: "BSD Image Textures + Lighting and Fog · steps 70 + challenge 30",
    type: "Formatif",
    weight: 16,
    color: "#f0b81b",
    groups: [
      { id: "steps", label: "A. Ketuntasan steps course BSD", max: 70, completeAll: true },
      { id: "challenge", label: "B. Challenge project 3", max: 30 },
    ],
    criteria: [
      { id: "textures", group: "steps", label: "Steps BSD “A-Frame Image Textures” selesai", max: 35 },
      { id: "lighting", group: "steps", label: "Steps BSD “A-Frame Lighting and Fog” selesai", max: 35 },
      { id: "twoMoods", group: "challenge", label: "Dua versi suasana (A dan B) dibuat pada scene yang sama", max: 9 },
      { id: "difference", group: "challenge", label: "Perbedaan tekstur atau pencahayaan terlihat jelas", max: 6 },
      { id: "compare", group: "challenge", label: "Menjelaskan perbedaan versi A dan B", max: 6 },
      { id: "reason", group: "challenge", label: "Memberi alasan memilih versi yang sesuai tema", max: 6 },
      { id: "reflection", group: "challenge", label: "Refleksi dijawab dengan kalimat sendiri", max: 3 },
    ],
  },
  {
    id: "vrDiorama",
    number: "04",
    title: "Final Project: VR Diorama",
    subtitle: "Diorama di sandbox kosong: basic shapes, tekstur, lighting (fog opsional), dan model pihak ketiga",
    type: "Sumatif",
    weight: 50,
    color: "#8b6cf0",
    criteria: [
      { id: "original", label: "Ide, tema, dan susunan dunia merupakan versi siswa sendiri", max: 15 },
      { id: "structure", label: "Struktur library, <a-scene>, dan kode A-Frame benar", max: 10 },
      { id: "shapes", label: "Basic shapes dan komposisi ruang digunakan dengan baik", max: 10 },
      { id: "texture", label: "Texture dan color palette mendukung tema", max: 10 },
      { id: "lighting", label: "Lighting digunakan secara tepat", max: 10 },
      { id: "model", label: "Third-party model berhasil ditampilkan dan disesuaikan", max: 20 },
      { id: "function", label: "Seluruh fitur utama berjalan tanpa error", max: 10 },
      { id: "design", label: "Diorama rapi, menarik, dan mudah dijelajahi", max: 10 },
      { id: "finish", label: "Semua bagian selesai dan tidak memiliki placeholder", max: 5 },
    ],
  },
  {
    id: "vrWalkthrough",
    number: "05",
    title: "Individual Walkthrough and Reflection",
    subtitle: "Verifikasi pemahaman & kepemilikan karya",
    type: "Sumatif",
    weight: 10,
    color: "#ef6a54",
    criteria: [
      { id: "demo", label: "Mendemonstrasikan diorama dan fitur utamanya", max: 20 },
      { id: "structure", label: "Menjelaskan struktur A-Frame dan library yang digunakan", max: 20 },
      { id: "challenge", label: "Menjelaskan satu masalah dan cara memperbaikinya", max: 20 },
      { id: "design", label: "Menjelaskan alasan pemilihan tema, warna, dan aset", max: 15 },
      { id: "sentences", label: "Menggunakan kata-kata sendiri dan kalimat lengkap", max: 15 },
      { id: "independent", label: "Menjawab pertanyaan guru secara mandiri", max: 10 },
    ],
  },
];

const DC_Q3_ASSESSMENTS = [
  {
    id: "mechanicalDesign",
    number: "01",
    title: "Mechanical Design",
    subtitle: "VEX Teasers & Build a Wagon",
    type: "Formatif",
    weight: 12,
    color: "#73d31d",
    criteria: [
      { id: "teasers", label: "Menyelesaikan VEX Teasers dan menjelaskan perpindahan komponennya", max: 20 },
      { id: "wagon", label: "Struktur wagon kokoh, stabil, dan terpasang dengan benar", max: 20 },
      { id: "incline", label: "Robot berhasil membawa cube menaiki bidang miring", max: 15 },
      { id: "wheels", label: "Menguji beberapa kombinasi roda atau traksi", max: 15 },
      { id: "iteration", label: "Mencatat masalah, perubahan, dan hasil pengujian", max: 10 },
      { id: "original", label: "Desain dibuat sebagai versi atau solusi kelompok sendiri", max: 10 },
      { id: "sentences", label: "Semua bukti lengkap dan penjelasan menggunakan kalimat lengkap", max: 10 },
    ],
  },
  {
    id: "sensorProgramming",
    number: "02",
    title: "Sensor Programming",
    subtitle: "Cube Pusher & At a Distance",
    type: "Formatif",
    weight: 12,
    color: "#11bfb6",
    criteria: [
      { id: "setup", label: "Optical Sensor dan Distance Sensor dipasang serta dikonfigurasi dengan benar", max: 15 },
      { id: "logic", label: "Menggunakan urutan, perulangan, dan kondisi program dengan benar", max: 20 },
      { id: "cubePusher", label: "Cube Pusher dapat mendeteksi batas dan mendorong cube", max: 15 },
      { id: "distance", label: "At a Distance dapat berhenti atau menghindari objek pada jarak yang tepat", max: 15 },
      { id: "debugging", label: "Menguji parameter dan menunjukkan proses debugging", max: 15 },
      { id: "original", label: "Program dimodifikasi menjadi versi siswa sendiri", max: 10 },
      { id: "evidence", label: "Screenshot kode, hasil pengujian, dan penjelasan kalimat lengkap tersedia", max: 10 },
    ],
  },
  {
    id: "sensorTestbed",
    number: "03",
    title: "Sensor Testbed Investigation",
    subtitle: "Five sensors & Sense It Challenge",
    type: "Formatif",
    weight: 16,
    color: "#f0b81b",
    criteria: [
      { id: "build", label: "Testbed dibangun dan semua kabel terhubung ke port yang benar", max: 15 },
      { id: "fiveSensors", label: "Kelima sensor diprogram dan diuji", max: 20 },
      { id: "understanding", label: "Memahami nilai, fungsi, dan penggunaan setiap sensor", max: 15 },
      { id: "observations", label: "Mencatat hasil pengamatan sensor secara lengkap", max: 15 },
      { id: "senseIt", label: "Mengikuti Sense It Challenge dan mencatat skor dengan jujur", max: 10 },
      { id: "role", label: "Menjalankan tanggung jawab peran kelompok", max: 5 },
      { id: "original", label: "Membuat ide penggunaan sensor atau permainan versi sendiri", max: 10 },
      { id: "sentences", label: "Menjawab semua pertanyaan dengan kalimat lengkap dan jelas", max: 10 },
    ],
  },
  {
    id: "teamFreezeTag",
    number: "04",
    title: "Team Freeze Tag Challenge",
    subtitle: "Robot design, strategy & competition",
    type: "Sumatif",
    weight: 45,
    color: "#8b6cf0",
    criteria: [
      { id: "reliability", label: "Robot dan tambahan strukturnya aman, kuat, dan dapat digunakan", max: 10 },
      { id: "controller", label: "Konfigurasi Controller diuji dan pemilihannya dapat dijelaskan", max: 10 },
      { id: "wheels", label: "Kombinasi roda diuji dan dipilih berdasarkan hasil percobaan", max: 10 },
      { id: "sensors", label: "Bumper Switch dan Touch LED terpasang, dikonfigurasi, dan berfungsi", max: 15 },
      { id: "driving", label: "Robot dapat dikendalikan dengan baik dan konsisten", max: 10 },
      { id: "strategy", label: "Memiliki strategi permainan yang jelas", max: 10 },
      { id: "iteration", label: "Melakukan perbaikan berdasarkan hasil latihan atau pertandingan", max: 15 },
      { id: "original", label: "Modifikasi robot atau strategi merupakan versi kelompok sendiri", max: 10 },
      { id: "teamwork", label: "Pembagian peran dan kerja sama terlihat", max: 5 },
      { id: "sportsmanship", label: "Mengikuti peraturan, menjaga keselamatan, dan menunjukkan sportivitas", max: 5 },
    ],
  },
  {
    id: "engineeringReport",
    number: "05",
    title: "Individual Engineering Report",
    subtitle: "Engineering notebook & personal reflection",
    type: "Sumatif",
    weight: 15,
    color: "#ef6a54",
    criteria: [
      { id: "documentation", label: "Dokumentasi setiap tahap dilengkapi foto, sketsa, atau screenshot kode", max: 20 },
      { id: "iteration", label: "Menjelaskan setiap proses perubahan, pengujian, dan hasil", max: 20 },
      { id: "choices", label: "Menjelaskan alasan memilih Controller, roda, dan sensor", max: 15 },
      { id: "contribution", label: "Menunjukkan bukti kontribusi pribadi dalam pekerjaan kelompok", max: 15 },
      { id: "analysis", label: "Menganalisis hasil latihan dan kompetisi", max: 10 },
      { id: "reflection", label: "Menjelaskan masalah, solusi, dan rencana pengembangan berikutnya", max: 10 },
      { id: "ownership", label: "Ditulis dengan kata-kata sendiri, kalimat lengkap, dan semua bagian terisi", max: 10 },
    ],
  },
];

const DC_Q4_ASSESSMENTS = [
  {
    id: "sensorLogicActivities",
    number: "01",
    title: "Sensor Logic Activities",
    subtitle: "Magic Movement & 1..2..3.. Green Light",
    type: "Formatif",
    weight: 12,
    color: "#73d31d",
    criteria: [
      { id: "distanceSetup", label: "Distance Sensor pada Magic Movement dikonfigurasi dengan benar", max: 15 },
      { id: "conditionalLoop", label: "Conditional dan forever menghasilkan respons robot yang tepat", max: 15 },
      { id: "sensorIntegration", label: "Touch LED dan Optical Sensor bekerja bersama dengan benar", max: 20 },
      { id: "myBlock", label: "Menggunakan My Block untuk mengatur perilaku robot", max: 15 },
      { id: "debugging", label: "Menunjukkan beberapa hasil pengujian dan proses debugging", max: 15 },
      { id: "original", label: "Menambahkan gerakan, warna, atau perilaku versi siswa sendiri", max: 10 },
      { id: "evidence", label: "Screenshot kode dan penjelasan dengan kalimat lengkap tersedia", max: 10 },
    ],
  },
  {
    id: "castleCrasherAlgorithm",
    number: "02",
    title: "Castle Crasher Algorithm",
    subtitle: "Path planning, dual sensors & autonomous algorithm",
    type: "Formatif",
    weight: 12,
    color: "#11bfb6",
    criteria: [
      { id: "planning", label: "Membuat path planning dan pseudocode berisi jarak, sudut, dan kecepatan", max: 15 },
      { id: "noSensor", label: "Robot dapat mendorong cube menggunakan gerakan tanpa sensor", max: 10 },
      { id: "distance", label: "Distance Sensor dapat mendeteksi cube", max: 15 },
      { id: "optical", label: "Optical Sensor dapat mendeteksi tepi lapangan", max: 15 },
      { id: "algorithm", label: "Algoritma menggabungkan sequence, selection, dan loop dengan benar", max: 20 },
      { id: "iteration", label: "Mencatat perubahan, hasil pengujian, dan alasan perbaikan", max: 10 },
      { id: "original", label: "Kode atau strategi memiliki modifikasi versi kelompok sendiri", max: 5 },
      { id: "notebook", label: "Engineering notebook lengkap dan menggunakan kalimat lengkap", max: 10 },
    ],
  },
  {
    id: "treasureHuntAutomation",
    number: "03",
    title: "Treasure Hunt Automation",
    subtitle: "Simple Clawbot, color detection & collection",
    type: "Formatif",
    weight: 16,
    color: "#f0b81b",
    criteria: [
      { id: "build", label: "Simple Clawbot dibangun dengan benar dan claw dapat digunakan", max: 10 },
      { id: "sequence", label: "Gerakan autonomous dan pengoperasian claw tersusun dalam sequence yang tepat", max: 15 },
      { id: "optical", label: "Optical Sensor dapat mengenali cube merah", max: 20 },
      { id: "logic", label: "Conditional, Boolean condition, atau loop digunakan dengan benar", max: 15 },
      { id: "challenge", label: "Robot berhasil memilih dan memindahkan cube merah", max: 15 },
      { id: "iteration", label: "Melakukan pengukuran, pengujian, dan perbaikan berdasarkan hasil", max: 10 },
      { id: "original", label: "Kode atau strategi dikembangkan menjadi versi kelompok sendiri", max: 5 },
      { id: "evidence", label: "Bukti kerja dan penjelasan dengan kalimat lengkap tersedia", max: 10 },
    ],
  },
  {
    id: "smartWarehouseClawbot",
    number: "04",
    title: "Smart Warehouse Clawbot Challenge",
    subtitle: "Controller, user interface & autonomous delivery",
    type: "Sumatif",
    weight: 45,
    color: "#8b6cf0",
    criteria: [
      { id: "build", label: "Clawbot kuat, aman, dan range of motion arm serta claw sudah diuji", max: 10 },
      { id: "controller", label: "Controller terhubung dan manual control bekerja dengan baik", max: 10 },
      { id: "interface", label: "Tombol Check, Up, dan Down menjadi user interface yang berfungsi", max: 15 },
      { id: "autonomous", label: "Autonomous sequence dapat mengambil dan mengirim package", max: 20 },
      { id: "planning", label: "Pseudocode dan alur program tersusun dengan jelas", max: 10 },
      { id: "delivery", label: "Robot dapat menyelesaikan Package Dash secara konsisten", max: 10 },
      { id: "iteration", label: "Memiliki bukti testing, debugging, dan minimal dua iterasi", max: 10 },
      { id: "original", label: "Memiliki fitur versi sendiri seperti sound, Touch LED, atau tambahan package", max: 5 },
      { id: "teamwork", label: "Pembagian peran, keselamatan, dan kerja sama terlihat", max: 5 },
      { id: "rules", label: "Mengikuti aturan tantangan dan menunjukkan sportivitas", max: 5 },
    ],
  },
  {
    id: "individualEngineeringPortfolio",
    number: "05",
    title: "Individual Engineering Portfolio",
    subtitle: "Engineering notebook & technical explanation",
    type: "Sumatif",
    weight: 15,
    color: "#ef6a54",
    criteria: [
      { id: "documentation", label: "Dokumentasi Q4 dilengkapi foto, sketsa, screenshot kode, dan pseudocode", max: 20 },
      { id: "iteration", label: "Menunjukkan proses masalah, perubahan, pengujian, dan hasil", max: 20 },
      { id: "concepts", label: "Menjelaskan sensor, conditionals, loops, events, dan user interface", max: 20 },
      { id: "contribution", label: "Menjelaskan kontribusi pribadi dan bagian kode yang dikerjakan", max: 15 },
      { id: "analysis", label: "Menganalisis performa robot dalam final challenge", max: 10 },
      { id: "improvement", label: "Menjelaskan perbaikan yang akan dilakukan berikutnya", max: 5 },
      { id: "ownership", label: "Ditulis dengan kata-kata sendiri, kalimat lengkap, dan semua bagian terisi", max: 10 },
    ],
  },
];

const DC_PLANNING_CONSISTENCY_LABEL =
  "Implementasi konsisten dengan planning document; setiap perubahan dari rencana dijelaskan berdasarkan hasil testing";

// Each entry redistributes 10 existing rubric points to planning consistency,
// so every project rubric remains capped at 100 points.
const DC_PLANNING_POINT_ADJUSTMENTS = {
  personalWebpage: { original: 10 },
  onlineSafety: { original: 10 },
  digitalFootprint: { original: 10 },
  evaluatingNews: { concept: 10 },
  vrDiorama: { original: 5, function: 5 },
  vrWalkthrough: { demo: 5, structure: 5 },
  mechanicalDesign: { wagon: 5, iteration: 5 },
  sensorProgramming: { logic: 5, debugging: 5 },
  sensorTestbed: { fiveSensors: 5, observations: 5 },
  teamFreezeTag: { strategy: 5, iteration: 5 },
  engineeringReport: { documentation: 5, iteration: 5 },
  sensorLogicActivities: { sensorIntegration: 5, debugging: 5 },
  castleCrasherAlgorithm: {},
  treasureHuntAutomation: { optical: 5, challenge: 5 },
  smartWarehouseClawbot: {},
  individualEngineeringPortfolio: { documentation: 5, iteration: 5 },
};

function dcAddPlanningConsistency(assessments) {
  return assessments.map((assessment) => {
    const adjustments = DC_PLANNING_POINT_ADJUSTMENTS[assessment.id];
    if (!adjustments) return assessment;

    const hasPlanningCriterion = assessment.criteria.some(
      (criterion) => criterion.id === "planning",
    );
    const criteria = assessment.criteria.map((criterion) => {
      if (criterion.id === "planning") {
        return { ...criterion, label: DC_PLANNING_CONSISTENCY_LABEL };
      }
      const reduction = adjustments[criterion.id] || 0;
      return reduction
        ? { ...criterion, max: criterion.max - reduction }
        : criterion;
    });

    if (!hasPlanningCriterion) {
      criteria.push({
        id: "planningConsistency",
        label: DC_PLANNING_CONSISTENCY_LABEL,
        max: 10,
      });
    }

    return { ...assessment, criteria };
  });
}

const DC_Q1_ASSESSMENTS_WITH_PLANNING = dcAddPlanningConsistency(
  DC_Q1_ASSESSMENTS,
);
const DC_Q2_ASSESSMENTS_WITH_PLANNING = dcAddPlanningConsistency(
  DC_Q2_ASSESSMENTS,
);
const DC_Q3_ASSESSMENTS_WITH_PLANNING = dcAddPlanningConsistency(
  DC_Q3_ASSESSMENTS,
);
const DC_Q4_ASSESSMENTS_WITH_PLANNING = dcAddPlanningConsistency(
  DC_Q4_ASSESSMENTS,
);

// Grade 7 and Grade 9 Q1 each have five assessment components worth 20%.
// Keep these separate because Grade 8 reuses the original Q1 rubric weights.
const G7_Q1_ASSESSMENTS = DC_Q1_ASSESSMENTS_WITH_PLANNING.map(
  (assessment) => ({ ...assessment, weight: 20 }),
);

const G9_Q1_ASSESSMENTS = DC_Q1_ASSESSMENTS_WITH_PLANNING.map(
  (assessment) => ({ ...assessment, weight: 20 }),
);

const G8_Q1_ASSESSMENTS = DC_Q1_ASSESSMENTS_WITH_PLANNING.map(
  (assessment) => ({
    ...assessment,
    weight: 20,
    brief: G8_Q1_BRIEFS[assessment.id] || "",
  }),
);

function dcWeightByTypeBudget(assessments, budgets = { Formatif: 40, Sumatif: 60 }) {
  const totalsByType = assessments.reduce((totals, assessment) => {
    const bucket = totals[assessment.type] || { fixedWeight: 0, variableJp: 0 };
    const explicitWeight = Number(assessment.weight);
    if (Number.isFinite(explicitWeight)) {
      bucket.fixedWeight += explicitWeight;
    } else {
      bucket.variableJp += Number(assessment.jp || 0);
    }
    totals[assessment.type] = bucket;
    return totals;
  }, {});
  const lastVariableIndexByType = assessments.reduce(
    (indexes, assessment, index) => {
      if (!Number.isFinite(Number(assessment.weight))) {
        indexes[assessment.type] = index;
      }
      return indexes;
    },
    {},
  );
  const accumulated = {};

  return assessments.map((assessment, index) => {
    const explicitWeight = Number(assessment.weight);
    if (Number.isFinite(explicitWeight)) {
      return { ...assessment, weight: Number(explicitWeight.toFixed(2)) };
    }

    const typeBudget = Number(budgets[assessment.type] || 0);
    const totals = totalsByType[assessment.type] || {};
    const variableBudget = Math.max(
      0,
      typeBudget - Number(totals.fixedWeight || 0),
    );
    const typeJp = Number(totals.variableJp || 0);
    const rawWeight = typeJp
      ? (Number(assessment.jp || 0) / typeJp) * variableBudget
      : 0;
    const isLastOfType = lastVariableIndexByType[assessment.type] === index;
    const previous = Number(accumulated[assessment.type] || 0);
    const weight = isLastOfType
      ? Number((variableBudget - previous).toFixed(2))
      : Number(rawWeight.toFixed(2));
    accumulated[assessment.type] = Number((previous + weight).toFixed(2));
    return { ...assessment, weight };
  });
}

const G11_Q1_COLORS = {
  voice: "#73d31d",
  python: "#3aa0ff",
  pythonProject: "#7c5ce5",
  ai: "#f0b81b",
  aiProject: "#ef6a54",
};

function g11ProjectCriteria(product, technicalFocus) {
  return [
    { id: "planning", label: `Planning ${product} jelas: tujuan, audiens/pengguna, flow, dan konten utama`, max: 20 },
    { id: "functionality", label: `Fitur utama ${product} berjalan sesuai instruksi dan bisa didemonstrasikan`, max: 25 },
    { id: "technical", label: `${technicalFocus} digunakan dengan benar, rapi, dan mudah dibaca`, max: 20 },
    { id: "testing", label: "Ada bukti testing, debugging, revisi, atau perbaikan berdasarkan error", max: 20 },
    { id: "reflection", label: "Refleksi menjelaskan proses, tantangan, kontribusi, dan rencana peningkatan", max: 15 },
  ];
}

function g11PracticeCriteria(concept) {
  return [
    { id: "planning", label: `Target latihan ${concept} dan langkah penyelesaian ditulis singkat sebelum coding`, max: 15 },
    { id: "concept", label: `Konsep ${concept} digunakan dengan benar dalam contoh program`, max: 25 },
    { id: "implementation", label: "Kode berjalan, output sesuai, dan struktur program mudah diikuti", max: 25 },
    { id: "debugging", label: "Error dicoba, diperbaiki, dan dicatat dengan jelas", max: 15 },
    { id: "explanation", label: "Siswa dapat menjelaskan fungsi kode dengan kata-kata sendiri", max: 20 },
  ];
}

function g11AiCriteria(focus) {
  return [
    { id: "planning", label: `Planning ${focus}: tujuan, input, output, dan batasan penggunaan ditentukan`, max: 20 },
    { id: "concept", label: "Konsep AI, data, model, confidence, atau algoritma dijelaskan dengan akurat", max: 20 },
    { id: "prototype", label: "Prototype atau coding project berjalan dan menghasilkan output yang dapat diuji", max: 25 },
    { id: "testing", label: "Akurasi, edge case, error, atau keterbatasan diuji dan dicatat", max: 20 },
    { id: "responsibility", label: "Refleksi menunjukkan penggunaan AI yang aman, etis, dan bertanggung jawab", max: 15 },
  ];
}

function g11Task({
  id,
  number,
  title,
  subtitle,
  unit,
  type = "Formatif",
  jp,
  color,
  brief,
  criteria,
  weight,
  starterCode,
  scoreCapWithoutBonus,
  bonusCriterionId,
}) {
  return {
    id,
    number,
    title,
    subtitle,
    unit,
    type,
    jp,
    color,
    brief,
    criteria,
    weight,
    starterCode,
    scoreCapWithoutBonus,
    bonusCriterionId,
  };
}

const G11_ALL_RAW_ASSESSMENTS = [
  g11Task({
    id: "g11Q1FavoriteWebsite",
    number: "01",
    title: "My Favorite Website",
    subtitle: "HTML/CSS as a personal digital voice",
    unit: "Code Is Your Voice",
    type: "Formatif",
    jp: 2,
    color: G11_Q1_COLORS.voice,
    brief: "Students create a simple webpage that communicates their interests, identity, and safe digital expression through HTML and CSS.",
    criteria: g11ProjectCriteria("favorite website", "HTML dan CSS"),
  }),
  g11Task({
    id: "g11Q1TriviaGameMaker",
    number: "02",
    title: "Trivia Game Maker",
    subtitle: "Questions, interaction, feedback, and score logic",
    unit: "Code Is Your Voice",
    type: "Sumatif",
    jp: 2,
    color: G11_Q1_COLORS.voice,
    brief: "Students build a trivia game that uses original questions, JavaScript interaction, answer checking, feedback, and a visible final score.",
    criteria: g11ProjectCriteria("trivia game", "HTML, CSS, dan JavaScript"),
  }),
  g11Task({
    id: "g11Q1PythonVariablesComments",
    number: "03",
    title: "Python Variables and Comments",
    subtitle: "Storing information and annotating code",
    unit: "Python 101",
    type: "Formatif",
    jp: 1,
    color: G11_Q1_COLORS.python,
    brief: "Students practise variables and comments by creating short console programs with meaningful names and readable notes.",
    criteria: g11PracticeCriteria("variables dan comments"),
  }),
  g11Task({
    id: "g11Q1PythonDataTypes",
    number: "04",
    title: "Data Types",
    subtitle: "String, number, boolean, and type conversion",
    unit: "Python 101",
    type: "Formatif",
    jp: 1,
    color: G11_Q1_COLORS.python,
    brief: "Students identify and use Python data types through examples, outputs, and simple type conversion practice.",
    criteria: g11PracticeCriteria("data types"),
  }),
  g11Task({
    id: "g11Q1PythonOperators",
    number: "05",
    title: "Operators",
    subtitle: "Arithmetic, comparison, and logical operators",
    unit: "Python 101",
    type: "Formatif",
    jp: 1,
    color: G11_Q1_COLORS.python,
    brief: "Students practise operators to calculate values, compare conditions, and produce correct outputs.",
    criteria: g11PracticeCriteria("operators"),
  }),
  g11Task({
    id: "g11Q1PythonConditionals",
    number: "06",
    title: "Conditional Statements",
    subtitle: "If, elif, else, and decision logic",
    unit: "Python 101",
    type: "Formatif",
    jp: 2,
    color: G11_Q1_COLORS.python,
    brief: "Students write conditional programs that respond differently based on user input or program conditions.",
    criteria: g11PracticeCriteria("conditional statements"),
  }),
  g11Task({
    id: "g11Q1ConditionalCalculatorSprint",
    number: "07",
    title: "15-Minute Conditional Calculator",
    subtitle: "Input, operator, conditional logic, output, and reflection",
    unit: "Python 101",
    type: "Formatif",
    weight: 10,
    jp: 1,
    color: G11_Q1_COLORS.python,
    brief: "Selesaikan dalam 15 menit. Buat kalkulator sederhana dengan dua input angka, satu input operator, conditional statement untuk +, -, *, dan /, lalu tampilkan hasil dengan print.",
    criteria: [
      { id: "time", label: "Selesai dalam waktu 15 menit", max: 10 },
      { id: "firstNumber", label: "Membuat variabel berupa input angka 1", max: 15 },
      { id: "operator", label: "Membuat variabel untuk input operator", max: 10 },
      { id: "secondNumber", label: "Membuat variabel untuk input angka 2", max: 15 },
      { id: "calculation", label: "Menggunakan conditional statement untuk perhitungan sederhana dengan -, +, *, dan /", max: 30 },
      { id: "output", label: "Menggunakan function print untuk menampilkan hasil", max: 10 },
      {
        id: "reflection",
        label: "Refleksi: 1. Bagian mana dari program yang paling mudah kamu kerjakan? 2. Bagian mana yang paling sulit atau membingungkan? 3. Setelah aktivitas ini, seberapa yakin kamu menggunakan conditional statement?",
        max: 10,
      },
    ],
  }),
  g11Task({
    id: "g11Q1RockPaperScissors",
    number: "07",
    title: "Project 1: Rock, Paper, Scissors",
    subtitle: "Console game with input, conditionals, and feedback",
    unit: "Python 101",
    type: "Sumatif",
    jp: 2,
    color: G11_Q1_COLORS.pythonProject,
    brief: "Students create a playable Rock, Paper, Scissors game with input handling, decision rules, test cases, and clear feedback.",
    criteria: g11ProjectCriteria("Rock, Paper, Scissors", "Python input, conditional logic, dan output"),
  }),
  g11Task({
    id: "g11Q1PythonLoops",
    number: "08",
    title: "Loops",
    subtitle: "For loop, while loop, and controlled repetition",
    unit: "Python 101",
    type: "Formatif",
    jp: 2,
    color: G11_Q1_COLORS.python,
    brief: "Students use loops to repeat actions, process simple patterns, and avoid unnecessary repeated code.",
    criteria: g11PracticeCriteria("loops"),
  }),
  g11Task({
    id: "g11Q1CountdownTimer",
    number: "09",
    title: "Project 2: Countdown Timer",
    subtitle: "Loop logic and step-by-step output",
    unit: "Python 101",
    type: "Sumatif",
    jp: 2,
    color: G11_Q1_COLORS.pythonProject,
    brief: "Students create a countdown timer that uses loop logic, clear output, and evidence of testing different timer values.",
    criteria: g11ProjectCriteria("Countdown Timer", "Python loop, timer logic, dan output"),
  }),
  g11Task({
    id: "g11Q1PythonList",
    number: "10",
    title: "List",
    subtitle: "Storing and editing collections of data",
    unit: "Python 101",
    type: "Formatif",
    jp: 2,
    color: G11_Q1_COLORS.python,
    brief: "Students practise creating, accessing, updating, adding, and removing list items in Python.",
    criteria: g11PracticeCriteria("list"),
  }),
  g11Task({
    id: "g11Q1Python2DListNestedLoops",
    number: "11",
    title: "2D List and Nested Loops",
    subtitle: "Grid data and repeated structures",
    unit: "Python 101",
    type: "Formatif",
    jp: 2,
    color: G11_Q1_COLORS.python,
    brief: "Students use 2D lists and nested loops to process rows, columns, tables, or grid-like output.",
    criteria: g11PracticeCriteria("2D list dan nested loops"),
  }),
  g11Task({
    id: "g11Q1PythonFunction",
    number: "12",
    title: "Function",
    subtitle: "Reusable code with parameters and return values",
    unit: "Python 101",
    type: "Formatif",
    jp: 2,
    color: G11_Q1_COLORS.python,
    brief: "Students create and call functions to organise repeated logic and make programs easier to understand.",
    criteria: g11PracticeCriteria("function"),
  }),
  g11Task({
    id: "g11Q1PythonRecursiveFunctions",
    number: "13",
    title: "Recursive Functions",
    subtitle: "Function calling itself with a base case",
    unit: "Python 101",
    type: "Formatif",
    jp: 2,
    color: G11_Q1_COLORS.python,
    brief: "Students explore recursion by writing a function with a clear base case and recursive step.",
    criteria: g11PracticeCriteria("recursive functions"),
  }),
  g11Task({
    id: "g11Q1PythonTuples",
    number: "14",
    title: "Tuples",
    subtitle: "Fixed data structure and simple grouping",
    unit: "Python 101",
    type: "Formatif",
    jp: 2,
    color: G11_Q1_COLORS.python,
    brief: "Students practise tuples as fixed collections and explain when a tuple is more suitable than a list.",
    criteria: g11PracticeCriteria("tuples"),
  }),
  g11Task({
    id: "g11Q1PythonDictionary",
    number: "15",
    title: "Dictionary",
    subtitle: "Key-value data and lookup",
    unit: "Python 101",
    type: "Formatif",
    jp: 2,
    color: G11_Q1_COLORS.python,
    brief: "Students use dictionaries to store key-value data, retrieve values, update records, and explain their structure.",
    criteria: g11PracticeCriteria("dictionary"),
  }),
  g11Task({
    id: "g11Q1TimeAtSph",
    number: "17",
    title: "How Long Have You Been at SPH?",
    subtitle: "Datetime, conditionals, and elapsed-time calculation",
    unit: "Python 101",
    type: "Formatif",
    weight: 10,
    jp: 1,
    color: G11_Q1_COLORS.python,
    brief: "Total dasar 90 poin dengan bonus 10 poin jika selesai di bawah 20 menit. Jika selesai setelah 20 menit dengan notebook, nilai task dibatasi maksimal 85.",
    scoreCapWithoutBonus: 85,
    bonusCriterionId: "timeBonus",
    starterCode: String.raw`import datetime

today = datetime.date.today()
print("Today's date:", today)

# 1. Enter the date when you first joined SPH [10 points]
joinDate = datetime.date(____, ____, ____)
print("I joined SPH on:", joinDate)

monthList = [31, 28, 31, 30, 31, 30,
             31, 31, 30, 31, 30, 31]

# 2. Find the number of days in the joining month [10 points]
daysInMonth = __________________________


def findTimeAtSPH(startDate):
    print("Year joined:", startDate.year)
    print("Month joined:", startDate.month)
    print("Day joined:", startDate.day)

    # 3. Calculate the difference in years [10 points]
    yearDiff = __________________________

    # 4. Check whether a full year has passed [15 points]
    if _________________________________:
        _________________________________
    elif _______________________________:
        if ______________________________:
            _____________________________
    else:
        pass

    # 5. Calculate the difference in months [10 points]
    monthDiff = _________________________

    # 6. Calculate the difference in days [10 points]
    dayDiff = ___________________________

    # 7. Adjust the month and day [10 points]

    # check if current day is before the joining day
    if _________________________________:
        _________________________________
        _________________________________

    # check if month difference is negative
    if _________________________________:
        _________________________________

    # convert numbers into strings
    yearStr = str(yearDiff)
    monthStr = str(monthDiff)
    dayStr = str(dayDiff)

    # 8. Display the final result [10 points]
    print("I have been studying at SPH for...")
    print(___________________________________)


findTimeAtSPH(joinDate)

# 9. Program runs successfully without errors [5 points]`,
    criteria: [
      { id: "timeBonus", label: "Bonus selesai di bawah 20 menit", max: 10 },
      { id: "joinDate", label: "Memasukkan tanggal pertama bergabung di SPH", max: 10 },
      { id: "daysInMonth", label: "Menentukan jumlah hari pada bulan bergabung", max: 10 },
      { id: "yearDiff", label: "Menghitung selisih tahun", max: 10 },
      { id: "fullYear", label: "Memeriksa apakah satu tahun penuh sudah terlewati", max: 15 },
      { id: "monthDiff", label: "Menghitung selisih bulan", max: 10 },
      { id: "dayDiff", label: "Menghitung selisih hari", max: 10 },
      { id: "adjustDate", label: "Menyesuaikan nilai bulan dan hari", max: 10 },
      { id: "display", label: "Menampilkan hasil akhir masa belajar di SPH", max: 10 },
      { id: "runs", label: "Program berjalan tanpa error", max: 5 },
    ],
  }),
  g11Task({
    id: "g11Q1AgeCalculator",
    number: "16",
    title: "Project 3: Age Calculator",
    subtitle: "Input, calculation, validation, and clear output",
    unit: "Python 101",
    type: "Sumatif",
    jp: 4,
    color: G11_Q1_COLORS.pythonProject,
    brief: "Students create an age calculator with meaningful input, accurate calculation, validation, testing, and readable output.",
    criteria: g11ProjectCriteria("Age Calculator", "Python input, calculation, validation, dan output"),
  }),
  g11Task({
    id: "g11Q1PythonClass",
    number: "17",
    title: "Class",
    subtitle: "Object, property, method, and instance",
    unit: "Python 101",
    type: "Formatif",
    jp: 2,
    color: G11_Q1_COLORS.python,
    brief: "Students create a simple class, instantiate objects, and explain how properties and methods describe behaviour.",
    criteria: g11PracticeCriteria("class"),
  }),
  g11Task({
    id: "g11Q1PythonWebBrowser",
    number: "18",
    title: "Python in a Web Browser",
    subtitle: "Running Python with PyScript/browser support",
    unit: "Python 101",
    type: "Formatif",
    jp: 2,
    color: G11_Q1_COLORS.python,
    brief: "Students connect Python practice to a browser environment using PyScript or a suitable browser-based setup.",
    criteria: g11PracticeCriteria("Python in a web browser"),
  }),
  g11Task({
    id: "g11Q1StyleHtmlElements",
    number: "19",
    title: "Style HTML Elements",
    subtitle: "Connecting output with readable visual design",
    unit: "Python 101",
    type: "Formatif",
    jp: 2,
    color: G11_Q1_COLORS.python,
    brief: "Students style HTML elements so the web output is clear, readable, and personalised.",
    criteria: g11PracticeCriteria("style HTML elements"),
  }),
  g11Task({
    id: "g11Q1EventHandling",
    number: "20",
    title: "Event Handling",
    subtitle: "Interactive input, buttons, and response",
    unit: "Python 101",
    type: "Formatif",
    jp: 2,
    color: G11_Q1_COLORS.python,
    brief: "Students create a simple interaction where a user action triggers visible program output or behaviour.",
    criteria: g11PracticeCriteria("event handling"),
  }),
  g11Task({
    id: "g11Q1TaskManagerWebApp",
    number: "21",
    title: "Project 4: Task Manager Web App",
    subtitle: "Input, state, event, layout, and usability",
    unit: "Python 101",
    type: "Sumatif",
    jp: 4,
    color: G11_Q1_COLORS.pythonProject,
    brief: "Students create a task manager web app with input, task display, event handling, styling, testing, and reflection.",
    criteria: g11ProjectCriteria("Task Manager Web App", "Python/PyScript, HTML, CSS, event handling, dan state sederhana"),
  }),
  g11Task({
    id: "g11Q1WebcamImageClassification",
    number: "22",
    title: "Webcam Image Classification",
    subtitle: "Introducing real-time visual recognition",
    unit: "Code the Future with AI",
    type: "Formatif",
    jp: 3,
    color: G11_Q1_COLORS.ai,
    brief: "Students investigate how a webcam classifier recognises categories and what affects prediction confidence.",
    criteria: g11AiCriteria("webcam image classification"),
  }),
  g11Task({
    id: "g11Q1CardSortingActivity",
    number: "23",
    title: "Card Sorting Activity",
    subtitle: "Dataset categories, labels, and human judgement",
    unit: "Code the Future with AI",
    type: "Formatif",
    jp: 3,
    color: G11_Q1_COLORS.ai,
    brief: "Students sort examples into categories, justify labels, and connect the activity to training data and classification.",
    criteria: g11AiCriteria("card sorting activity"),
  }),
  g11Task({
    id: "g11Q1MachineLearningImageClassification",
    number: "24",
    title: "Machine Learning - Image Classification",
    subtitle: "Model, label, training, prediction, and confidence",
    unit: "Code the Future with AI",
    type: "Formatif",
    jp: 4,
    color: G11_Q1_COLORS.ai,
    brief: "Students train or inspect an image classification model and record labels, examples, prediction results, and limitations.",
    criteria: g11AiCriteria("machine learning image classification"),
  }),
  g11Task({
    id: "g11Q1ImageUploadClassifierProject",
    number: "25",
    title: "Image Upload Classifier - Coding Project",
    subtitle: "Upload image, classify, and show results",
    unit: "Code the Future with AI",
    type: "Sumatif",
    jp: 4,
    color: G11_Q1_COLORS.aiProject,
    brief: "Students build a web project where users upload an image and receive a visible classification result with confidence/testing evidence.",
    criteria: g11AiCriteria("image upload classifier"),
  }),
  g11Task({
    id: "g11Q1WebcamLiveClassifier",
    number: "26",
    title: "Webcam Live Classifier",
    subtitle: "Live prediction and confidence changes",
    unit: "Code the Future with AI",
    type: "Formatif",
    jp: 4,
    color: G11_Q1_COLORS.ai,
    brief: "Students test a live webcam classifier and explain how lighting, background, and examples affect prediction quality.",
    criteria: g11AiCriteria("webcam live classifier"),
  }),
  g11Task({
    id: "g11Q1WebcamLiveClassifierProject",
    number: "27",
    title: "Webcam Live Classifier - Coding Project",
    subtitle: "Integrating live camera classification into a webpage",
    unit: "Code the Future with AI",
    type: "Sumatif",
    jp: 4,
    color: G11_Q1_COLORS.aiProject,
    brief: "Students code a responsive live classifier page and demonstrate camera input, prediction output, and debugging results.",
    criteria: g11AiCriteria("webcam live classifier coding project"),
  }),
  g11Task({
    id: "g11Q1AdjustableAccuracyWebcamClassifier",
    number: "28",
    title: "Adjustable Accuracy Webcam Classifier",
    subtitle: "Threshold, confidence, and prediction control",
    unit: "Code the Future with AI",
    type: "Sumatif",
    jp: 4,
    color: G11_Q1_COLORS.aiProject,
    brief: "Students add or test an adjustable confidence threshold and explain how it changes classification behaviour.",
    criteria: g11AiCriteria("adjustable accuracy webcam classifier"),
  }),
  g11Task({
    id: "g11Q1ResponsiveInstrument",
    number: "29",
    title: "Responsive Instrument",
    subtitle: "Turning input or prediction into sound/visual response",
    unit: "Code the Future with AI",
    type: "Sumatif",
    jp: 3,
    color: G11_Q1_COLORS.aiProject,
    brief: "Students create a responsive instrument where input, gesture, or prediction triggers a meaningful sound or visual response.",
    criteria: g11AiCriteria("responsive instrument"),
  }),
  g11Task({
    id: "g11Q1MusicGenerator",
    number: "30",
    title: "Music Generator",
    subtitle: "AI-assisted creativity and generated output",
    unit: "Code the Future with AI",
    type: "Sumatif",
    jp: 3,
    color: G11_Q1_COLORS.aiProject,
    brief: "Students create or customise a music generator, record output examples, and reflect on creativity, control, and limitations.",
    criteria: g11AiCriteria("music generator"),
  }),
  g11Task({
    id: "g11Q1AiDigitalAssistant",
    number: "31",
    title: "AI Digital Assistant",
    subtitle: "Assistant flow, prompt, response, and safety boundaries",
    unit: "Code the Future with AI",
    type: "Sumatif",
    jp: 2,
    color: G11_Q1_COLORS.aiProject,
    brief: "Students design and prototype a digital assistant with sample conversation, clear task scope, and responsible-use notes.",
    criteria: g11AiCriteria("AI digital assistant"),
  }),
  g11Task({
    id: "g11Q1AiNavigationAlgorithm",
    number: "32",
    title: "AI - Navigation Algorithm",
    subtitle: "Decision path and step-by-step route logic",
    unit: "Code the Future with AI",
    type: "Formatif",
    jp: 2,
    color: G11_Q1_COLORS.ai,
    brief: "Students plan an AI-style navigation algorithm using pseudocode, conditionals, and clear decision points.",
    criteria: g11AiCriteria("navigation algorithm"),
  }),
  g11Task({
    id: "g11Q1AiAutoNavigation",
    number: "33",
    title: "AI - Auto Navigation",
    subtitle: "Applying route logic to movement or simulation",
    unit: "Code the Future with AI",
    type: "Sumatif",
    jp: 2,
    color: G11_Q1_COLORS.aiProject,
    brief: "Students implement auto navigation logic, test routes, and explain how the algorithm responds to conditions.",
    criteria: g11AiCriteria("auto navigation"),
  }),
  g11Task({
    id: "g11Q1AiFindFinishLine",
    number: "34",
    title: "AI - Find the Finish Line",
    subtitle: "Final navigation challenge and problem solving",
    unit: "Code the Future with AI",
    type: "Sumatif",
    jp: 2,
    color: G11_Q1_COLORS.aiProject,
    brief: "Students complete the finish-line challenge by testing paths, improving decisions, and documenting final performance.",
    criteria: g11AiCriteria("find the finish line"),
  }),
];

const G11_Q1_PROJECT_4_INDEX = G11_ALL_RAW_ASSESSMENTS.findIndex(
  (assessment) => assessment.id === "g11Q1TaskManagerWebApp",
);

const G11_Q1_RAW_ASSESSMENTS = G11_ALL_RAW_ASSESSMENTS.slice(
  0,
  G11_Q1_PROJECT_4_INDEX + 1,
).map((assessment, index) => ({
  ...assessment,
  number: String(index + 1).padStart(2, "0"),
}));
const G11_Q2_RAW_ASSESSMENTS = G11_ALL_RAW_ASSESSMENTS.slice(
  G11_Q1_PROJECT_4_INDEX + 1,
).map((assessment, index) => ({
  ...assessment,
  id: assessment.id.replace(/^g11Q1/, "g11Q2"),
  number: String(index + 1).padStart(2, "0"),
}));

const G11_Q1_ASSESSMENTS = dcWeightByTypeBudget(G11_Q1_RAW_ASSESSMENTS, {
  Formatif: 40,
  Sumatif: 45,
});
const G11_Q2_ASSESSMENTS = dcWeightByTypeBudget(G11_Q2_RAW_ASSESSMENTS);

const G11_Q1_FINAL_QUIZ = {
  id: "g11Q1PythonMultipleChoice",
  number: String(G11_Q1_ASSESSMENTS.length + 1).padStart(2, "0"),
  title: "Python 101 Multiple-Choice Assessment",
  subtitle: "25 soal pilihan ganda Python 101",
  type: "Sumatif",
  weight: 15,
  color: G11_Q1_COLORS.pythonProject,
};

const G12_Q1_SUMMATIVE_ASSESSMENT_IDS = [
  "web3EcosystemMap",
  "web3BlockchainSimulator",
  "nftPixelArt",
  "sha256Experiment",
  "advancedBlockchainSimulator",
];

const G12_Q1_ASSESSMENTS = [
  {
    id: "favoriteWebsite",
    number: "01",
    title: "My Favorite Website",
    subtitle: "HTML, CSS, dan tiga bagian favorit",
    type: "Formatif",
    weight: 4,
    jp: 2,
    color: "#73d31d",
    criteria: [
      { id: "sections", label: "Memiliki minimal tiga bagian tentang hal favorit", max: 20 },
      { id: "html", label: "Heading, paragraph, section, dan image HTML digunakan dengan benar", max: 20 },
      { id: "css", label: "CSS mengatur warna, font, ukuran, margin, dan latar belakang", max: 20 },
      { id: "function", label: "Gambar dan seluruh bagian halaman tampil dengan benar", max: 20 },
      { id: "ownership", label: "Isi merupakan versi siswa sendiri dan ditulis dalam kalimat lengkap", max: 20 },
    ],
  },
  {
    id: "triviaGameMaker",
    number: "02",
    title: "Trivia Game Maker",
    subtitle: "Pertanyaan interaktif dan logika skor JavaScript",
    type: "Formatif",
    weight: 4,
    jp: 2,
    color: "#11bfb6",
    criteria: [
      { id: "questions", label: "Memiliki minimal lima pertanyaan buatan siswa", max: 20 },
      { id: "events", label: "Tombol mulai dan event interaktif berfungsi", max: 20 },
      { id: "logic", label: "Jawaban benar dan salah diperiksa menggunakan kondisi JavaScript", max: 20 },
      { id: "score", label: "Skor dihitung dan hasil akhir ditampilkan dengan benar", max: 20 },
      { id: "ownership", label: "Tampilan, pertanyaan, dan penjelasan dibuat dalam versi siswa sendiri dengan kalimat lengkap", max: 20 },
    ],
  },
  {
    id: "web3EcosystemMap",
    number: "F1",
    title: "Formatif 1: Web3 Ecosystem Map",
    subtitle: "Infografik atau mind map hubungan Web3, blockchain, cryptocurrency, dan NFT",
    brief: "Produk akhir: satu infografik atau mind map digital. Wajib memuat definisi dalam kalimat lengkap, panah hubungan konsep, contoh nyata, risiko atau etika digital, refleksi pribadi, sumber, serta bukti proses berupa draft dan screenshot pengerjaan.",
    type: "Formatif",
    weight: 12,
    jp: 2,
    color: "#3e95e8",
    criteria: [
      { id: "concepts", label: "Web3, blockchain, cryptocurrency, dan NFT tersedia serta dijelaskan secara tepat dengan kalimat lengkap", max: 30 },
      { id: "connections", label: "Panah, label, dan penjelasan menunjukkan hubungan Web3–blockchain–cryptocurrency–NFT secara logis", max: 25 },
      { id: "responsibleUse", label: "Menyertakan contoh penggunaan nyata serta pembahasan keamanan, risiko, etika, atau penggunaan digital yang bertanggung jawab", max: 15 },
      { id: "studentVersion", label: "Isi dan refleksi merupakan versi siswa sendiri, memakai kalimat lengkap, disertai draft/screenshot proses, dan dapat dijelaskan saat ditanya guru", max: 20 },
      { id: "visualCommunication", label: "Judul, alur, tata letak, ukuran tulisan, dan sumber informasi/gambar tersusun rapi serta mudah dibaca", max: 10 },
    ],
  },
  {
    id: "roomDecorator",
    number: "03",
    title: "Room Decorator",
    subtitle: "Pembelian furnitur dengan cryptocurrency simulasi",
    type: "Formatif",
    weight: 3,
    jp: 2,
    color: "#f0b81b",
    criteria: [
      { id: "balance", label: "Saldo cryptocurrency simulasi ditampilkan dan diperbarui", max: 20 },
      { id: "items", label: "Terdapat minimal tiga barang yang dapat dibeli", max: 20 },
      { id: "purchase", label: "Harga dan saldo berubah dengan benar setelah pembelian", max: 20 },
      { id: "validation", label: "Sistem mencegah pembelian jika saldo tidak cukup", max: 20 },
      { id: "ownership", label: "Desain ruangan dan penjelasan merupakan versi siswa sendiri dengan kalimat lengkap", max: 20 },
    ],
  },
  {
    id: "newCryptocurrency",
    number: "04",
    title: "Start a New Cryptocurrency",
    subtitle: "Identitas, logo, dan tujuan cryptocurrency",
    type: "Formatif",
    weight: 3,
    jp: 1,
    color: "#ef6a54",
    criteria: [
      { id: "identity", label: "Memiliki nama cryptocurrency dan ticker yang orisinal", max: 20 },
      { id: "logo", label: "Memiliki logo buatan atau rancangan siswa", max: 20 },
      { id: "purpose", label: "Tujuan cryptocurrency dijelaskan dengan jelas", max: 20 },
      { id: "audience", label: "Pengguna dan manfaatnya dijelaskan dalam kalimat lengkap", max: 20 },
      { id: "ownership", label: "Produk dikembangkan menjadi versi siswa dan bukan sekadar mengganti nama contoh", max: 20 },
    ],
  },
  {
    id: "cryptocurrencyWebsite",
    number: "05",
    title: "My Cryptocurrency Website",
    subtitle: "Website promosi cryptocurrency fiktif",
    type: "Formatif",
    weight: 5,
    jp: 2,
    color: "#8b6cf0",
    criteria: [
      { id: "identity", label: "Website menampilkan nama, logo, dan tujuan cryptocurrency", max: 20 },
      { id: "content", label: "Memiliki minimal tiga bagian informasi dengan kalimat lengkap", max: 20 },
      { id: "code", label: "HTML dan CSS tersusun serta tampil dengan benar", max: 20 },
      { id: "interaction", label: "Interaksi atau navigasi website berfungsi", max: 20 },
      { id: "ownership", label: "Konten dan desain dikembangkan sebagai versi siswa sendiri", max: 20 },
    ],
  },
  {
    id: "web3BlockchainSimulator",
    number: "06",
    title: "Web3 Blockchain Simulator",
    subtitle: "Representasi visual transaksi dan rantai blok",
    type: "Formatif",
    weight: 14,
    jp: 2,
    color: "#2f9ee5",
    criteria: [
      { id: "blocks", label: "Menampilkan minimal tiga blok yang saling terhubung", max: 20 },
      { id: "hashes", label: "Setiap blok mempunyai data, hash, dan previous hash", max: 20 },
      { id: "change", label: "Penambahan atau perubahan data memengaruhi hash", max: 20 },
      { id: "validity", label: "Status valid atau tidak validnya rantai dapat terlihat", max: 20 },
      { id: "ownership", label: "Proses blockchain dijelaskan dengan kalimat siswa sendiri", max: 20 },
    ],
  },
  {
    id: "nftPixelArt",
    number: "07",
    title: "NFT Pixel Art Maker",
    subtitle: "Tiga karya pixel-art orisinal",
    type: "Formatif",
    weight: 12,
    jp: 1,
    color: "#e45da9",
    criteria: [
      { id: "artworks", label: "Membuat tiga karya pixel-art orisinal", max: 20 },
      { id: "identity", label: "Setiap karya memiliki judul dan tema", max: 20 },
      { id: "visual", label: "Warna dan komposisi digunakan secara konsisten", max: 20 },
      { id: "copyright", label: "Karya tidak menyalin aset milik orang lain", max: 20 },
      { id: "reflection", label: "Proses pembuatan dijelaskan dengan kalimat lengkap dan kata-kata sendiri", max: 20 },
    ],
  },
  {
    id: "blockchainTech",
    number: "08",
    title: "Introduction to Blockchain Tech",
    subtitle: "Transaction, block, node, hash, dan chain",
    type: "Formatif",
    weight: 4,
    jp: 1,
    color: "#70d6a9",
    criteria: [
      { id: "flow", label: "Menjelaskan alur transaction, block, dan blockchain", max: 20 },
      { id: "components", label: "Menjelaskan fungsi block, transaction, node, dan hash", max: 20 },
      { id: "properties", label: "Menjelaskan permanence, decentralization, dan openness", max: 20 },
      { id: "example", label: "Memberikan satu contoh penerapan nyata yang relevan", max: 20 },
      { id: "ownership", label: "Penjelasan menggunakan kata dan kalimat siswa sendiri", max: 20 },
    ],
  },
  {
    id: "sha256Experiment",
    number: "09",
    title: "Hashing Algorithms: SHA-256",
    subtitle: "Eksperimen input, hash, dan avalanche effect",
    type: "Formatif",
    weight: 14,
    jp: 1,
    color: "#f49d37",
    criteria: [
      { id: "hash", label: "Program menghasilkan hash SHA-256 dari sebuah input", max: 20 },
      { id: "consistency", label: "Input yang sama menghasilkan hash yang sama", max: 20 },
      { id: "avalanche", label: "Perubahan kecil pada input menghasilkan hash yang berbeda", max: 20 },
      { id: "output", label: "Input, output hash, dan hasil perbandingan ditampilkan dengan benar", max: 20 },
      { id: "ownership", label: "Fungsi dan hasil eksperimen dijelaskan dengan kalimat lengkap serta kode versi siswa", max: 20 },
    ],
  },
  {
    id: "jsClassesObjects",
    number: "10",
    title: "JavaScript: Classes and Objects",
    subtitle: "Class Block, constructor, method, dan object",
    type: "Formatif",
    weight: 7,
    jp: 2,
    color: "#ffd166",
    criteria: [
      { id: "class", label: "Membuat class yang relevan seperti Block atau Transaction", max: 20 },
      { id: "constructor", label: "Constructor dan properties digunakan dengan benar", max: 20 },
      { id: "method", label: "Terdapat method yang dapat dijalankan", max: 20 },
      { id: "objects", label: "Membuat dan menampilkan beberapa object", max: 20 },
      { id: "ownership", label: "Penamaan, komentar, refleksi, dan modifikasi kode menunjukkan pekerjaan versi siswa", max: 20 },
    ],
  },
  {
    id: "advancedBlockchainSimulator",
    number: "11",
    title: "Advanced Blockchain Simulator",
    subtitle: "Genesis block, validation, dan tampering detection",
    type: "Formatif",
    weight: 14,
    jp: 2,
    color: "#06d6a0",
    criteria: [
      { id: "chain", label: "Memiliki genesis block dan minimal tiga blok berikutnya", max: 20 },
      { id: "link", label: "Blok terhubung melalui previous hash", max: 20 },
      { id: "data", label: "Transaction, timestamp, index, dan hash dicatat", max: 20 },
      { id: "validation", label: "Perubahan data dapat terdeteksi sebagai rantai tidak valid", max: 20 },
      { id: "ownership", label: "Simulator berfungsi dan dijelaskan dengan kalimat lengkap sebagai versi siswa", max: 20 },
    ],
  },
  {
    id: "cryptocurrencyWallet",
    number: "12",
    title: "Cryptocurrency Wallet",
    subtitle: "Saldo, transaksi, dan riwayat wallet simulasi",
    type: "Formatif",
    weight: 4,
    jp: 2,
    color: "#4cc9f0",
    criteria: [
      { id: "identity", label: "Wallet memiliki address, owner, dan balance simulasi", max: 20 },
      { id: "transfer", label: "Fitur mengirim dan menerima aset simulasi berfungsi", max: 20 },
      { id: "validation", label: "Program memvalidasi jumlah dan saldo transaksi", max: 20 },
      { id: "history", label: "Riwayat transaksi dapat ditampilkan", max: 20 },
      { id: "ownership", label: "Kode merupakan versi siswa, dijelaskan dengan kalimat lengkap, dan tidak memakai kredensial nyata", max: 20 },
    ],
  },
];

function g12Q2Project({ id, number, title, subtitle, weight, jp, color, target, technical }) {
  return {
    id,
    number,
    title,
    subtitle,
    type: "Formatif",
    weight,
    jp,
    color,
    criteria: [
      { id: "target", label: target, max: 35 },
      { id: "technical", label: technical, max: 25 },
      { id: "ownership", label: "Konten, tema, data, dan tampilan dikembangkan sebagai versi siswa sendiri, bukan salinan template", max: 20 },
      { id: "communication", label: "Judul, deskripsi, isi, komentar atau refleksi ditulis dengan kalimat lengkap dan kata-kata sendiri", max: 10 },
      { id: "evidence", label: "Tautan berfungsi serta bukti pengerjaan, pengujian, dan perbaikan tersedia", max: 10 },
    ],
  };
}

const G12_Q2_ASSESSMENTS = [
  {
    id: "bootstrapAssignment1",
    number: "01",
    title: "Assignment 1: Designing your own website with Bootstrap",
    subtitle: "Website organisasi fiktif dengan Bootstrap · bobot 20% (F1)",
    type: "Formatif",
    weight: 20,
    jp: 4,
    color: "#73d31d",
    criteria: [
      { id: "layout", label: "Struktur website lengkap: header dengan menu navigasi, bagian konten utama, dan footer", max: 20 },
      { id: "responsiveGrid", label: "Website responsif memakai grid Bootstrap (container/row/col)", max: 20 },
      { id: "carousel", label: "Minimal satu image slideshow (carousel Bootstrap) berfungsi", max: 20 },
      { id: "hamburger", label: "Menu navigasi berubah menjadi hamburger yang bisa dibuka-tutup di layar ponsel", max: 10 },
      { id: "imgFluid", label: "Semua gambar responsif dengan class img-fluid", max: 10 },
      { id: "cards", label: "Konten utama berisi minimal 3 card Bootstrap dengan konten fiktif sesuai organisasi (bukan placeholder)", max: 20 },
    ],
  },
  {
    id: "newsWebsiteDatabase",
    number: "02",
    title: "Assignment 2: News Website using the BSD DB",
    subtitle: "Website berita dari template BSD yang terhubung ke database · bobot 20% (F2)",
    type: "Formatif",
    weight: 20,
    jp: 4,
    color: "#11bfb6",
    criteria: [
      { id: "responsive", label: "Website dan semua gambar responsif dengan Bootstrap", max: 30 },
      { id: "databaseContent", label: "Konten berita ditampilkan dari BSD database lewat JavaScript", max: 30 },
      { id: "orderedByDate", label: "Berita diurutkan berdasarkan tanggal (terbaru di atas)", max: 20 },
      { id: "recommended", label: "Bagian recommended news ditampilkan", max: 10 },
      { id: "screencast", label: "Video/screencast dengan suara siswa menjelaskan kode dan pekerjaannya", max: 10 },
    ],
  },
  {
    id: "courseCompletion",
    number: "03",
    title: "Penyelesaian course BSD",
    subtitle: "Guided project BSD bagian 2–8 · F3: 80% ketuntasan + 20% kuis (jika lima kuis selesai) · bobot 20% (F3)",
    type: "Formatif",
    weight: 20,
    color: "#f0b81b",
    groups: [
      { id: "steps", label: "Ketuntasan steps course BSD", max: 100, completeAll: true },
    ],
    criteria: [
      { id: "review", group: "steps", label: "Review of HTML, CSS and JavaScript: JavaScript Chatbot, Carrot Picker, Paper Art selesai", max: 15 },
      { id: "css", group: "steps", label: "CSS + Responsive web design: Image Card, Website Layout, Gallery Website, Flexbox Layout, Media Queries selesai", max: 20 },
      { id: "bootstrap", group: "steps", label: "Bootstrap: Introduction to Bootstrap, Restaurant Home Page selesai", max: 15 },
      { id: "javascript", group: "steps", label: "JavaScript: Fundamentals, Conditional, Comparison & Logical, Functions, Arrays, Loops, Manipulate HTML/CSS, To-Do List selesai", max: 35 },
      { id: "database", group: "steps", label: "Introduction to Databases: Introduction to the BSD Database, Expense-Tracking Web App selesai", max: 15 },
    ],
  },
].map((assessment) => ({
  ...assessment,
  weight: 100 / 3,
  subtitle: assessment.subtitle.replace("bobot 20%", "bobot setara (1/3)"),
}));

const G12_Q3_ASSESSMENTS = [
  g12Q2Project({
    id: "distanceDriveChallenge",
    number: "01",
    title: "Distance Drive Challenge",
    subtitle: "Jarak, putaran, pola gerak, dan perhitungan area",
    weight: 4,
    jp: 2,
    color: "#73d31d",
    target: "VR Robot menyelesaikan gerak tiga dan enam grid, kembali ke titik awal, serta membentuk lintasan persegi",
    technical: "Jarak, arah, putaran 180 derajat, ukuran grid, total perjalanan, dan perhitungan area digunakan dengan benar",
  }),
  g12Q2Project({
    id: "basketballDrills",
    number: "02",
    title: "Basketball Drills",
    subtitle: "Pola gerak maju-kembali dan loop",
    weight: 4,
    jp: 2,
    color: "#11bfb6",
    target: "VR Robot menjalankan pola maju, kembali, dan urutan satu sampai delapan grid secara konsisten",
    technical: "Drive, turn, repeat atau loop digunakan untuk menghasilkan algoritma yang tepat dan ringkas",
  }),
  g12Q2Project({
    id: "robotSoccer",
    number: "03",
    title: "Robot Soccer",
    subtitle: "Controller, Clawbot, passing, dan scoring",
    weight: 5,
    jp: 2,
    color: "#f0b81b",
    target: "Clawbot dapat mengambil, membawa, mengoper, dan mencetak objek dalam permainan Robot Soccer",
    technical: "Controller, drivetrain, mekanisme pengambil objek, dan strategi pergerakan digunakan dengan aman serta efektif",
  }),
  g12Q2Project({
    id: "buckyBasketball",
    number: "04",
    title: "Bucky Basketball",
    subtitle: "CatapultBot, pengambilan, dan akurasi tembakan",
    weight: 5,
    jp: 2,
    color: "#ef6a54",
    target: "CatapultBot dapat mengambil Buckyball dan menembakkannya ke target dengan hasil yang dapat diulang",
    technical: "Intake, catapult, controller, sudut, jarak, dan kekuatan tembakan diuji serta disesuaikan dengan tepat",
  }),
  g12Q2Project({
    id: "ringLeader",
    number: "05",
    title: "Ring Leader",
    subtitle: "Driver control dan autonomous scoring",
    weight: 6,
    jp: 2,
    color: "#8b6cf0",
    target: "Clawbot mencetak ring pada post yang berbeda menggunakan driver control dan autonomous control",
    technical: "Program autonomous, controller, sensor atau mekanisme, dan strategi skor bekerja sebagai satu sistem",
  }),
  g12Q2Project({
    id: "flowerGarden",
    number: "06",
    title: "VEXcode VR Activity: Flower Garden",
    subtitle: "Loop, variabel, My Block, dan VR Pen",
    weight: 4,
    jp: 2,
    color: "#2f9ee5",
    target: "VR Robot menggambar minimal tiga bunga dengan ukuran dan warna berbeda pada Art Canvas+",
    technical: "Loop, variabel, My Block, pen color, pen width, dan pola geometri digunakan secara efisien",
  }),
  g12Q2Project({
    id: "coralReefCleanup",
    number: "07",
    title: "VEXcode VR Activity: Coral Reef Cleanup",
    subtitle: "Eye Sensor, energi, kecepatan, dan pengumpulan sampah",
    weight: 6,
    jp: 2,
    color: "#e45da9",
    target: "VR Ocean Cleaning Robot mengumpulkan sampah sebanyak mungkin tanpa menabrak terumbu sebelum baterai habis",
    technical: "Eye Sensor, wait until, drive velocity, pergerakan, batas area, dan strategi penggunaan baterai diterapkan tepat",
  }),
  g12Q2Project({
    id: "crashTheCastleVr",
    number: "08",
    title: "VEXcode VR Activity: Crash the Castle",
    subtitle: "Algoritma adaptif, sensor, koordinat, dan timer",
    weight: 6,
    jp: 2,
    color: "#70d6a9",
    target: "VR Robot menjatuhkan seluruh bangunan pada beberapa layout kastel tanpa jatuh dari playground",
    technical: "Distance Sensor, Down Eye, koordinat, deteksi warna, timer, dan algoritma adaptif digunakan dengan benar",
  }),
  {
    id: "platformPlacerSummative",
    number: "09",
    title: "Summative Q3: Platform Placer Competition",
    subtitle: "Clawbot, manipulator, strategi skor, dan kerja tim",
    type: "Sumatif",
    weight: 60,
    jp: 2,
    color: "#c77dff",
    criteria: [
      { id: "robot", label: "Clawbot, drivetrain, dan manipulator berfungsi stabil serta aman selama challenge", max: 20 },
      { id: "control", label: "Strategi kontrol dan pergerakan memungkinkan robot mengambil serta membawa objek secara efektif", max: 20 },
      { id: "scoring", label: "Robot menempatkan ring atau Buckyball pada platform dengan akurat dan menghasilkan skor", max: 20 },
      { id: "iteration", label: "Tim menunjukkan pengujian, pencatatan masalah, perubahan desain, dan peningkatan performa", max: 15 },
      { id: "ownership", label: "Strategi, kontribusi, dan solusi teknis menunjukkan pekerjaan versi siswa dan tim sendiri", max: 15 },
      { id: "documentation", label: "Engineering log, pembagian peran, hasil, dan refleksi ditulis menggunakan kalimat lengkap", max: 10 },
    ],
  },
];

const G12_Q4_ASSESSMENTS = [
  g12Q2Project({
    id: "clearEnclosureWalls",
    number: "01",
    title: "VEXcode VR Activity: Clear the Enclosure Walls",
    subtitle: "Down Eye, Distance Sensor, dan autonomous clearing",
    weight: 5,
    jp: 2,
    color: "#73d31d",
    target: "VR Robot membersihkan sebanyak mungkin dinding enclosure tanpa menabrak kastel atau jatuh ke air",
    technical: "Front Distance Sensor, Down Eye, deteksi objek, batas merah, arah hexagon, dan batas waktu digunakan tepat",
  }),
  g12Q2Project({
    id: "upAndOverPart1",
    number: "02",
    title: "Up and Over - Part 1",
    subtitle: "Desain dasar Clawbot dan pemindahan Buckyball",
    weight: 3,
    jp: 2,
    color: "#11bfb6",
    target: "Clawbot dapat mengambil, mengangkat, membawa, dan melepaskan Buckyball ke sisi lain field",
    technical: "Drivetrain, claw atau manipulator, urutan kontrol, dan batas mekanis digunakan dengan aman",
  }),
  g12Q2Project({
    id: "upAndOverPart2",
    number: "03",
    title: "Up and Over - Part 2",
    subtitle: "Peningkatan mekanisme dan konsistensi kontrol",
    weight: 4,
    jp: 2,
    color: "#f0b81b",
    target: "Robot memindahkan beberapa Buckyball dengan waktu dan tingkat keberhasilan yang lebih baik",
    technical: "Desain manipulator, kecepatan, urutan gerak, driver control, dan hasil pengujian diperbaiki berdasarkan data",
  }),
  g12Q2Project({
    id: "upAndOverPart3",
    number: "04",
    title: "Up and Over - Part 3",
    subtitle: "Up and Over Competition Challenge",
    weight: 5,
    jp: 2,
    color: "#ef6a54",
    target: "Robot menyelesaikan competition challenge dengan strategi skor dan performa yang konsisten",
    technical: "Mekanisme, kontrol, waktu, penempatan objek, pembagian peran, dan strategi pertandingan terintegrasi baik",
  }),
  g12Q2Project({
    id: "diskColorMaze",
    number: "05",
    title: "VEXcode VR Activity: Disk Color Maze",
    subtitle: "Eye Sensor, warna, loop, timer, dan path tracing",
    weight: 5,
    jp: 2,
    color: "#8b6cf0",
    target: "VR Robot mencapai finish dan kembali ke start dengan membaca warna disk atau lantai",
    technical: "Front Eye, Down Eye, forever loop, kondisi warna, timer, turn, dan VR Pen digunakan tepat",
  }),
  g12Q2Project({
    id: "castleCrasherPart1",
    number: "06",
    title: "Castle Crasher - Part 1",
    subtitle: "Optical dan Distance Sensor dasar",
    weight: 3,
    jp: 2,
    color: "#2f9ee5",
    target: "BaseBot menemukan, mendekati, dan menjatuhkan target kastel menggunakan sensor",
    technical: "Optical Sensor, Distance Sensor, drivetrain, threshold, dan urutan pencarian digunakan dengan benar",
  }),
  g12Q2Project({
    id: "castleCrasherPart2",
    number: "07",
    title: "Castle Crasher - Part 2",
    subtitle: "Navigasi, sensor, dan efisiensi autonomous",
    weight: 4,
    jp: 2,
    color: "#e45da9",
    target: "Robot membersihkan lebih banyak target dengan navigasi dan akurasi sensor yang meningkat",
    technical: "Kondisi, loop, pembacaan sensor, koreksi arah, dan urutan autonomous disempurnakan dari hasil uji",
  }),
  g12Q2Project({
    id: "castleCrasherPart3",
    number: "08",
    title: "Castle Crasher - Part 3",
    subtitle: "Castle Crasher Competition Challenge",
    weight: 5,
    jp: 2,
    color: "#70d6a9",
    target: "Robot menyelesaikan competition challenge dengan skor, waktu, dan konsistensi terbaik",
    technical: "Sensor fusion, autonomous flow, optimasi jalur, recovery, dan strategi kompetisi terintegrasi baik",
  }),
  g12Q2Project({
    id: "encodedMessage",
    number: "09",
    title: "VEXcode VR Activity: Encoded Message",
    subtitle: "Sensor warna, list, binary, decimal, dan ASCII",
    weight: 6,
    jp: 2,
    color: "#f49d37",
    target: "VR Robot membaca seluruh kolom warna dan menampilkan binary, decimal, serta pesan ASCII yang benar",
    technical: "Down Eye Sensor, loop, list atau array, bit, byte, konversi binary-decimal, dan ASCII digunakan tepat",
  }),
  {
    id: "mazeSolverSummative",
    number: "10",
    title: "Summative Q4: Autonomous Maze Solver",
    subtitle: "Multi-sensor navigation dari berbagai titik awal",
    type: "Sumatif",
    weight: 60,
    jp: 2,
    color: "#4cc9f0",
    criteria: [
      { id: "navigation", label: "VR Robot mencapai red square tanpa menabrak dinding dari titik awal yang ditentukan", max: 30 },
      { id: "sensors", label: "Front, Left, Right Distance Sensor dan Down Eye digunakan sesuai kebutuhan navigasi", max: 20 },
      { id: "adaptability", label: "Algoritma dapat bekerja dari beberapa titik awal tanpa modifikasi program", max: 15 },
      { id: "logic", label: "Loop, kondisi, workflow, wall-following, dan keputusan arah tersusun efisien serta stabil", max: 15 },
      { id: "testing", label: "Bukti pengujian menunjukkan waktu, kegagalan, perbaikan, dan peningkatan performa", max: 10 },
      { id: "ownership", label: "Kode, strategi, penjelasan, dan engineering log merupakan versi siswa serta ditulis dengan kalimat lengkap", max: 10 },
    ],
  },
];

const DC_COURSES = {
  1: {
    id: "technologyAndMe",
    grade: 9,
    quarter: 1,
    title: "Assessment Technology and Me",
    shortTitle: "Technology and Me",
    description: "Digital Citizenship · Lima komponen penilaian, masing-masing berbobot 20%.",
    assessments: G9_Q1_ASSESSMENTS,
    finalQuiz: DC_Q1_FINAL_QUIZ,
  },
  2: {
    id: "codeYourOwnWorldVr",
        grade: 9,
        quarter: 2,
        title: "Code Your Own World with VR",
        shortTitle: "Code Your Own World with VR",
        description: "Construct a VR World · Formatif 40% dan sumatif 60%.",
        assessments: DC_Q2_ASSESSMENTS_WITH_PLANNING,
        finalQuiz: null,
        gradebookSummativeMode: "overall",
      },
  3: {
    id: "buildSenseCompeteVexIq",
    grade: 9,
    quarter: 3,
    title: "Build, Sense, and Compete with VEX IQ",
    shortTitle: "VEX IQ Team Freeze Tag",
    description: "VEX IQ Robotics · Formatif 40% dan sumatif 60%.",
    assessments: DC_Q3_ASSESSMENTS_WITH_PLANNING,
    finalQuiz: null,
  },
  4: {
    id: "senseDecideDeliverVexIq",
    grade: 9,
    quarter: 4,
    title: "Sense, Decide, and Deliver with VEX IQ",
    shortTitle: "Smart Warehouse Clawbot",
    description: "Advanced VEX IQ Robotics · Formatif 40% dan sumatif 60%.",
    assessments: DC_Q4_ASSESSMENTS_WITH_PLANNING,
    finalQuiz: null,
  },
};

const G7_COURSES = {
  1: {
    id: "digitalCitizenshipGrade7",
    grade: 7,
    quarter: 1,
    title: "Assessment Digital Citizenship",
    shortTitle: "Digital Citizenship",
    description:
      "Grade 7 | Q1 | Lima komponen penilaian, masing-masing berbobot 20%, dan nilai overall otomatis masuk ke Sumatif.",
    gradebookSummativeMode: "overall",
    assessments: G7_Q1_ASSESSMENTS,
    finalQuiz: DC_Q1_FINAL_QUIZ,
  },
};

const G8_COURSES = {
  1: {
    id: "digitalCitizenshipFoundations",
    grade: 8,
    quarter: 1,
    title: "Digital Citizenship Foundations",
    shortTitle: "Digital Citizenship",
    description:
      "Grade 8 | Q1 | Lima komponen Digital Citizenship, masing-masing berbobot 20%, dan nilai overall otomatis masuk ke Sumatif.",
    gradebookSummativeMode: "overall",
    assessments: G8_Q1_ASSESSMENTS,
    finalQuiz: G8_Q1_FINAL_QUIZ,
  },
};

const G10_Q2_ASSESSMENTS = [
  {
    id: "techFuture",
    number: "01",
    title: "Technology of the Future",
    subtitle: "Explore Build Your Tech Startup + proyek Technology of the Future",
    type: "Formatif",
    weight: 20,
    color: "#73d31d",
    groups: [
      { id: "steps", label: "A. Ketuntasan steps BSD", max: 40, completeAll: true },
      { id: "product", label: "B. Hasil proyek", max: 60 },
    ],
    criteria: [
      { id: "stepsExplore", group: "steps", label: "Steps BSD Explore Build Your Tech Startup selesai (7 steps)", max: 10 },
      { id: "stepsProject", group: "steps", label: "Steps BSD Technology of the Future selesai (16 steps)", max: 30 },
      { id: "titleImage", group: "product", label: "Judul teknologi dan gambar pendukung", max: 15 },
      { id: "description", group: "product", label: "Deskripsi teknologi ditulis dengan kalimat sendiri", max: 15 },
      { id: "uses", group: "product", label: "Kegunaan teknologi di masa depan dijelaskan", max: 15 },
      { id: "links", group: "product", label: "Tiga link contoh nyata yang berfungsi", max: 15 },
    ],
  },
  {
    id: "businessBrainstorm",
    number: "02",
    title: "Business Brainstorm",
    subtitle: "Ide startup: masalah, keunikan, prototipe, dan pengujian",
    type: "Formatif",
    weight: 20,
    color: "#11bfb6",
    groups: [
      { id: "steps", label: "A. Ketuntasan steps BSD", max: 40, completeAll: true },
      { id: "product", label: "B. Hasil proyek", max: 60 },
    ],
    criteria: [
      { id: "stepsProject", group: "steps", label: "Steps BSD Business Brainstorm selesai (10 steps)", max: 40 },
      { id: "titleImage", group: "product", label: "Nama startup dan gambar", max: 10 },
      { id: "problem", group: "product", label: "Masalah yang diselesaikan startup jelas", max: 15 },
      { id: "ideas", group: "product", label: "Ide solusi dan keunikan startup", max: 15 },
      { id: "prototype", group: "product", label: "Rencana prototipe", max: 10 },
      { id: "testing", group: "product", label: "Cara menguji ide startup", max: 10 },
    ],
  },
  {
    id: "businessBranding",
    number: "03",
    title: "Business Branding",
    subtitle: "Misi/slogan, logo, dan tema warna brand",
    type: "Formatif",
    weight: 20,
    color: "#f0b81b",
    groups: [
      { id: "steps", label: "A. Ketuntasan steps BSD", max: 40, completeAll: true },
      { id: "product", label: "B. Hasil proyek", max: 60 },
    ],
    criteria: [
      { id: "stepsProject", group: "steps", label: "Steps BSD Business Branding selesai (10 steps)", max: 40 },
      { id: "mission", group: "product", label: "Misi brand atau slogan sesuai startup", max: 20 },
      { id: "logo", group: "product", label: "Logo startup buatan sendiri", max: 20 },
      { id: "colorTheme", group: "product", label: "Tema warna brand dipilih dan diterapkan", max: 20 },
    ],
  },
  {
    id: "businessWebsite",
    number: "04",
    title: "Business Website",
    subtitle: "Planning Document + Multi-Page Website (Home, About Us, What We Do, Contact) + penjelasan kode",
    type: "Formatif",
    weight: 20,
    color: "#4cc9f0",
    groups: [
      { id: "planning", label: "A. Kelengkapan Planning Document", max: 30, completeAll: true },
      { id: "steps", label: "B. Ketuntasan steps BSD", max: 30, completeAll: true },
      { id: "product", label: "C. Hasil website", max: 30 },
      { id: "explain", label: "D. Penjelasan kode", max: 10 },
    ],
    criteria: [
      { id: "planHome", group: "planning", label: "Planning HOME lengkap: nama organisasi, deskripsi banner, slogan, body text 3-4 kalimat, gambar", max: 8 },
      { id: "planAbout", group: "planning", label: "Planning ABOUT US lengkap: banner, slogan, misi dan nilai, masalah yang diselesaikan", max: 8 },
      { id: "planWhatWeDo", group: "planning", label: "Planning WHAT WE DO lengkap: banner, slogan, dua paragraf layanan, dua gambar", max: 8 },
      { id: "planContact", group: "planning", label: "Planning CONTACT US lengkap: banner, slogan, email, telepon, alamat", max: 6 },
      { id: "stepsProject", group: "steps", label: "Steps BSD Multi-Page Website selesai (31 steps)", max: 30 },
      { id: "pages", group: "product", label: "Empat halaman (Home, About Us, What We Do, Contact) terhubung lewat navigasi", max: 12 },
      { id: "content", group: "product", label: "Isi website sesuai planning dan menggambarkan startup", max: 10 },
      { id: "branding", group: "product", label: "Logo, slogan, dan tema warna brand dipakai konsisten", max: 8 },
      { id: "codeExplain", group: "explain", label: "Saat ditanya guru, siswa menjelaskan satu bagian kode website-nya dengan benar (apa fungsinya dan cara kerjanya)", max: 10 },
    ],
  },
  {
    id: "businessAdvertising",
    number: "05",
    title: "Business Advertising",
    subtitle: "Blog Planning Document + Blog promosi startup + penjelasan kode",
    type: "Formatif",
    weight: 20,
    color: "#c77dff",
    groups: [
      { id: "planning", label: "A. Kelengkapan Planning Document", max: 30, completeAll: true },
      { id: "steps", label: "B. Ketuntasan steps BSD", max: 30, completeAll: true },
      { id: "product", label: "C. Hasil blog", max: 30 },
      { id: "explain", label: "D. Penjelasan kode", max: 10 },
    ],
    criteria: [
      { id: "planName", group: "planning", label: "Planning: nama blog", max: 6 },
      { id: "planPost1", group: "planning", label: "Planning post terbaru lengkap: judul, tanggal, dua paragraf 3-4 kalimat, deskripsi dua gambar", max: 12 },
      { id: "planPost2", group: "planning", label: "Planning post kedua lengkap: judul, tanggal, dua paragraf 3-4 kalimat, deskripsi dua gambar", max: 12 },
      { id: "stepsProject", group: "steps", label: "Steps BSD Blog selesai (21 steps)", max: 30 },
      { id: "posts", group: "product", label: "Dua post blog, masing-masing dua paragraf serta dua gambar dan caption", max: 15 },
      { id: "structure", group: "product", label: "Nama blog dan logo bisnis tampil; post terbaru di atas; link Back to top berfungsi", max: 8 },
      { id: "promotion", group: "product", label: "Isi blog mempromosikan startup dan sesuai brand", max: 7 },
      { id: "codeExplain", group: "explain", label: "Saat ditanya guru, siswa menjelaskan satu bagian kode blog-nya dengan benar (apa fungsinya dan cara kerjanya)", max: 10 },
    ],
  },
];

const G10_COURSES = {
  2: {
    id: "buildTechStartup",
    grade: 10,
    quarter: 2,
    title: "Assessment Build Your Tech Startup",
    shortTitle: "Build Your Tech Startup",
    description: "Kelas 10 | Q2 | Lima proyek BSD sampai Business Advertising, masing-masing 20% (F1-F5): steps BSD + hasil proyek; Website dan Blog juga menilai kelengkapan Planning Document.",
    assessments: G10_Q2_ASSESSMENTS,
    finalQuiz: null,
    // Buku nilai mengikuti rubrik: Sumatif = kartu Nilai akhir (1 desimal) begitu ada skor;
    // F hanya untuk proyek yang sudah bernilai (presentasi yang belum dinilai tetap kosong).
    gradebookSummativeMode: "overall",
    gradebookSummativeDecimals: 1,
    gradebookScoredFormativeOnly: true,
  },
};

const G11_COURSES = {
  1: {
    id: "codePythonAiQ1",
    grade: 11,
    quarter: 1,
    title: "Assessment Code and Python Projects",
    shortTitle: "Code and Python",
    description:
      "Grade 11 | Q1 | Formatif 40%, proyek sumatif 45%, dan Python 101 Multiple-Choice Assessment 15% | nilai overall otomatis masuk ke gradebook.",
    gradebookSummativeMode: "overall",
    assessments: G11_Q1_ASSESSMENTS,
    finalQuiz: G11_Q1_FINAL_QUIZ,
  },
  2: {
    id: "codeFutureAiQ2",
    grade: 11,
    quarter: 2,
    title: "Assessment Code the Future with AI",
    shortTitle: "Code the Future with AI",
    description:
      "Grade 11 | Q2 | Seluruh aktivitas setelah Project 4 | tiga nilai formatif masuk ke gradebook.",
    assessments: G11_Q2_ASSESSMENTS,
    finalQuiz: null,
  },
};

const G12_COURSES = {
  1: {
    id: "web3BlockchainNft",
    grade: 12,
    quarter: 1,
    title: "Assessment Web3, Blockchain, and NFT",
    shortTitle: "Web3, Blockchain, and NFT",
    description: "Kelas 12 | Q1 | 13 proyek formatif, tiga nilai Formatif, dan Sumatif otomatis dari lima tugas inti.",
    weightedFormativeGroups: true,
    summativeAssessmentIds: G12_Q1_SUMMATIVE_ASSESSMENT_IDS,
    assessments: G12_Q1_ASSESSMENTS,
    finalQuiz: null,
  },
  2: {
    id: "buildEcommerceWebsite",
    grade: 12,
    quarter: 2,
    title: "Assessment Build an E-Commerce Website",
    shortTitle: "Build an E-Commerce Website",
    description: "Kelas 12 | Q2 | Assignment 1 (F1), Assignment 2 (F2), dan penyelesaian course BSD (F3), masing-masing berbobot setara 1/3. Nilai Sumatif dihitung otomatis dari rata-rata ketiganya, tanpa tugas sumatif tambahan.",
    weightedFormativeGroups: true,
    summativeAssessmentIds: G12_Q2_ASSESSMENTS.map((assessment) => assessment.id),
    retiredAssessmentIds: ["summativeMiniWebApp"],
    bsdUnderstandingWeight: 0.2,
    assessments: G12_Q2_ASSESSMENTS,
    finalQuiz: null,
  },
  3: {
    id: "robotControlCompetition",
    grade: 12,
    quarter: 3,
    title: "Assessment Robot Control and Competition",
    shortTitle: "Robot Control and Competition",
    description: "Kelas 12 | 18 JP | 9 pertemuan | 8 proyek formatif 40% dan sumatif 60%.",
    assessments: G12_Q3_ASSESSMENTS,
    finalQuiz: null,
  },
  4: {
    id: "autonomousSensorsData",
    grade: 12,
    quarter: 4,
    title: "Assessment Autonomous Sensors and Data",
    shortTitle: "Autonomous Sensors and Data",
    description: "Kelas 12 | 20 JP | 10 pertemuan | 9 proyek formatif 40% dan sumatif 60%.",
    assessments: G12_Q4_ASSESSMENTS,
    finalQuiz: null,
  },
};

const DC_COURSES_BY_GRADE = {
  7: G7_COURSES,
  8: G8_COURSES,
  9: DC_COURSES,
  10: G10_COURSES,
  11: G11_COURSES,
  12: G12_COURSES,
};

// Alias lama dipertahankan agar data dan kode Q1 tetap kompatibel.
const DC_ASSESSMENTS = G9_Q1_ASSESSMENTS;
const DC_FINAL_QUIZ = DC_Q1_FINAL_QUIZ;

function dcGetCourseConfig(quarter, grade = 9) {
  return DC_COURSES_BY_GRADE[Number(grade)]?.[Number(quarter)] || null;
}

function dcGetAssessmentItems(quarter, grade = 9) {
  const course = dcGetCourseConfig(quarter, grade);
  if (!course) return [];
  return course.finalQuiz
    ? [...course.assessments, course.finalQuiz]
    : [...course.assessments];
}

function dcGetCourseWeightTotals(course) {
  const totals = { formative: 0, summative: 0 };
  (course?.assessments || []).forEach((assessment) => {
    const bucket = assessment.type === "Formatif" ? "formative" : "summative";
    totals[bucket] += Number(assessment.weight || 0);
  });
  totals.summative += Number(course?.finalQuiz?.weight || 0);
  return {
    formative: Number(totals.formative.toFixed(2)),
    summative: Number(totals.summative.toFixed(2)),
  };
}

function dcFormatCourseWeight(value) {
  const number = Number(value || 0);
  return Number.isInteger(number) ? String(number) : dcFormatOneDecimal(number);
}

function dcDescribeCourseWeights(course) {
  const totals = dcGetCourseWeightTotals(course);
  return [
    totals.formative ? `Formatif ${dcFormatCourseWeight(totals.formative)}%` : "",
    totals.summative ? `Sumatif ${dcFormatCourseWeight(totals.summative)}%` : "",
  ]
    .filter(Boolean)
    .join(" · ");
}
function dcClampScore(value, maximum) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 0;
  return Math.min(maximum, Math.max(0, number));
}

function dcFormatOneDecimal(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "0.0";
  return (Math.round((number + Number.EPSILON) * 10) / 10).toFixed(1);
}

function dcCreateEmptyDraft(quarter = 1, grade = 9, courseOverride = null) {
  const course = courseOverride || dcGetCourseConfig(quarter, grade);
  const rubricScores = {};
  (course?.assessments || []).forEach((assessment) => {
    rubricScores[assessment.id] = {
      criteria: Object.fromEntries(
        assessment.criteria.map((criterion) => [criterion.id, 0]),
      ),
      note: "",
    };
  });
  return {
    rubricScores,
    quizAnswers: course?.finalQuiz ? Array(25).fill(false) : [],
    quizNote: "",
  };
}

function dcDraftFromStored(stored, quarter = 1, grade = 9, courseOverride = null) {
  const course = courseOverride || dcGetCourseConfig(quarter, grade);
  const draft = dcCreateEmptyDraft(quarter, grade, course);
  if (!course || !stored || typeof stored !== "object") return draft;

  course.assessments.forEach((assessment) => {
    const savedAssessment = stored.rubricScores?.[assessment.id] || {};
    assessment.criteria.forEach((criterion) => {
      draft.rubricScores[assessment.id].criteria[criterion.id] = dcClampScore(
        savedAssessment.criteria?.[criterion.id],
        criterion.max,
      );
    });
    draft.rubricScores[assessment.id].note = String(savedAssessment.note || "");
  });

  if (course.finalQuiz && Array.isArray(stored.quizAnswers)) {
    draft.quizAnswers = Array.from(
      { length: 25 },
      (_, index) => stored.quizAnswers[index] === true,
    );
  }
  if (course.retiredAssessmentIds?.length) {
    draft.retiredAssessments = JSON.parse(JSON.stringify(stored.retiredAssessments || {}));
    for (const id of course.retiredAssessmentIds) {
      if (!stored.rubricScores?.[id]) continue;
      draft.retiredAssessments[id] = JSON.parse(JSON.stringify({
        rubricScore: stored.rubricScores[id],
        rawScore: stored.rawScores?.[id] ?? null,
        contribution: stored.contributions?.[id] ?? null,
      }));
    }
  }
  if (course.bsdUnderstandingWeight && stored.courseId === course.id && stored.bsdUnderstanding) {
    draft.bsdUnderstanding = JSON.parse(JSON.stringify(stored.bsdUnderstanding));
  }
  draft.quizNote = String(stored.quizNote || "");
  return draft;
}

// Each of the five BSD quizzes contributes equally within the quiz score.
const G12_BSD_QUIZ_LENGTHS = Object.freeze({css:4, mediaQueries:2, bootstrap:3, javascript:6, database:2});
function dcG12BsdQuizAverage(results) {
  const quizzes = Object.entries(G12_BSD_QUIZ_LENGTHS);
  let total = 0;
  for (const [id, count] of quizzes) {
    const result = results?.[id];
    if (result?.status !== "completed" || result.total !== count ||
        !Number.isInteger(result.correct) || result.correct < 0 || result.correct > count) return null;
    total += result.correct / count;
  }
  return total * 100 / quizzes.length;
}

function dcCalculateSummary(draft, quarter = 1, grade = 9, courseOverride = null) {
  const course = courseOverride || dcGetCourseConfig(quarter, grade);
  const rawScores = {};
  const contributions = {};
  let formative = 0;
  let summative = 0;

  if (!course) {
    return { rawScores, contributions, quizCorrect: 0, formative: 0, summative: 0, finalScore: 0 };
  }

  course.assessments.forEach((assessment) => {
    const assessmentDraft = draft.rubricScores?.[assessment.id] || {};
    const rawBeforePolicy = assessment.criteria.reduce(
      (total, criterion) =>
        total + dcClampScore(assessmentDraft.criteria?.[criterion.id], criterion.max),
      0,
    );
    const bonusScore = assessment.bonusCriterionId
      ? dcClampScore(
          assessmentDraft.criteria?.[assessment.bonusCriterionId],
          assessment.criteria.find(
            (criterion) => criterion.id === assessment.bonusCriterionId,
          )?.max || 0,
        )
      : 0;
    const scoreCap = Number(assessment.scoreCapWithoutBonus);
    let raw =
      Number.isFinite(scoreCap) && bonusScore === 0
        ? Math.min(rawBeforePolicy, scoreCap)
        : rawBeforePolicy;
    if (course.bsdUnderstandingWeight && assessment.id === "courseCompletion") {
      const quizAverage = dcG12BsdQuizAverage(draft.bsdUnderstanding);
      if (quizAverage !== null) {
        const w = course.bsdUnderstandingWeight;
        raw = Number((raw * (1 - w) + quizAverage * w).toFixed(2));
      }
    }
    const contribution = (raw * assessment.weight) / 100;
    rawScores[assessment.id] = raw;
    contributions[assessment.id] = contribution;
    if (assessment.type === "Formatif") formative += contribution;
    else summative += contribution;
  });

  let quizCorrect = 0;
  if (course.finalQuiz) {
    quizCorrect = Array.isArray(draft.quizAnswers)
      ? draft.quizAnswers.filter(Boolean).length
      : 0;
    const quizRaw = quizCorrect * 4;
    const quizContribution = (quizRaw * course.finalQuiz.weight) / 100;
    rawScores[course.finalQuiz.id] = quizRaw;
    contributions[course.finalQuiz.id] = quizContribution;
    summative += quizContribution;
  }

  return {
    rawScores,
    contributions,
    quizCorrect,
    formative: Number(formative.toFixed(2)),
    summative: Number(summative.toFixed(2)),
    finalScore: Number((formative + summative).toFixed(2)),
  };
}

function dcBuildStoredRecord(draft, quarter, updatedBy, grade = 9) {
  const course = dcGetCourseConfig(quarter, grade);
  const summary = dcCalculateSummary(draft, quarter, grade);
  const record = {
    period: `Q${quarter}`,
    grade: Number(grade),
    courseId: course?.id || "",
    courseTitle: course?.title || "",
    rubricScores: draft.rubricScores,
    rawScores: summary.rawScores,
    contributions: summary.contributions,
    formativeScore: summary.formative,
    summativeScore: summary.summative,
    overallScore: summary.finalScore,
    finalScore: summary.finalScore,
    updatedAt: Date.now(),
    updatedBy: String(updatedBy || ""),
  };
  if (course?.bsdUnderstandingWeight && draft.bsdUnderstanding) {
    record.bsdUnderstanding = JSON.parse(JSON.stringify(draft.bsdUnderstanding));
  }
  if (course?.retiredAssessmentIds?.length && draft.retiredAssessments) {
    record.retiredAssessments = JSON.parse(JSON.stringify(draft.retiredAssessments));
  }
  if (course?.finalQuiz) {
    record.quizAnswers = draft.quizAnswers;
    record.quizNote = draft.quizNote;
    record.quizCorrect = summary.quizCorrect;
  }
  return record;
}

function dcGetFormativeAssessments(quarter, grade = 9) {
  const course = dcGetCourseConfig(quarter, grade);
  return (
    course?.assessments?.filter(
      (assessment) => assessment.type === "Formatif",
    ) || []
  );
}

function dcGroupSequentialAssessments(assessments, maximumGroups = 3) {
  const items = Array.isArray(assessments) ? assessments : [];
  const groupCount = Math.min(
    Math.max(1, Number(maximumGroups) || 1),
    items.length,
  );
  if (!groupCount) return [];
  const baseSize = Math.floor(items.length / groupCount);
  const remainder = items.length % groupCount;
  let cursor = 0;
  return Array.from({ length: groupCount }, (_, index) => {
    const size = baseSize + (index < remainder ? 1 : 0);
    const group = items.slice(cursor, cursor + size);
    cursor += size;
    return group;
  });
}

function dcGetFormativeAssessmentCount(quarter, grade = 9) {
  return dcGetFormativeAssessments(quarter, grade).length;
}

function dcUsesGroupedFormativeGradebook(grade) {
  return [11, 12].includes(Number(grade));
}

function dcGetFormativeGradebookFieldCount(quarter, grade = 9) {
  const assessmentCount = dcGetFormativeAssessmentCount(quarter, grade);
  return dcUsesGroupedFormativeGradebook(grade)
    ? Math.min(3, assessmentCount)
    : assessmentCount;
}

function dcAssessmentHasScore(record, assessment) {
  const saved = record?.rubricScores?.[assessment.id]?.criteria || {};
  return assessment.criteria.some((criterion) => Number(saved[criterion.id] || 0) > 0);
}

// Untuk course dengan gradebookScoredFormativeOnly: kolom F yang sudah berisi nilai dan
// rubrik proyeknya tidak berubah pada penyimpanan ini tidak ditimpa (menjaga potongan
// telat dan nilai ketetapan guru). Proyek yang rubriknya diubah mengikuti rubrik.
function dcKeepUnchangedFormativeFields(fields, previousRecord, nextRecord, student, quarter, grade) {
  const course = dcGetCourseConfig(quarter, grade);
  if (!course?.gradebookScoredFormativeOnly || !fields) return fields;
  const snapshot = (record, assessment) =>
    JSON.stringify(
      assessment.criteria.map((criterion) =>
        Number(record?.rubricScores?.[assessment.id]?.criteria?.[criterion.id] || 0),
      ),
    );
  course.assessments
    .filter((assessment) => assessment.type === "Formatif")
    .forEach((assessment, index) => {
      const field = `q${Number(quarter)}_f${index + 1}`;
      if (!Object.prototype.hasOwnProperty.call(fields, field)) return;
      const current = student?.[field];
      const hasValue =
        current !== "" && current !== null && current !== undefined && Number.isFinite(Number(current));
      if (hasValue && snapshot(previousRecord, assessment) === snapshot(nextRecord, assessment)) {
        delete fields[field];
      }
    });
  return fields;
}

function dcBuildFormativeGradebookFields(
  storedRecord,
  quarter,
  grade = 9,
) {
  const course = typeof dcGetRecordCourse === "function" ? dcGetRecordCourse(storedRecord, quarter, grade) : dcGetCourseConfig(quarter, grade);
  if (!course || !storedRecord || typeof storedRecord !== "object") return {};
  if (course.bsdUnderstandingWeight && storedRecord.courseId && storedRecord.courseId !== course.id) return {};

  const recalculatedSummary = dcCalculateSummary(
    dcDraftFromStored(storedRecord, quarter, grade, course),
    quarter,
    grade,
    course,
  );
  const rawScores =
    storedRecord.rawScores && typeof storedRecord.rawScores === "object"
      ? storedRecord.rawScores
      : {};
  const fields = {};

  const formativeAssessments = course.assessments.filter(a => a.type === "Formatif");
  const groupedAssessments =
    dcUsesGroupedFormativeGradebook(grade)
      ? dcGroupSequentialAssessments(formativeAssessments, 3)
      : formativeAssessments.map((assessment) => [assessment]);

  groupedAssessments.forEach((assessmentGroup, index) => {
    if (
      course.gradebookScoredFormativeOnly &&
      !assessmentGroup.some((assessment) => dcAssessmentHasScore(storedRecord, assessment))
    ) {
      return;
    }
    const groupTotals = assessmentGroup.reduce(
      (totals, assessment) => {
        const useQuiz = course.bsdUnderstandingWeight && assessment.id === "courseCompletion" &&
          storedRecord.courseId === course.id && dcG12BsdQuizAverage(storedRecord.bsdUnderstanding) !== null;
        const savedRaw = useQuiz ? recalculatedSummary.rawScores[assessment.id] : rawScores[assessment.id];
        const score = dcClampScore(
          Number.isFinite(Number(savedRaw))
            ? Number(savedRaw)
            : recalculatedSummary.rawScores[assessment.id],
          100,
        );
        const weight = Number(assessment.weight || 0);
        totals.unweighted += score;
        totals.weighted += score * weight;
        totals.weight += weight;
        return totals;
      },
      { unweighted: 0, weighted: 0, weight: 0 },
    );
    const average =
      course.weightedFormativeGroups && groupTotals.weight
        ? groupTotals.weighted / groupTotals.weight
        : groupTotals.unweighted / assessmentGroup.length;
    fields[`q${Number(quarter)}_f${index + 1}`] = Number(
      average.toFixed(2),
    );
  });

  return fields;
}

function dcGetStoredOverallScore(storedRecord) {
  if (!storedRecord || typeof storedRecord !== "object") return null;

  const candidateFields = ["overallScore", "finalScore", "overall"];
  for (const field of candidateFields) {
    const value = storedRecord[field];
    if (value === "" || value === null || value === undefined) continue;
    const numericValue = Number(value);
    if (Number.isFinite(numericValue)) {
      return Number(dcClampScore(numericValue, 100).toFixed(2));
    }
  }

  return null;
}

function dcBuildSummativeGradebookField(
  storedRecord,
  quarter,
  grade = 9,
) {
  const normalizedGrade = Number(grade);
  const normalizedQuarter = Number(quarter);
  if (!storedRecord || typeof storedRecord !== "object") {
    return {};
  }

  const course = (typeof dcGetRecordCourse === "function" ? dcGetRecordCourse(storedRecord, normalizedQuarter, normalizedGrade) : dcGetCourseConfig(normalizedQuarter, normalizedGrade));
  if (!course) return {};
  if (course.bsdUnderstandingWeight && storedRecord.courseId && storedRecord.courseId !== course.id) return {};

  if (course.gradebookSummativeMode === "overall") {
    const storedOverallScore = dcGetStoredOverallScore(storedRecord);
    const hasAssessmentEvidence = course.assessments.some((assessment) => {
      const savedAssessment = storedRecord.rubricScores?.[assessment.id] || {};
      return (
        assessment.criteria.some(
          (criterion) =>
            Number(savedAssessment.criteria?.[criterion.id] || 0) > 0,
        ) || String(savedAssessment.note || "").trim()
      );
    });
    const hasStoredEvidence =
      Object.values(storedRecord.rawScores || {}).some(
        (score) => Number(score || 0) > 0,
      ) || storedOverallScore !== null;
    if (!hasAssessmentEvidence && !hasStoredEvidence) return {};
    if (course.gradebookScoredFormativeOnly && !hasAssessmentEvidence) return {};

    const summary = dcCalculateSummary(
      dcDraftFromStored(storedRecord, normalizedQuarter, normalizedGrade, course),
      normalizedQuarter,
      normalizedGrade,
    );
    const recalculatedOverallScore = Number(summary.finalScore);
    const overallScore = hasAssessmentEvidence
      ? recalculatedOverallScore
      : storedOverallScore;
    if (!Number.isFinite(overallScore)) return {};
    return {
      [`q${normalizedQuarter}_sumatif`]:
        course.gradebookSummativeDecimals === 1
          ? Number(dcFormatOneDecimal(dcClampScore(overallScore, 100)))
          : Number(dcClampScore(overallScore, 100).toFixed(2)),
    };
  }

  if (normalizedGrade !== 12) return {};

  const weightTotals = dcGetCourseWeightTotals(course);

  const derivedSummativeIds = Array.isArray(course.summativeAssessmentIds)
    ? new Set(course.summativeAssessmentIds)
    : null;
  const summativeAssessments = derivedSummativeIds
    ? course.assessments.filter((assessment) =>
        derivedSummativeIds.has(assessment.id),
      )
    : course.assessments.filter(
        (assessment) => assessment.type === "Sumatif",
      );
  if (
    !summativeAssessments.length ||
    (!derivedSummativeIds && weightTotals.summative <= 0)
  ) {
    return {};
  }

  const hasRubricEvidence = summativeAssessments.some((assessment) => {
    const savedAssessment = storedRecord.rubricScores?.[assessment.id] || {};
    const hasCriterionScore = assessment.criteria.some(
      (criterion) =>
        Number(savedAssessment.criteria?.[criterion.id] || 0) > 0,
    );
    return hasCriterionScore || String(savedAssessment.note || "").trim();
  });
  const hasStoredRawEvidence = summativeAssessments.some(
    (assessment) => Number(storedRecord.rawScores?.[assessment.id] || 0) > 0,
  );
  const hasQuizEvidence = Boolean(
    course.finalQuiz &&
      ((Array.isArray(storedRecord.quizAnswers) &&
        storedRecord.quizAnswers.some(Boolean)) ||
        String(storedRecord.quizNote || "").trim()),
  );
  const hasStoredSummary = Number(storedRecord.summativeScore || 0) > 0;
  if (
    !hasRubricEvidence &&
    !hasStoredRawEvidence &&
    !hasQuizEvidence &&
    !hasStoredSummary
  ) {
    return {};
  }

  const recalculatedSummary = dcCalculateSummary(
    dcDraftFromStored(storedRecord, normalizedQuarter, normalizedGrade),
    normalizedQuarter,
    normalizedGrade,
    course,
  );

  if (derivedSummativeIds) {
    const totals = summativeAssessments.reduce(
      (result, assessment) => {
        const useQuiz = course.bsdUnderstandingWeight && assessment.id === "courseCompletion" &&
          storedRecord.courseId === course.id && dcG12BsdQuizAverage(storedRecord.bsdUnderstanding) !== null;
        const storedRaw = Number(useQuiz ? recalculatedSummary.rawScores[assessment.id] : storedRecord.rawScores?.[assessment.id]);
        const rawScore = Number.isFinite(storedRaw)
          ? dcClampScore(storedRaw, 100)
          : dcClampScore(
              recalculatedSummary.rawScores[assessment.id] || 0,
              100,
            );
        const weight = Number(assessment.weight || 0);
        result.score += rawScore * weight;
        result.weight += weight;
        return result;
      },
      { score: 0, weight: 0 },
    );
    if (!totals.weight) return {};
    return {
      [`q${normalizedQuarter}_sumatif`]: Number(
        (totals.score / totals.weight).toFixed(2),
      ),
    };
  }

  const summativeContribution =
    hasRubricEvidence || hasQuizEvidence
      ? recalculatedSummary.summative
      : Number(storedRecord.summativeScore || 0);
  const gradebookScore = dcClampScore(
    (summativeContribution / weightTotals.summative) * 100,
    100,
  );

  return {
    [`q${normalizedQuarter}_sumatif`]: Number(gradebookScore.toFixed(2)),
  };
}

function dcBuildGradebookFields(storedRecord, quarter, grade = 9) {
  const normalizedQuarter = Number(quarter);
  const normalizedGrade = Number(grade);
  const fields = dcBuildFormativeGradebookFields(
    storedRecord,
    normalizedQuarter,
    normalizedGrade,
  );
  Object.assign(
    fields,
    dcBuildSummativeGradebookField(
      storedRecord,
      normalizedQuarter,
      normalizedGrade,
    ),
  );

  // Grade 9 Q1 uses the calculated final assessment score in the Sumatif
  // gradebook column, across all five equally weighted components.
  if (normalizedGrade === 9 && normalizedQuarter === 1 && storedRecord) {
    const draft = dcDraftFromStored(
      storedRecord,
      normalizedQuarter,
      normalizedGrade,
    );
    const summary = dcCalculateSummary(
      draft,
      normalizedQuarter,
      normalizedGrade,
    );
    fields.q1_sumatif = summary.finalScore;
  }

  return fields;
}

function dcScoreStatus(score, kkm) {
  if (!Number.isFinite(Number(score))) return "Belum dinilai";
  return Number(score) >= Number(kkm || 0) ? "Tuntas" : "Perlu tindak lanjut";
}

function dcIsGradeNine(className) {
  return dcGetGradeLevel(className) === 9;
}

function dcGetGradeLevel(className) {
  const gradeMatch = String(className || "").match(/\d+/);
  return gradeMatch ? Number(gradeMatch[0]) : 0;
}

function dcIsAssessmentGrade(className, grade) {
  return dcGetGradeLevel(className) === Number(grade);
}

function dcBuildStudentRubricCard(assessment, draft, summary) {
  const raw = summary.rawScores[assessment.id] || 0;
  const contribution = summary.contributions[assessment.id] || 0;
  const savedAssessment = draft.rubricScores[assessment.id];
  const criteriaHtml = assessment.criteria
    .map((criterion) => {
      const value = dcClampScore(
        savedAssessment.criteria?.[criterion.id],
        criterion.max,
      );
      const isFull = value === criterion.max;
      return `
        <div class="dc-student-criterion ${isFull ? "is-full" : ""}">
          <span class="dc-readonly-check"><i class="fas ${isFull ? "fa-check" : "fa-minus"}"></i></span>
          <span>${escHtml(criterion.label)}</span>
          <strong>${value}/${criterion.max}</strong>
        </div>`;
    })
    .join("");
  const noteHtml = savedAssessment.note
    ? `<div class="dc-student-note"><i class="fas fa-comment-dots"></i><span>${escHtml(savedAssessment.note)}</span></div>`
    : "";
  return `
    <details class="dc-student-score-card">
      <summary>
        <span class="dc-score-dot" style="background:${assessment.color}"></span>
        <span class="dc-score-copy"><strong>${escHtml(assessment.title)}</strong><small>${assessment.type}${assessment.jp ? ` · ${assessment.jp} JP` : ""} · bobot ${assessment.weight}%</small></span>
        <span class="dc-score-number">${raw}</span>
        <span class="dc-score-contribution">+${dcFormatOneDecimal(contribution)}</span>
        <i class="fas fa-chevron-down"></i>
      </summary>
      <div class="dc-student-criteria">${criteriaHtml}${noteHtml}</div>
    </details>`;
}

function dcBuildStudentQuizCard(course, draft, summary) {
  if (!course.finalQuiz) return "";
  const quiz = course.finalQuiz;
  const quizRaw = summary.rawScores[quiz.id] || 0;
  const quizContribution = summary.contributions[quiz.id] || 0;
  return `
    <details class="dc-student-score-card">
      <summary>
        <span class="dc-score-dot" style="background:${quiz.color}"></span>
        <span class="dc-score-copy"><strong>${escHtml(quiz.title)}</strong><small>Sumatif · bobot ${quiz.weight}%</small></span>
        <span class="dc-score-number">${quizRaw}</span>
        <span class="dc-score-contribution">+${dcFormatOneDecimal(quizContribution)}</span>
        <i class="fas fa-chevron-down"></i>
      </summary>
      <div class="dc-student-quiz-detail">
        <span>${summary.quizCorrect} jawaban benar</span>
        <span>${25 - summary.quizCorrect} salah/kosong</span>
        ${draft.quizNote ? `<div class="dc-student-note"><i class="fas fa-comment-dots"></i><span>${escHtml(draft.quizNote)}</span></div>` : ""}
      </div>
    </details>`;
}

function dcBuildStudentAssessmentHtml(student, kkm) {
  const grade = dcGetGradeLevel(student?.kelas);
  if (!DC_COURSES_BY_GRADE[grade]) return "";
  const records = student?.digitalCitizenshipAssessment || {};
  const quarters = [1, 2, 3, 4].filter(
    (quarter) => records[`q${quarter}`] && dcGetCourseConfig(quarter, grade),
  );
  if (!quarters.length) return "";

  const quarterHtml = quarters
    .map((quarter) => {
      const stored = records[`q${quarter}`];
      const course = typeof dcGetRecordCourse === "function" ? dcGetRecordCourse(stored, quarter, grade) : dcGetCourseConfig(quarter, grade);
      const draft = dcDraftFromStored(stored, quarter, grade, course);
      const summary = dcCalculateSummary(draft, quarter, grade, course);
      const weightTotals = dcGetCourseWeightTotals(course);
      const status = course.gradingVersion && !summary.complete ? "Penilaian berlangsung" : dcScoreStatus(summary.finalScore, kkm);
      const assessmentCards = course.assessments
        .map((assessment) => dcBuildStudentRubricCard(assessment, draft, summary))
        .join("");
      const completionSummary = weightTotals.completion ? `<div><span>Penyelesaian course</span><strong>${dcFormatOneDecimal(summary.completion)}<small>/${dcFormatCourseWeight(weightTotals.completion)}</small></strong></div>` : "";
      const formativeSummary = weightTotals.formative
        ? `<div><span>Formatif</span><strong>${dcFormatOneDecimal(summary.formative)}<small>/${dcFormatCourseWeight(weightTotals.formative)}</small></strong></div>`
        : "";
      const summativeSummary = weightTotals.summative
        ? `<div><span>Sumatif</span><strong>${dcFormatOneDecimal(summary.summative)}<small>/${dcFormatCourseWeight(weightTotals.summative)}</small></strong></div>`
        : "";
      const thirdSummary = course.finalQuiz
        ? `<div><span>Tes akhir</span><strong>${summary.quizCorrect}<small>/25 benar</small></strong></div>`
        : `<div><span>Rubrik</span><strong>${course.assessments.length}<small>komponen</small></strong></div>`;
      return `
        <section class="dc-student-quarter">
          <div class="dc-student-quarter-head">
            <div><span>PERIODE Q${quarter}</span><h4>${escHtml(course.title)}</h4></div>
            <div class="dc-student-final ${status === "Tuntas" ? "is-complete" : ""}"><small>${course.gradingVersion && !summary.complete ? "Nilai sementara" : "Nilai akhir"}</small><strong>${dcFormatOneDecimal(summary.finalScore)}</strong><span>${status}</span></div>
          </div>
          <div class="dc-student-summary-grid">
            ${completionSummary}
            ${formativeSummary}
            ${summativeSummary}
            ${thirdSummary}
          </div>
          <div class="dc-student-score-list">
            ${assessmentCards}
            ${dcBuildStudentQuizCard(course, draft, summary)}
          </div>
        </section>`;
    })
    .join("");

  const onlyCourse = quarters.length === 1 ? (typeof dcGetRecordCourse === "function" ? dcGetRecordCourse(records[`q${quarters[0]}`], quarters[0], grade) : dcGetCourseConfig(quarters[0], grade)) : null;
  const weightDescription = onlyCourse
    ? dcDescribeCourseWeights(onlyCourse)
    : "Bobot mengikuti konfigurasi setiap periode";
  return `
    <div class="dc-student-assessment">
      <div class="dc-student-assessment-title">
        <div><i class="fas fa-clipboard-check"></i></div>
        <div><span>DETAIL PENILAIAN KELAS ${grade}</span><h3>${escHtml(onlyCourse?.title || `Assessment Grade ${grade}`)}</h3><p>${escHtml(weightDescription)}</p></div>
      </div>
      ${quarterHtml}
    </div>`;
}

window.DC_ASSESSMENTS = DC_ASSESSMENTS;
window.DC_FINAL_QUIZ = DC_FINAL_QUIZ;
window.DC_Q2_ASSESSMENTS = DC_Q2_ASSESSMENTS;
window.DC_Q3_ASSESSMENTS = DC_Q3_ASSESSMENTS;
window.DC_Q4_ASSESSMENTS = DC_Q4_ASSESSMENTS;
window.DC_COURSES = DC_COURSES;
window.G7_Q1_ASSESSMENTS = G7_Q1_ASSESSMENTS;
window.G7_COURSES = G7_COURSES;
window.G11_Q1_ASSESSMENTS = G11_Q1_ASSESSMENTS;
window.G11_Q2_ASSESSMENTS = G11_Q2_ASSESSMENTS;
window.G11_COURSES = G11_COURSES;
window.G12_Q1_SUMMATIVE_ASSESSMENT_IDS = G12_Q1_SUMMATIVE_ASSESSMENT_IDS;
window.G12_Q1_ASSESSMENTS = G12_Q1_ASSESSMENTS;
window.G12_Q2_ASSESSMENTS = G12_Q2_ASSESSMENTS;
window.G12_Q3_ASSESSMENTS = G12_Q3_ASSESSMENTS;
window.G12_Q4_ASSESSMENTS = G12_Q4_ASSESSMENTS;
window.G12_COURSES = G12_COURSES;
window.DC_COURSES_BY_GRADE = DC_COURSES_BY_GRADE;
window.G10_Q2_ASSESSMENTS = G10_Q2_ASSESSMENTS;
window.dcGetCourseConfig = dcGetCourseConfig;
window.dcGetAssessmentItems = dcGetAssessmentItems;
window.dcGetCourseWeightTotals = dcGetCourseWeightTotals;
window.dcFormatCourseWeight = dcFormatCourseWeight;
window.dcDescribeCourseWeights = dcDescribeCourseWeights;
window.dcCreateEmptyDraft = dcCreateEmptyDraft;
window.dcDraftFromStored = dcDraftFromStored;
window.dcCalculateSummary = dcCalculateSummary;
window.dcFormatOneDecimal = dcFormatOneDecimal;
window.dcBuildStoredRecord = dcBuildStoredRecord;
window.dcBuildStudentAssessmentHtml = dcBuildStudentAssessmentHtml;
window.dcGetFormativeAssessments = dcGetFormativeAssessments;
window.dcGroupSequentialAssessments = dcGroupSequentialAssessments;
window.dcGetFormativeAssessmentCount = dcGetFormativeAssessmentCount;
window.dcGetFormativeGradebookFieldCount = dcGetFormativeGradebookFieldCount;
window.dcBuildFormativeGradebookFields = dcBuildFormativeGradebookFields;
window.dcBuildSummativeGradebookField = dcBuildSummativeGradebookField;
window.dcBuildGradebookFields = dcBuildGradebookFields;
window.dcIsGradeNine = dcIsGradeNine;
window.dcGetGradeLevel = dcGetGradeLevel;
window.dcIsAssessmentGrade = dcIsAssessmentGrade;
