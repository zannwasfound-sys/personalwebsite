/*
  ╔════════════════════════════════════════════════════════╗
  ║           SCRIPT.JS — FILE JAVASCRIPT                  ║
  ║                                                        ║
  ║  File ini menangani semua interaktivitas website.      ║
  ║  Isi:                                                  ║
  ║  1. Data Terjemahan (Indonesia ↔ Inggris)              ║
  ║  2. Sistem Partikel Mengambang                         ║
  ║  3. Toggle Tema (Gelap ↔ Terang)                       ║
  ║  4. Toggle Bahasa (ID ↔ EN)                            ║
  ║  5. Navbar (scroll + animasi klik)                     ║
  ║  6. Menu Mobile (hamburger)                            ║
  ║  7. Animasi Scroll (IntersectionObserver)              ║
  ║  8. Flip Card Sertifikat (3D)                          ║
  ║  9. Kartu Polaroid Draggable + Tali                    ║
  ║  10. Inisialisasi (jalankan saat halaman siap)         ║
  ╚════════════════════════════════════════════════════════╝
*/

/* ═══════════════════════════════════════════════════════════
   1. DATA TERJEMAHAN
   
   Objek ini menyimpan semua teks dalam dua bahasa.
   Kunci (key) harus sama dengan nilai data-translate="..."
   di HTML.
   
   Cara tambah terjemahan baru:
   1. Tambah data-translate="key_baru" di HTML
   2. Tambah "key_baru": "teks indonesia" di bagian 'id'
   3. Tambah "key_baru": "english text" di bagian 'en'
   ═══════════════════════════════════════════════════════════ */
const translations = {
  id: {
    // ── Navbar ──
    nav_home: 'Beranda',
    nav_about: 'Tentang',
    nav_exp: 'Pengalaman',
    nav_cert: 'Sertifikat',
    nav_music: 'Musik',
    nav_gaming: 'Gaming',
    nav_peripheral: 'Setup',
    nav_contact: 'Kontak',

    // ── Hero ──
    hero_status: 'Mahasiswa Teknik Informatika',
    hero_tagline: '"Seorang arsitek tidak membangun gedung dengan tangan kosong. ia menggunakan alat terbaik untuk memastikan presisi"',
    hero_btn_about: 'Mau kenalan?',
    hero_btn_contact: 'Kontak',
    polaroid_caption: 'Fav Photo <3',
    badge_student: 'Informatika 2025',
    badge_code: 'HTML · CSS · JS',
    badge_ai: 'AI Explorer',
    scroll_down: 'Scroll ke bawah',

    // ── About ──
    about_tag: '// tentang_saya',
    about_title: 'Siapa Aku?',
    about_p1: 'Halo! Aku mahasiswa Teknik Informatika semester 2 Universitas Komputer Indonesia yang lagi seru-serunya eksplor dunia digital. Belum jadi expert sih, tapi setiap hari belajar sesuatu yang baru dan itu yang bikin aku jadi penasaran dan semangat!',
    about_p2: 'Website ini bukan portofolio pro yang penuh klien dan projek besar. Ini lebih kayak "buku harian digital" yang nunjukkin perjalanan belajarku dari ngedit video, ngulik AI, sampai nyoba bikin website pertamaku walaupun masih dengan bantuan AI😅.',
    about_p3: 'Masih banyak yang mau aku pelajari, tapi yang penting mulai dulu, kan ya? 😄',
    fact_status: 'Status',
    fact_status_val: 'Mahasiswa Aktif UNIKOM tahun 2025',
    fact_major: 'Jurusan',
    fact_major_val: 'Teknik Informatika',
    fact_focus: 'Fokus',
    fact_focus_val: 'Kreatif Digital & AI',
    fact_goal: 'Tujuan',
    fact_goal_val: 'Jadi Web Developer bagian Frontend',

    // ── Experience ──
    exp_tag: '// pengalaman',
    exp_title: 'Yang Udah Aku Kuasai',
    exp_sub: 'Bukan expert, tapi udah cukup tau gimana cara kerjanya 😄',
    now: 'sekarang',

    exp1_title: 'Video Editor',
    exp1_desc: 'Udah main CapCut sejak 2020, versi mobile dan juga udah terjun ke desktop juga. Dari yang cuma potong-potong video, sekarang udah bisa bikin konten yang lumayan enak dilihat. Mulai dari transisi, teks animasi, dan efek.',

    exp2_title: 'Photo Editor',
    exp2_years: '2021 - Sekarang',
    exp2_desc: 'Dari Pixellab buat desain logo, Canva buat poster & presentasi, Google Seed buat eksplorasi dan editing foto nature, sampai Photoshop Mobile buat hasil yang lebih pro. Banyak tools, makin banyak kreasi!',

    exp3_title: 'AI Enthusiast',
    exp3_desc: 'Sejak 2024 aktif eksplor berbagai tools AI. Saya suka banget cari-cari prompt yang unik dan menarik, apalagi kalau sudah menyangkut pemrograman dan Image Generator. Saya masih terus eksplor sampai sekarang karena AI berkembang super cepet,canggih dan juga mulai dibutuhkan.',

    exp4_title: 'Web Development',
    exp4_years: '~1 Tahun Belajar',
    exp4_desc: 'Masih dalam tahap belajar tapi udah lumayan ngerti konsep dasarnya. HTML buat struktur, CSS buat tampilan, JavaScript buat yang interaktif. Masih banyak yang belum dikuasai termasuk JavaScript yang masih sering bikin saya garuk kepala dan stress karena logikanya..😅',

    // ── Certificates ──
    cert_tag: '// sertifikat',
    cert_title: 'Sertifikat & Pencapaian',
    cert_sub: 'Klik kartunya buat lihat detailnya ya! 🃏',
    cert_img_hint: 'Taruh Foto Sertifikat',
    cert_size_hint: '(Disarankan rasio 4:3)',
    cert_flip: 'Klik untuk detail ↩',
    cert_back: 'Kembali ↩',

    cert1_name: 'Sertifikat Seminar Nasional UNIKOM & KPI',
    cert1_issuer: 'Direktorat Kemahasiswaan UNIKOM & KPI Pusat (2025)',
    cert1_date: 'November 7, 2025',
    cert1_desc: 'Sertifikat kepesertaan dalam Seminar Nasional dengan tema "Konten Penyiaran Vs Konten Media Baru Bagi Gen Z". Materi ini berfokus pada perbandingan dan adaptasi dunia penyiaran konvensional terhadap tren media baru di kalangan generasi muda."',

    cert2_name: 'Sertifikat International Scientific Virtual Talk #9 Cyber Security',
    cert2_issuer: 'CV. Semiotika bekerja sama dengan International Open University (IOU), The Gambia.',
    cert2_date: 'October 2, 2025',
    cert2_desc: 'Sertifikat internasional sebagai peserta dalam diskusi ilmiah bertajuk "Cyber Security". Acara ini merupakan kolaborasi lintas negara (India-Indonesia) yang membahas isu-isu keamanan siber di tingkat global.',

    cert3_name: 'Sertifikat International Scientific Virtual Talk #10 Penelitian Berbasis AI untuk Publikasi Jurnal Mahasiswa',
    cert3_issuer: 'CV. Semiotika & Local Government Rural Development Pakistan',
    cert3_date: 'October 14, 2025',
    cert3_desc: 'International Virtual Talk: Implementasi AI dalam Riset dan Publikasi Jurnal Ilmiah.',

    // ── Contact ──
    contact_tag: '// kontak',
    contact_title: 'MUNGKIN BUTUH SESUATU?',
    contact_sub: 'Mau ngobrol, kolaborasi, atau sekadar say hi? Langsung aja kepoin saya ya hahaha! 👋😂',
    contact_follow: 'Lihat Profil →',
    contact_chat: 'Chat Sekarang →',
    contact_note: 'Aku aktif di Instagram & WhatsApp. Respons biasanya dalam 1–24 jam ya! 😄',

    // ── Video ──
    nav_video: 'Video',
    video_tag: '// video_perkenalan',
    video_title: 'Video Perkenalan',
    video_sub: 'Lebih kenal aku lewat video ini yok 😂🎬',

    // ── Music ──
    music_tag: '// musik_favorit',
    music_title: 'Musik Favoritku',
    music_sub: 'Playlist yang menemani hari-hariku 🎧',

    // ── Footer ──
    footer_made: 'Dibuat dengan bantuan AI + banyak trial & error yang harus manual fix😒',
    footer_copy: 'Semua konten milik penulis',

    // ── Peripheral ──
    peripheral_tag: '// setup_saya',
    peripheral_title: 'My Setup',
    peripheral_sub: 'Gear yang menemani hari-hariku 🖥️',
    peripheral_cat_laptop: 'Laptop',
    peripheral_cat_phone: 'Handphone',
    peripheral_cat_keyboard: 'Keyboard',
    peripheral_cat_mouse: 'Mouse',
    peripheral_cat_iem: 'IEM',
    peripheral_cat_mic: 'Microphone',

    // ── Gaming ──
    gaming_tag: '// gaming_profile',
    gaming_title: 'Gaming Profile',
    gaming_sub: 'Mabar? 🎮',
    game_ml_tag: 'Bang Bang',
    game_roblox_tag: 'Casual Player',
    game_stat_username: 'Username',
    game_stat_highest: 'Highest Rank',
    game_stat_role: 'Role Favorit',
    game_stat_hero: 'Hero Andalan',
    game_stat_playstyle: 'Gaya Main',
    game_stat_display: 'Display Name',
    game_stat_goal: 'Tujuan',
    game_playstyle_ml: 'Tergantung Mood 😄',
    game_playstyle_roblox: 'Casual 🎲',
    game_goal_roblox: 'Isi Waktu Luang 😄',
    game_hero_role: 'Assassin / Mage',
    game_mastery: 'Main',
    game_profile_btn: 'Lihat Profil Roblox →',

    // ── Skills Progress ──
    skills_tag_nav: 'Skills',
    skills_tag: '// skill_level',
    skills_title: 'Seberapa Jauh?',
    skills_sub: 'Progress belajarku sampai sekarang 📊',
    skill_cat_web: 'Web Development',
    skill_cat_creative: 'Creative & Digital',
    skill_level_html: 'Intermediate',
    skill_level_css: 'Basic+',
    skill_level_js: 'Pemula',
    skill_level_video: 'Mahir',
    skill_level_photo: 'Mahir',
    skill_level_ai: 'Mahir',
    skill_name_html: 'HyperText Markup Language',
    skill_name_css: 'Cascading Style Sheets',
    skill_name_js: 'JavaScript',
    skill_name_video: 'Editing Video',
    skill_name_photo: 'Editing Photo',
    skill_name_ai: 'AI Prompter',

    // ── Bulletin Board ──
    nav_bulletin: 'Pesan',
    bulletin_tag: '// papan_pesan',
    bulletin_title: 'Papan Pesan',
    bulletin_sub: 'Tinggalin jejak kalian disini ya!📌',
    bulletin_form_title: 'Tulis Pesanmu',
    bulletin_name_label: 'Nama',
    bulletin_msg_label: 'Pesan',
    bulletin_send: 'Kirim Pesan 📨',
    bulletin_loading: 'Memuat pesan...',
    bulletin_empty: 'Belum ada pesan. Jadilah yang pertama!',
    bulletin_success: 'Pesan terkirim! Makasih ya 🙏',
    bulletin_error: 'Gagal kirim pesan. Coba lagi ya!',
    bulletin_fill: 'Nama dan pesan wajib diisi!',
    bulletin_name_ph: 'Nama kamu...',
    bulletin_msg_ph: 'Tulis pesanmu di sini... (maks. 300 karakter)',
    bulletin_reply_ph: 'Tulis balasanmu...',
    bulletin_badword: 'Pesan mengandung kata yang tidak pantas 🚫',
    // ── Bulletin action buttons ──
    bulletin_btn_reply:    'Balas',
    bulletin_btn_delete:   'Hapus',
    bulletin_btn_send:     'Kirim 💬',
    bulletin_btn_cancel:   'Batal',
    // ── Bulletin modals ──
    bulletin_del_msg_title:  'Hapus Pesan Ini?',
    bulletin_del_msg_desc:   'Pesanmu akan dihapus permanen dari papan. Tindakan ini tidak bisa dibatalkan.',
    bulletin_del_msg_ok:     'Ya, Hapus!',
    bulletin_del_reply_title:'Hapus Balasan?',
    bulletin_del_reply_desc: 'Balasan ini akan dihapus permanen dan tidak bisa dikembalikan.',
    bulletin_del_reply_ok:   'Ya, Hapus',
    bulletin_del_cancel:     'Batal',
    bulletin_del_fail_title: 'Gagal Hapus',
    bulletin_del_fail_desc:  'Terjadi error. Coba lagi ya!',
    bulletin_del_fail_ok:    'OK',
    bulletin_del_reply_fail_desc: 'Terjadi error saat menghapus. Coba lagi ya!',

    // ── Meme of the Month ──
    nav_meme:  'Meme',
    meme_tag:  '// meme_of_the_month',
    meme_title:'Meme of the Month',
    meme_sub:  'Bro masak apa jir 😂',

    // ── Username lock ──
    uname_change_btn:        'Ganti',
    uname_change_btn_locked: 'Ganti ({days} hari lagi)',
    uname_change_title:      'Ganti Username',
    uname_change_title_locked: 'Username terkunci selama 3 hari. Bisa diubah dalam {days} hari.',
    uname_cooldown_chip:     '🔒 Dapat diganti dalam {days} hari',
    uname_change_sub:        'Masukkan username barumu. Username lama akan digantikan.',
  },

  en: {
    // ── Navbar ──
    nav_home: 'Home',
    nav_about: 'About',
    nav_exp: 'Experience',
    nav_cert: 'Certificates',
    nav_music: 'Music',
    nav_gaming: 'Gaming',
    nav_peripheral: 'Setup',
    nav_contact: 'Contact',

    // ── Hero ──
    hero_status: 'Informatics Engineering Student',
    hero_tagline: '"An architect does not build a building with empty hands. He uses the best tools to ensure precision"',
    hero_btn_about: "Would you like to get to know me?",
    hero_btn_contact: 'Contact',
    polaroid_caption: "Fav Photo <3",
    badge_student: 'Informatics 2025',
    badge_code: 'HTML · CSS · JS',
    badge_ai: 'AI Explorer',
    scroll_down: 'Scroll down',

    // ── About ──
    about_tag: '// about_me',
    about_title: 'Who Am I?',
    about_p1: "Hello! I am a second semester computer science student at Universitas Komputer Indonesia who is currently exploring the digital world. I'm not an expert yet, but every day I learn something new, and that's what makes me curious and excited!",
    about_p2: "This website is not a professional portfolio full of clients and big projects. It's more like a “digital diary” that shows my learning journey from editing videos, exploring AI, to trying to build my first website, even though it was still with the help of AI😅",
    about_p3: "Still so much to learn, but hey, gotta start somewhere right? 😄",
    fact_status: 'Status',
    fact_status_val: 'UNIKOM Active Student in 2025',
    fact_major: 'Major',
    fact_major_val: 'Informatics Engineering',
    fact_focus: 'Focus',
    fact_focus_val: 'Digital Creative & AI',
    fact_goal: 'Goal',
    fact_goal_val: 'Become a Frontend Web Developer',

    // ── Experience ──
    exp_tag: '// experience',
    exp_title: "What I've Been Up To",
    exp_sub: "Not an expert, but I know enough to get things done 😄",
    now: 'Now',

    exp1_title: 'Video Editor',
    exp1_desc: "I've been using CapCut since 2020, both the mobile and desktop versions. From just cutting videos, now I can create content that is quite pleasing to the eye. Starting from transitions, animated text, and effects.",

    exp2_title: 'Photo Editor',
    exp2_years: '2021 - Now',
    exp2_desc: 'From Pixellab for logo design, Canva for posters and presentations, Google Seed for exploring and editing nature photos, to Photoshop Mobile for more professional results. More tools, more creativity!',

    exp3_title: 'AI Enthusiast',
    exp3_desc: "Since 2024, I have been actively exploring various AI tools. I really enjoy searching for unique and interesting prompts, especially when it comes to programming and image generators. I am still exploring them today because AI is developing very quickly, becoming more sophisticated, and is starting to be needed.",

    exp4_title: 'Web Development',
    exp4_years: '~1 Year of Learning',
    exp4_desc: "I'm still learning, but I already understand the basic concepts pretty well. HTML is for structure, CSS is for appearance, and JavaScript is for interactivity. There's still a lot I haven't mastered, including JavaScript, which often makes me scratch my head and stress me out because of its logic.😅",

    // ── Certificates ──
    cert_tag: '// certificates',
    cert_title: 'Certificates & Achievements',
    cert_sub: 'Click a card to see the details! 🃏',
    cert_img_hint: 'Add Certificate Image',
    cert_size_hint: '(Recommended 4:3 ratio)',
    cert_flip: 'Click for details ↩',
    cert_back: 'Back ↩',

        cert1_name: 'UNIKOM & KPI National Seminar Certificate',
    cert1_issuer: 'UNIKOM Student Affairs Directorate & KPI Center (2025)',
    cert1_date: 'November 7, 2025',
    cert1_desc: 'Certificate of participation in the National Seminar with the theme “Broadcast Content vs. New Media Content for Gen Z.” This material focuses on the comparison and adaptation of the conventional broadcasting world to new media trends among the younger generation.',

    cert2_name: 'Certificate for International Scientific Virtual Talk #9 Cyber Security',
    cert2_issuer: 'CV. Semiotika collaborates with the International Open University (IOU), The Gambia.',
    cert2_date: 'October 2, 2025',
    cert2_desc: 'International certificate as a participant in a scientific discussion entitled “Cyber Security”. This event was a cross-border collaboration (India-Indonesia) that discussed cyber security issues at the global level.',

    cert3_name: 'Certificate for International Scientific Virtual Talk #10 Artificial Intelligence-Based Research for Student Journal Publications',
    cert3_issuer: 'CV. Semiotika & Local Government Rural Development Pakistan (2025)',
    cert3_date: 'October 14, 2025',
    cert3_desc: 'International Virtual Talk: Implementing AI in Research and Scientific Journal Publications.',

    // ── Contact ──
    contact_tag: '// contact',
    contact_title: 'Perhaps you need something?',
    contact_sub: 'Want to chat, collaborate, or just say hi? Go for it hahaha! 👋😂',
    contact_follow: 'View Profile →',
    contact_chat: 'Chat Now →',
    contact_note: "I'm active on Instagram & WhatsApp. Usually respond within 1–24 hours! 😄",

    // ── Video ──
    nav_video: 'Video',
    video_tag: '// intro_video',
    video_title: 'Introduction Video',
    video_sub: 'Get to know me better through this video 😂🎬',

    // ── Music ──
    music_tag: '// favorite_music',
    music_title: 'My Favorite Music',
    music_sub: 'The playlist that keeps me company 🎧',

    // ── Footer ──
    footer_made: 'Created with the help of AI + lots of trial and error that had to be fixed manually😒',
    footer_copy: 'All content belongs to the author',

    // ── Peripheral ──
    peripheral_tag: '// my_setup',
    peripheral_title: 'My Setup',
    peripheral_sub: 'Gear that gets me through the day 🖥️',
    peripheral_cat_laptop: 'Laptop',
    peripheral_cat_phone: 'Phone',
    peripheral_cat_keyboard: 'Keyboard',
    peripheral_cat_mouse: 'Mouse',
    peripheral_cat_iem: 'IEM',
    peripheral_cat_mic: 'Microphone',

    // ── Gaming ──
    gaming_tag: '// gaming_profile',
    gaming_title: 'Gaming Profile',
    gaming_sub: 'Play Together? 🎮',
    game_ml_tag: 'Bang Bang',
    game_roblox_tag: 'Casual Player',
    game_stat_username: 'Username',
    game_stat_highest: 'Highest Rank',
    game_stat_role: 'Favorite Role',
    game_stat_hero: 'Main Hero',
    game_stat_playstyle: 'Playstyle',
    game_stat_display: 'Display Name',
    game_stat_goal: 'Goal',
    game_playstyle_ml: 'Depends on Mood 😄',
    game_playstyle_roblox: 'Casual 🎲',
    game_goal_roblox: 'Just for fun! 😄',
    game_hero_role: 'Assassin / Mage',
    game_mastery: 'Main',
    game_profile_btn: 'View Roblox Profile →',

    // ── Skills Progress ──
    skills_tag_nav: 'Skills',
    skills_tag: '// skill_level',
    skills_title: 'How Far Along?',
    skills_sub: 'My learning progress so far 📊',
    skill_cat_web: 'Web Development',
    skill_cat_creative: 'Creative & Digital',
    skill_level_html: 'Intermediate',
    skill_level_css: 'Basic+',
    skill_level_js: 'Beginner',
    skill_level_video: 'Advanced',
    skill_level_photo: 'Advanced',
    skill_level_ai: 'Advanced',
    skill_name_html: 'HyperText Markup Language',
    skill_name_css: 'Cascading Style Sheets',
    skill_name_js: 'JavaScript',
    skill_name_video: 'Video Editing',
    skill_name_photo: 'Photo Editing',
    skill_name_ai: 'AI Prompter',

    // ── Bulletin Board ──
    nav_bulletin: 'Board',
    bulletin_tag: '// message_board',
    bulletin_title: 'Message Board',
    bulletin_sub: "Leave your message here!📌",
    bulletin_form_title: 'Write Your Message',
    bulletin_name_label: 'Name',
    bulletin_msg_label: 'Message',
    bulletin_send: 'Send Message 📨',
    bulletin_loading: 'Loading messages...',
    bulletin_empty: 'No messages yet. Be the first!',
    bulletin_success: 'Message sent! Thank you 🙏',
    bulletin_error: 'Failed to send. Please try again!',
    bulletin_fill: 'Name and message are required!',
    bulletin_name_ph: 'Your name...',
    bulletin_msg_ph: 'Write your message here... (max. 300 characters)',
    bulletin_reply_ph: 'Write your reply...',
    bulletin_badword: 'Message contains inappropriate words 🚫',
    // ── Bulletin action buttons ──
    bulletin_btn_reply:    'Reply',
    bulletin_btn_delete:   'Delete',
    bulletin_btn_send:     'Send 💬',
    bulletin_btn_cancel:   'Cancel',
    // ── Bulletin modals ──
    bulletin_del_msg_title:  'Delete This Message?',
    bulletin_del_msg_desc:   'Your message will be permanently removed from the board. This cannot be undone.',
    bulletin_del_msg_ok:     'Yes, Delete!',
    bulletin_del_reply_title:'Delete Reply?',
    bulletin_del_reply_desc: 'This reply will be permanently deleted and cannot be recovered.',
    bulletin_del_reply_ok:   'Yes, Delete',
    bulletin_del_cancel:     'Cancel',
    bulletin_del_fail_title: 'Delete Failed',
    bulletin_del_fail_desc:  'An error occurred. Please try again!',
    bulletin_del_fail_ok:    'OK',
    bulletin_del_reply_fail_desc: 'An error occurred while deleting. Please try again!',

    // ── Meme of the Month ──
    nav_meme:  'Meme',
    meme_tag:  '// meme_of_the_month',
    meme_title:'Meme of the Month',
    meme_sub:  'What bro cooking😂',

    // ── Username lock ──
    uname_change_btn:        'Change',
    uname_change_btn_locked: 'Change ({days} days left)',
    uname_change_title:      'Change Username',
    uname_change_title_locked: 'Username locked for 3 days. Can be changed in {days} days.',
    uname_cooldown_chip:     '🔒 Can be changed in {days} days',
    uname_change_sub:        'Enter your new username. Your old username will be replaced.',
  }
};

/* ═══════════════════════════════════════════════════════════
   VARIABEL STATUS GLOBAL
   Variabel yang dipakai di berbagai fungsi di bawah.
   'let' = bisa diubah nilainya nanti
   'const' = nilainya tetap tidak berubah
   ═══════════════════════════════════════════════════════════ */

// Bahasa aktif saat ini ('id' = Indonesia, 'en' = Inggris)
let currentLang = 'id';

// Tema aktif ('dark' atau 'light')
let currentTheme = 'dark';

/* ═══════════════════════════════════════════════════════════
   2. SISTEM PARTIKEL
   
   Cara kerja:
   - Canvas digambar ulang terus-menerus (60x per detik)
   - Setiap partikel punya posisi (x, y), kecepatan, dan ukuran
   - Saat partikel keluar dari layar, muncul dari sisi lain
   - Garis ditarik antara partikel yang berdekatan
   ═══════════════════════════════════════════════════════════ */

// Ambil elemen canvas dari HTML
const canvas = document.getElementById('particleCanvas');
// ctx = "context 2D" — alat untuk menggambar di canvas
const ctx = canvas.getContext('2d');

// Jumlah partikel yang akan dibuat
const PARTICLE_COUNT = 60;

// Array yang menyimpan semua partikel
let particles = [];

// Posisi mouse (untuk interaksi partikel dengan kursor)
let mouse = { x: null, y: null };

// Fungsi: sesuaikan ukuran canvas dengan ukuran layar
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

// Kelas Partikel — template untuk membuat tiap partikel
class Particle {
  constructor() {
    this.reset(); // Inisialisasi posisi dan sifat awal
  }

  // Reset/inisialisasi ulang partikel ke posisi acak
  reset() {
    this.x = Math.random() * canvas.width;      // Posisi X acak
    this.y = Math.random() * canvas.height;     // Posisi Y acak
    this.size = Math.random() * 2 + 0.5;        // Ukuran 0.5–2.5px
    this.speedX = (Math.random() - 0.5) * 0.4; // Kecepatan X (-0.2 s/d 0.2)
    this.speedY = (Math.random() - 0.5) * 0.4; // Kecepatan Y
    this.opacity = Math.random() * 0.5 + 0.1;  // Transparansi 10%–60%
    // Kecepatan berkedip (opacity naik-turun)
    this.blinkSpeed = Math.random() * 0.005 + 0.002;
    this.blinkDir = Math.random() > 0.5 ? 1 : -1; // Arah: naik atau turun
  }

  // Update posisi partikel setiap frame
  update() {
    this.x += this.speedX; // Geser X
    this.y += this.speedY; // Geser Y

    // Efek kedip: opacity naik turun
    this.opacity += this.blinkSpeed * this.blinkDir;
    if (this.opacity >= 0.6) this.blinkDir = -1; // Balik arah turun
    if (this.opacity <= 0.05) this.blinkDir = 1; // Balik arah naik

    // Kalau partikel keluar layar, muncul dari sisi berlawanan
    if (this.x < 0) this.x = canvas.width;
    if (this.x > canvas.width) this.x = 0;
    if (this.y < 0) this.y = canvas.height;
    if (this.y > canvas.height) this.y = 0;
  }

  // Gambar partikel ke canvas
  draw() {
    // ⚠️ PENTING: baca dari document.body, BUKAN document.documentElement!
    // Karena class ".light-mode" ada di <body>, bukan di <html>.
    // Kalau baca dari documentElement (html), variabel warna tidak terupdate
    // saat ganti tema → makanya partikel tetap putih di light mode!
    const color = getComputedStyle(document.body)
      .getPropertyValue('--particle-color').trim() || '255, 255, 255';

    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${color}, ${this.opacity})`;
    ctx.fill();
  }
}

// Buat semua partikel
function initParticles() {
  particles = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle());
  }
}

// Gambar garis antara partikel yang berdekatan
function connectParticles() {
  // Sama seperti draw() — baca dari body supaya warna ikut tema
  const color = getComputedStyle(document.body)
    .getPropertyValue('--particle-color').trim() || '255, 255, 255';

  for (let a = 0; a < particles.length; a++) {
    for (let b = a + 1; b < particles.length; b++) {
      // Hitung jarak antara dua partikel
      const dx = particles[a].x - particles[b].x;
      const dy = particles[a].y - particles[b].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Gambar garis hanya kalau jarak < 120px
      const maxDist = 120;
      if (dist < maxDist) {
        // Makin jauh = makin transparan
        const opacity = (1 - dist / maxDist) * 0.15;
        ctx.beginPath();
        ctx.moveTo(particles[a].x, particles[a].y); // Titik awal
        ctx.lineTo(particles[b].x, particles[b].y); // Titik akhir
        ctx.strokeStyle = `rgba(${color}, ${opacity})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

// Loop animasi utama partikel
// requestAnimationFrame = browser memanggil fungsi ini ~60x per detik
function animateParticles() {
  // Bersihkan canvas sebelum gambar ulang
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Update dan gambar tiap partikel
  for (const p of particles) {
    p.update();
    p.draw();
  }

  // Gambar garis koneksi
  connectParticles();

  // Panggil lagi di frame berikutnya (loop terus)
  requestAnimationFrame(animateParticles);
}

/* ═══════════════════════════════════════════════════════════
   3. TOGGLE TEMA (GELAP / TERANG)
   
   Cara kerja:
   - Tambah/hapus class "dark-mode" dan "light-mode" di <body>
   - CSS sudah mengatur tampilan berdasarkan class ini
   ═══════════════════════════════════════════════════════════ */
/* ═══════════════════════════════════════════════════════════
   SWITCH TRANSITION — parallelogram wipe for mode / language
   Anti-spam: a new call while one is running immediately
   completes the pending change and starts fresh.
   ═══════════════════════════════════════════════════════════ */
let _transitionBusy    = false;
let _transitionTimers  = [];   // all pending setTimeout IDs
let _transitionPending = null; // pending onMidpoint not yet fired

function _clearTransitionTimers() {
  _transitionTimers.forEach(id => clearTimeout(id));
  _transitionTimers = [];
}

function showSwitchTransition(label, onMidpoint) {
  const overlay = document.getElementById('switchTransitionOverlay');
  const labelEl = document.getElementById('switchTransitionLabel');

  // If a transition is already running, immediately flush the pending
  // midpoint callback so the state is consistent, then restart cleanly.
  if (_transitionBusy) {
    _clearTransitionTimers();
    if (_transitionPending) { _transitionPending(); _transitionPending = null; }
    if (overlay) overlay.classList.remove('active', 'phase-enter', 'phase-exit');
    _transitionBusy = false;
  }

  if (!overlay || !labelEl) { if (onMidpoint) onMidpoint(); return; }

  _transitionBusy    = true;
  _transitionPending = onMidpoint;

  labelEl.textContent = label;
  overlay.classList.remove('phase-enter', 'phase-exit');
  overlay.classList.add('active', 'phase-enter');

  const mobile = window.innerWidth <= 600;
  const enter  = mobile ? 440 : 500;
  const pause  = 120;
  const exit   = mobile ? 440 : 500;

  const t1 = setTimeout(() => {
    // Midpoint — apply the actual state change
    _transitionPending = null;
    if (onMidpoint) onMidpoint();

    const t2 = setTimeout(() => {
      overlay.classList.remove('phase-enter');
      overlay.classList.add('phase-exit');

      const t3 = setTimeout(() => {
        overlay.classList.remove('active', 'phase-exit');
        _transitionBusy = false;
      }, exit + 60);
      _transitionTimers.push(t3);
    }, pause);
    _transitionTimers.push(t2);
  }, enter);
  _transitionTimers.push(t1);
}

function toggleTheme() {
  const body = document.body;
  const goingLight = currentTheme === 'dark';
  const label = goingLight ? 'LIGHT MODE' : 'DARK MODE';

  showSwitchTransition(label, () => {
    if (goingLight) {
      body.classList.remove('dark-mode');
      body.classList.add('light-mode');
      currentTheme = 'light';
    } else {
      body.classList.remove('light-mode');
      body.classList.add('dark-mode');
      currentTheme = 'dark';
    }
  });
}



/* ═══════════════════════════════════════════════════════════
   4. SISTEM BAHASA (INDONESIA / INGGRIS)
   
   Bug sebelumnya & kenapa:
   ─ el.textContent = value
     Kalau elemen punya anak HTML (child nodes), textContent
     akan MENGHAPUS semua anak itu lalu isi dengan teks polos.
     Akibatnya, elemen anak yang punya data-translate hilang
     dari DOM → klik terjemahan berikutnya tidak menemukan
     elemen itu lagi → teks tidak berubah → "balik ke awal".
   
   ─ Terjemahan tidak di-apply saat load
     Halaman mulai dengan teks Indonesia hardcoded di HTML.
     Saat user klik EN terus balik ID, teks diambil dari
     translations['id'] yang secara konten sama tapi format
     bisa beda (whitespace, dll) → user merasa "reset".
   
   Fix:
   ─ Pakai innerHTML alih-alih textContent
     innerHTML tidak merusak struktur HTML anak, lebih aman.
   
   ─ Apply terjemahan langsung di DOMContentLoaded
     Supaya state selalu diambil dari translations object,
     bukan dari HTML hardcode. Toggle pun selalu konsisten.
   
   ─ Simpan SEMUA teks asli HTML di Map sebelum ditimpa
     Jadi kalau ada key yang hilang di translations,
     kita bisa fallback ke teks aslinya, tidak kosong.
   ═══════════════════════════════════════════════════════════ */

// Map untuk simpan teks/HTML asli tiap elemen (key = data-translate value)
// Map = struktur data seperti objek tapi key-nya bisa apa saja
const originalContent = new Map();

// Fungsi: simpan semua konten asli dari HTML sebelum ditimpa terjemahan
// Dipanggil SEKALI saat halaman pertama load
function snapshotOriginalContent() {
  const elements = document.querySelectorAll('[data-translate]');
  elements.forEach(el => {
    const key = el.getAttribute('data-translate');
    // Simpan innerHTML (bukan textContent) supaya struktur HTML terjaga
    // Tapi karena teks kita tidak ada HTML di dalamnya, bisa pakai textContent juga
    // Kita pakai trim() untuk hapus whitespace awal/akhir dari HTML indented
    if (!originalContent.has(key)) {
      originalContent.set(key, el.innerHTML.trim());
    }
  });
}

// Fungsi terapkan terjemahan ke semua elemen
function applyTranslations() {
  const elements = document.querySelectorAll('[data-translate]');

  elements.forEach(el => {
    const key = el.getAttribute('data-translate');

    // Cek apakah terjemahan untuk key ini tersedia
    const terjemahan = translations[currentLang]?.[key];

    if (terjemahan) {
      // ✅ Pakai innerHTML bukan textContent!
      // Alasan: innerHTML tidak merusak child elements.
      // textContent AKAN merusak child elements (child node hilang dari DOM).
      el.innerHTML = terjemahan;
    } else {
      // Kalau key tidak ada di translations, fallback ke konten asli HTML
      // supaya tidak kosong/blank
      const fallback = originalContent.get(key);
      if (fallback !== undefined) {
        el.innerHTML = fallback;
      }
      // Log ke console supaya mudah debug key yang missing
      console.warn(`[Terjemahan] Key tidak ditemukan: "${key}" untuk bahasa "${currentLang}"`);
    }
  });
}

function toggleLanguage() {
  const nextLang  = currentLang === 'id' ? 'en' : 'id';
  const transLabel = nextLang === 'id' ? 'BAHASA INDONESIA' : 'ENGLISH';

  showSwitchTransition(transLabel, () => {
    currentLang = nextLang;

    // Update label tombol bahasa
    const langLabel = document.getElementById('langLabel');
    if (langLabel) {
      const isID = currentLang === 'id';
      langLabel.innerHTML = `
        <span class="lang-flag-strip ${isID ? 'lang-flag-id' : 'lang-flag-en'}"></span>
        <span class="lang-code">${isID ? 'ID' : 'EN'}</span>
      `;
      langLabel.className = `lang-badge ${isID ? 'lang-id' : 'lang-en'}`;
    }

    // Terapkan semua terjemahan
    applyTranslations();
    document.dispatchEvent(new CustomEvent('zanpw:langChanged'));
  });
}

/* ═══════════════════════════════════════════════════════════
   SMOOTH SCROLL KUSTOM (pakai requestAnimationFrame)
   
   Kenapa tidak pakai window.scrollTo({ behavior:'smooth' })?
   Karena cara itu bisa tidak jalan kalau:
   - Body punya overflow-x: hidden
   - Browser lama tidak support
   - Ada CSS yang "memblokir" scroll behavior
   
   Solusi: kita animasikan scroll sendiri pakai requestAnimationFrame.
   Cara kerja:
   1. Catat posisi scroll awal (start) dan tujuan (end)
   2. Setiap frame, hitung posisi antara (interpolasi easing)
   3. Geser scroll ke posisi itu
   4. Ulangi sampai sampai tujuan
   
   easeInOutCubic = fungsi easing supaya scroll
   terasa lambat di awal, cepat di tengah, lambat lagi di akhir
   (tidak seperti lari lurus yang kaku)
   ═══════════════════════════════════════════════════════════ */

// Fungsi easing — mengubah angka 0–1 menjadi kurva halus
// t = progress (0 = awal, 1 = selesai)
function easeInOutCubic(t) {
  // Rumus kurva cubic: lambat → cepat → lambat
  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// Fungsi scroll halus ke posisi Y tertentu
// targetY   = posisi tujuan (piksel dari atas halaman)
// duration  = durasi animasi dalam milidetik (default 700ms)
function smoothScrollTo(targetY, duration = 700) {
  const startY   = window.scrollY;           // Posisi scroll sekarang
  const distance = targetY - startY;         // Jarak yang harus ditempuh
  let   startTime = null;                    // Waktu mulai animasi

  // Kalau sudah di posisi itu, tidak perlu scroll
  if (Math.abs(distance) < 2) return;

  // ─ PENTING: matikan sementara CSS smooth scroll ─
  // Kalau CSS scroll-behavior: smooth aktif bersamaan dengan JS rAF,
  // browser "double-animates" → awal super lambat lalu tiba-tiba loncat.
  // Solusi: override ke 'auto' selama JS animation, restore setelah selesai.
  const htmlEl = document.documentElement;
  const origBehavior = htmlEl.style.scrollBehavior;
  htmlEl.style.scrollBehavior = 'auto';

  // Fungsi yang dipanggil setiap frame oleh browser
  function step(currentTime) {
    // Set waktu mulai saat pertama dipanggil
    if (!startTime) startTime = currentTime;

    // Hitung sudah berapa lama berjalan (0 → duration)
    const elapsed  = currentTime - startTime;

    // Konversi ke progress 0.0 → 1.0, maksimal 1
    const progress = Math.min(elapsed / duration, 1);

    // Terapkan fungsi easing ke progress
    const eased    = easeInOutCubic(progress);

    // Hitung posisi scroll saat ini berdasarkan easing
    const currentY = startY + distance * eased;

    // Gunakan window.scrollTo — lebih konsisten di mobile & semua browser
    window.scrollTo(0, currentY);

    // Kalau belum selesai, panggil lagi di frame berikutnya
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      // Setelah selesai, kembalikan CSS scroll-behavior ke semula
      htmlEl.style.scrollBehavior = origBehavior;
    }
  }

  // Mulai loop animasi
  requestAnimationFrame(step);
}


/* ═══════════════════════════════════════════════════════════
   5. NAVBAR — SCROLL & ANIMASI KLIK
   ═══════════════════════════════════════════════════════════ */
function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');

  // ─ a) Deteksi scroll — tambah shadow saat di-scroll ─
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNavLink();
  });

  // ─ b) Klik nav link: animasi ripple + smooth scroll ─
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      // Cegah lompat langsung tanpa animasi (default browser)
      e.preventDefault();

      // ── Animasi ripple ──
      // Hapus dulu dari semua link supaya bisa diulang tiap klik
      navLinks.forEach(l => {
        l.classList.remove('clicked');
        void l.offsetWidth; // reset paksa animasi CSS
      });
      this.classList.add('clicked');
      setTimeout(() => this.classList.remove('clicked'), 500);

      // ── Scroll halus ke target ──
      const targetId = this.getAttribute('href'); // contoh: "#about"
      const target   = document.querySelector(targetId);

      if (target) {
        // Tinggi navbar (72px) — dikurangi supaya judul tidak ketutupan navbar
        const NAV_HEIGHT = 72;

        // Posisi section dari atas halaman (bukan dari atas viewport)
        // getBoundingClientRect().top = dari atas LAYAR (berubah saat scroll)
        // + window.scrollY = konversi ke dari atas HALAMAN (tidak berubah)
        const targetY = target.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;

        // Jalankan scroll halus kustom kita
        smoothScrollTo(targetY, 750); // 750ms durasi — enak di mata
      }

      // Tutup menu mobile kalau terbuka
      closeMobileMenu();
    });
  });
}

// Fungsi: tandai link aktif berdasarkan section yang terlihat
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + window.innerHeight / 3;

  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');

    // Cari link yang sesuai dengan section ini
    const link = document.querySelector(`.nav-link[href="#${id}"]`);

    if (scrollPos >= top && scrollPos < bottom) {
      // Hapus active dari semua
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      // Tambah active ke link ini
      if (link) link.classList.add('active');
    }
  });
}

/* ═══════════════════════════════════════════════════════════
   6. MENU MOBILE (HAMBURGER)
   ═══════════════════════════════════════════════════════════ */
function toggleMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  // Toggle class "open" — CSS yang atur tampilan menu
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
}

function closeMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.classList.remove('open');
  navLinks.classList.remove('open');
}

/* ═══════════════════════════════════════════════════════════
   7. ANIMASI SCROLL (INTERSECTION OBSERVER)
   
   Cara kerja:
   - IntersectionObserver "mengawasi" elemen-elemen tertentu
   - Saat elemen masuk ke viewport (terlihat di layar),
     tambah class "visible"
   - CSS sudah mengatur animasi saat class "visible" aktif
   
   Kenapa tidak pakai scroll event biasa?
   IntersectionObserver jauh lebih efisien dan tidak
   bikin website lemot.
   ═══════════════════════════════════════════════════════════ */
function initScrollAnimations() {
  // Elemen-elemen yang mau dianimasi saat terlihat
  const animateElements = document.querySelectorAll(
    '.section-header, .about-text p, .fact-card, ' +
    '.exp-card, .cert-container, .contact-card, .peripheral-card'
  );

  // Buat observer dengan opsi
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Elemen terlihat di layar
        const el = entry.target;
        // Ambil delay (jeda) dari atribut data-delay jika ada
        const delay = el.dataset.delay || 0;

        setTimeout(() => {
          el.classList.add('visible');
        }, parseInt(delay));

        // Berhenti mengawasi setelah animasi tampil
        // (tidak perlu animasi lagi kalau sudah terlihat)
        observer.unobserve(el);
      }
    });
  }, {
    threshold: 0.1,  // Mulai animasi saat 10% elemen terlihat
    rootMargin: '0px 0px -50px 0px' // Offset sedikit supaya tidak terlalu dini
  });

  // Mulai awasi tiap elemen
  animateElements.forEach(el => observer.observe(el));
}

/* ═══════════════════════════════════════════════════════════
   8. FLIP CARD SERTIFIKAT (3D)
   
   Cara kerja:
   - Fungsi dipanggil saat kartu diklik (onclick di HTML)
   - Toggle class "flipped" — CSS yang handle rotasi 3D-nya
   ═══════════════════════════════════════════════════════════ */
function flipCard(container) {
  // Toggle = kalau ada hapus, kalau tidak ada tambah
  container.classList.toggle('flipped');

  // Efek visual kecil: sedikit scale saat flip
  container.style.transform = 'scale(0.97)';
  setTimeout(() => {
    container.style.transform = '';
  }, 100);
}

/* ═══════════════════════════════════════════════════════════
   9. KARTU POLAROID DRAGGABLE + TALI KARET (SPRING PHYSICS)
   
   Cara kerja:
   - Canvas rope menggambar tali dari titik anchor (atas) ke kartu
   - Tali digambar sebagai kurva bezier (melengkung alami)
   - Kartu bisa di-drag (mouse dan touch)
   - Saat dilepas → kartu balik ke posisi asal seperti karet!
   
   Fisika spring (pegas/karet):
   - Setiap frame, hitung "gaya" yang menarik kartu ke posisi asal
   - Makin jauh dari posisi asal → makin kuat tarikannya
   - Ada "redaman" (damping) supaya tidak mental-mental terus
   - Rumus: velocity += (restPos - cardPos) * stiffness
             velocity *= damping   ← perlambat pelan-pelan
             cardPos  += velocity
   ═══════════════════════════════════════════════════════════ */
function initRopeCard() {
  const ropeCanvas = document.getElementById('ropeCanvas');
  const card = document.getElementById('polaroidCard');
  const ropeSection = document.getElementById('ropeSection');

  if (!ropeCanvas || !card || !ropeSection) return;

  const ropeCtx = ropeCanvas.getContext('2d');

  // ── State drag ──
  let isDragging = false;
  let dragOffsetX = 0;
  let dragOffsetY = 0;

  // ── Posisi saat ini (yang tampil di layar) ──
  let cardX = 0;
  let cardY = 0;

  // ── Posisi "istirahat" — kartu akan selalu kembali ke sini ──
  let restX = 0;
  let restY = 0;

  // ── Kecepatan kartu (untuk fisika spring) ──
  let velX = 0;
  let velY = 0;

  // ── Konstanta fisika — kamu bisa ubah ini! ──
  //
  // STIFFNESS (kekakuan pegas):
  // - Nilai tinggi (0.2+) = balik super cepat, kaku
  // - Nilai rendah (0.04) = balik pelan, lembut & elastis
  // - Rekomendasi: 0.08–0.12 buat efek karet yang enak
  const STIFFNESS = 0.10;
  //
  // DAMPING (redaman / gesekan):
  // - Nilai mendekati 1.0 (0.95+) = lama berhenti, mental-mental banyak
  // - Nilai rendah (0.75) = cepat berhenti, tidak banyak mental
  // - Rekomendasi: 0.82–0.88 buat efek karet nyata
  const DAMPING = 0.84;

  // Anchor tali (paku di atas)
  let anchorX = 0;
  let anchorY = 0;

  // ── Sesuaikan ukuran canvas + reset posisi ──
  function resizeRopeCanvas() {
    ropeCanvas.width = ropeSection.offsetWidth;
    ropeCanvas.height = ropeSection.offsetHeight;

    anchorX = ropeCanvas.width / 2;
    anchorY = 10;

    // Posisi istirahat: tengah canvas, 90px dari atas
    restX = ropeCanvas.width / 2;
    restY = 90;

    // Kalau baru pertama kali, taruh kartu di posisi istirahat
    if (cardX === 0 && cardY === 0) {
      cardX = restX;
      cardY = restY;
    }

    updateCardPosition();
  }

  // ── Update visual posisi kartu di DOM ──
  function updateCardPosition() {
    card.style.left = (cardX - card.offsetWidth / 2) + 'px';
    card.style.top = cardY + 'px';
  }

  // ── Gambar tali (rope) dari anchor ke kartu ──
  function drawRope() {
    ropeCtx.clearRect(0, 0, ropeCanvas.width, ropeCanvas.height);

    const x1 = anchorX, y1 = anchorY;
    const x2 = cardX,   y2 = cardY;

    // Hitung kelengkungan tali berdasarkan jarak kartu dari anchor
    const dist = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);

    // Saat kartu ditarik jauh, tali meregang (sag berkurang, lebih lurus)
    // Saat kartu di posisi asal, tali melengkung santai
    const sag = Math.max(dist * 0.25, 20);
    const cpX = (x1 + x2) / 2;
    const cpY = Math.max(y1, y2) + sag;

    const isDark = document.body.classList.contains('dark-mode');

    // ── Bayangan tali (efek kedalaman) ──
    ropeCtx.beginPath();
    ropeCtx.moveTo(x1 + 1, y1 + 1);
    ropeCtx.quadraticCurveTo(cpX + 1, cpY + 1, x2 + 1, y2 + 1);
    ropeCtx.strokeStyle = isDark
      ? 'rgba(0, 0, 0, 0.3)'
      : 'rgba(0, 0, 0, 0.1)';
    ropeCtx.lineWidth = 2.5;
    ropeCtx.stroke();

    // ── Tali utama ──
    ropeCtx.beginPath();
    ropeCtx.moveTo(x1, y1);
    ropeCtx.quadraticCurveTo(cpX, cpY, x2, y2);
    ropeCtx.strokeStyle = isDark
      ? 'rgba(255, 255, 255, 0.55)'
      : 'rgba(0, 0, 0, 0.45)';
    ropeCtx.lineWidth = 2;
    ropeCtx.lineCap = 'round';
    ropeCtx.stroke();

    // ── Paku di anchor ──
    ropeCtx.beginPath();
    ropeCtx.arc(x1, y1, 5, 0, Math.PI * 2);
    ropeCtx.fillStyle = isDark
      ? 'rgba(255, 255, 255, 0.7)'
      : 'rgba(0, 0, 0, 0.55)';
    ropeCtx.fill();

    // ── Titik kecil di ujung tali (tempat tali nyambung ke kartu) ──
    ropeCtx.beginPath();
    ropeCtx.arc(x2, y2, 3, 0, Math.PI * 2);
    ropeCtx.fillStyle = isDark
      ? 'rgba(255, 255, 255, 0.4)'
      : 'rgba(0, 0, 0, 0.3)';
    ropeCtx.fill();
  }

  // ── Loop utama: fisika spring + gambar ulang setiap frame ──
  function animateRope() {
    // Kalau TIDAK sedang di-drag, aktifkan fisika spring
    if (!isDragging) {
      const dx = restX - cardX;
      const dy = restY - cardY;

      velX += dx * STIFFNESS;
      velY += dy * STIFFNESS;
      velX *= DAMPING;
      velY *= DAMPING;

      cardX += velX;
      cardY += velY;

      if (Math.abs(dx) < 0.01 && Math.abs(velX) < 0.01) { cardX = restX; velX = 0; }
      if (Math.abs(dy) < 0.01 && Math.abs(velY) < 0.01) { cardY = restY; velY = 0; }

      updateCardPosition();
    }

    // ── Miring/tilt kartu berdasarkan seberapa jauh dari posisi istirahat ──
    // Makin jauh ke kanan → miring kanan, makin jauh ke kiri → miring kiri
    // Makin jauh ke bawah → sedikit scale membesar (efek gravitasi)
    // Nilai offset dari rest position:
    const offsetX = cardX - restX;  // Negatif = kiri, positif = kanan
    const offsetY = cardY - restY;  // Negatif = atas, positif = bawah

    // Konversi offset ke derajat kemiringan (bagi 8 supaya tidak terlalu ekstrem)
    // + 8 = kemiringan bawaan saat diam (supaya terlihat real seperti tergantung miring)
    const tiltDeg = (offsetX / 8) + 8;

    // Terapkan tilt ke kartu via CSS transform
    // rotate() = miring, scale() sedikit besar saat ditarik ke bawah
    const scaleVal = isDragging ? 1.04 : (1 + Math.max(0, offsetY) * 0.0003);
    card.style.transform = `rotate(${tiltDeg}deg) scale(${scaleVal})`;

    drawRope();
    requestAnimationFrame(animateRope);
  }

  // ── Mulai drag (mouse) ──
  card.addEventListener('mousedown', (e) => {
    isDragging = true;
    // Reset kecepatan saat mulai di-drag supaya tidak "loncat"
    velX = 0;
    velY = 0;

    const rect = card.getBoundingClientRect();
    dragOffsetX = e.clientX - rect.left - card.offsetWidth / 2;
    dragOffsetY = e.clientY - rect.top;

    card.classList.add('dragging');
    e.preventDefault();
  });

  // ── Gerak drag (mouse) ──
  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const sectionRect = ropeSection.getBoundingClientRect();
    cardX = e.clientX - sectionRect.left - dragOffsetX;
    cardY = e.clientY - sectionRect.top - dragOffsetY;

    // ── BATAS DRAG ──
    // Kartu tidak boleh keluar dari area ropeSection.
    // Dengan ini, kartu tidak akan mengganggu foto profil & nama
    // yang ada di kolom kiri (hero-left) karena ropeSection
    // memang hanya ada di kolom kanan.
    const halfW = card.offsetWidth / 2;
    const padding = 12; // Jarak aman dari tepi section
    cardX = Math.max(halfW + padding, Math.min(ropeCanvas.width - halfW - padding, cardX));
    // Batas atas: jangan sampai kartu nutup paku (anchor) di y=10
    cardY = Math.max(40, Math.min(ropeCanvas.height - card.offsetHeight - padding, cardY));

    updateCardPosition();
  });

  // ── Lepas drag (mouse) → spring mulai bekerja! ──
  window.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    card.classList.remove('dragging');
    // velX & velY tetap 0 saat dilepas — spring langsung menarik balik
    // Kalau mau ada efek "lempar" (throw), bisa tambah velocity di sini
  });

  // ── Drag sentuh / touch (HP) ──
  card.addEventListener('touchstart', (e) => {
    isDragging = true;
    velX = 0;
    velY = 0;
    const touch = e.touches[0];
    const rect = card.getBoundingClientRect();
    dragOffsetX = touch.clientX - rect.left - card.offsetWidth / 2;
    dragOffsetY = touch.clientY - rect.top;
    card.classList.add('dragging');
    e.preventDefault();
  }, { passive: false });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    const sectionRect = ropeSection.getBoundingClientRect();
    cardX = touch.clientX - sectionRect.left - dragOffsetX;
    cardY = touch.clientY - sectionRect.top - dragOffsetY;

    // Batas drag yang sama seperti mouse
    const halfW = card.offsetWidth / 2;
    const padding = 12;
    cardX = Math.max(halfW + padding, Math.min(ropeCanvas.width - halfW - padding, cardX));
    cardY = Math.max(40, Math.min(ropeCanvas.height - card.offsetHeight - padding, cardY));

    updateCardPosition();
    e.preventDefault();
  }, { passive: false });

  window.addEventListener('touchend', () => {
    isDragging = false;
    card.classList.remove('dragging');
  });

  // ── Jalankan! ──
  resizeRopeCanvas();
  animateRope();

  window.addEventListener('resize', () => {
    // Saat resize, kartu ikut pindah ke posisi istirahat yang baru
    const prevRestX = restX;
    resizeRopeCanvas();
    // Sesuaikan posisi kartu relatif terhadap posisi istirahat baru
    cardX = cardX + (restX - prevRestX);
  });
}

/* ═══════════════════════════════════════════════════════════
   10. SMOOTH SCROLL UNTUK SEMUA LINK ANCHOR DI HALAMAN
   
   Fungsi ini menangkap SEMUA tag <a href="#..."> di luar navbar —
   termasuk tombol "Kenalan Yuk" dan "Hubungi Aku" di hero.
   
   Cara kerja:
   - Cari semua <a> yang href-nya diawali dengan "#"
   - Kalau belum punya event listener dari navbar, pasang satu
   - Pakai smoothScrollTo() yang sama supaya konsisten
   ═══════════════════════════════════════════════════════════ */
function initAnchorLinks() {
  // Ambil semua link anchor di halaman (href mulai dengan "#")
  // :not(.nav-link) = skip link navbar karena sudah dihandle di initNavbar()
  const allAnchors = document.querySelectorAll('a[href^="#"]:not(.nav-link)');

  allAnchors.forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href'); // contoh: "#about"

      // Kalau href cuma "#" (link kosong), abaikan
      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      // Cegah lompat langsung — kita yang handle scrollnya
      e.preventDefault();

      const NAV_HEIGHT = 72;
      const targetY = target.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;

      // Pakai fungsi smoothScrollTo yang sama dengan navbar
      smoothScrollTo(targetY, 750);
    });
  });
}

/* ═══════════════════════════════════════════════════════════
   11. INISIALISASI UTAMA
   
   Semua fungsi di atas dipanggil di sini saat halaman siap.
   'DOMContentLoaded' = event yang terjadi saat HTML selesai dimuat
   (lebih cepat dari 'load' yang menunggu gambar selesai juga)
   ═══════════════════════════════════════════════════════════ */

// Disable browser's automatic scroll restoration so refresh always
// starts at the top — not wherever the user last scrolled to
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

document.addEventListener('DOMContentLoaded', () => {
  // Force top again after DOM is ready (belt-and-suspenders)
  window.scrollTo(0, 0);

  // ─ Partikel ─
  resizeCanvas();           // Sesuaikan ukuran canvas
  initParticles();          // Buat partikel
  animateParticles();       // Mulai animasi partikel

  // ─ Bahasa: simpan konten asli lalu apply terjemahan ID (supaya state konsisten) ─
  snapshotOriginalContent();  // Simpan HTML asli sebelum ditimpa apapun
  applyTranslations();        // Apply translations['id'] supaya state selalu dari objek ini,
                              // bukan dari HTML hardcode — toggle jadi selalu konsisten

  // ─ Navbar ─
  initNavbar();             // Setup navbar + animasi klik

  // ─ Semua link anchor (termasuk tombol CTA hero) ─
  initAnchorLinks();        // "Kenalan Yuk" & "Hubungi Aku" jadi smooth scroll juga

  // ─ Scroll Animations ─
  initScrollAnimations();   // Setup animasi scroll

  // ─ Kartu Tali ─
  initRopeCard();           // Setup kartu Polaroid draggable

  // ─ Footer tahun ─
  // Isi tahun di footer secara otomatis (tidak perlu update manual setiap tahun!)
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = '© ' + new Date().getFullYear();

  // ─ Tracking posisi mouse (untuk partikel) ─
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  // ─ Resize handler ─
  window.addEventListener('resize', () => {
    resizeCanvas();       // Resize canvas partikel
    initParticles();      // Reset partikel (distribusi ulang)
  });

  // ─ Animasi muncul hero kiri saat load ─
  // Pastikan elemen hero kiri langsung terlihat
  setTimeout(() => {
    const heroLeft = document.querySelector('.hero-left');
    if (heroLeft) {
      heroLeft.style.opacity = '1';
      heroLeft.style.transform = 'translateY(0)';
    }
  }, 100);

});

/* ═══════════════════════════════════════════════════════════
   11. COIN FLIP — FOTO PROFIL

   Desktop : hover masuk → video, hover keluar → foto
   Mobile  : tap toggle (pointer: coarse detection)
   GIF dibiarkan loop sendiri — tidak disentuh sama sekali.
   ═══════════════════════════════════════════════════════════ */
(function initPhotoFlip() {
  const scene = document.getElementById('photoFlipScene');
  const card  = document.getElementById('photoFlipCard');
  if (!scene || !card) return;

  const DURATION = 900;
  const SPIN     = 540;

  let currentDeg  = 0;
  let isAnimating = false;
  let isHovered   = false;
  let rafId       = null;

  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

  card.style.transform = 'rotateY(0deg)';

  function ease(t) {
    if (t < 0.35) {
      const p = t / 0.35;
      return 0.35 * (p * p * p);
    }
    const p = (t - 0.35) / 0.65;
    return 0.35 + 0.65 * (1 - Math.pow(1 - p, 3));
  }

  function animate(fromDeg, toDeg, onDone) {
    if (rafId) cancelAnimationFrame(rafId);
    const startTime = performance.now();
    const delta     = toDeg - fromDeg;
    isAnimating     = true;

    function frame(now) {
      const t     = Math.min((now - startTime) / DURATION, 1);
      const eased = ease(t);
      card.style.transform = `rotateY(${fromDeg + delta * eased}deg)`;
      if (t < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        const landing = ((toDeg % 360) + 360) % 360;
        card.style.transform = `rotateY(${landing}deg)`;
        currentDeg  = landing;
        isAnimating = false;
        if (onDone) onDone();
      }
    }
    rafId = requestAnimationFrame(frame);
  }

  function showingVideo() { return Math.round(currentDeg) === 180; }

  function flipToVideo() {
    animate(currentDeg, currentDeg + SPIN, () => {
      if (!isTouchDevice && !isHovered) flipToPhoto();
    });
  }

  function flipToPhoto() {
    animate(currentDeg, currentDeg + SPIN, () => {
      if (!isTouchDevice && isHovered) flipToVideo();
    });
  }

  if (isTouchDevice) {
    // ── Mobile: touchstart → flip ke GIF (seperti mouseenter) ──
    //           touchend   → flip balik foto (seperti mouseleave)
    // Ini meniru perilaku hover desktop di layar sentuh.
    scene.addEventListener('touchstart', (e) => {
      e.preventDefault(); // Cegah delay 300ms & ghost click
      if (isAnimating) return;
      if (!showingVideo()) flipToVideo();
    }, { passive: false });

    const revertToPhoto = () => {
      if (isAnimating) return;
      if (showingVideo()) flipToPhoto();
    };

    scene.addEventListener('touchend',    revertToPhoto);
    scene.addEventListener('touchcancel', revertToPhoto);
  } else {
    scene.addEventListener('mouseenter', () => {
      isHovered = true;
      if (isAnimating) return;
      if (!showingVideo()) flipToVideo();
    });
    scene.addEventListener('mouseleave', () => {
      isHovered = false;
      if (isAnimating) return;
      if (showingVideo()) flipToPhoto();
    });
  }
})();


/* ═══════════════════════════════════════════════════════════
   12. SISTEM MUSIK — BG MUSIC + FAVORITE TRACKS
   
   ARSITEKTUR AUDIO (penting untuk dipahami):
   ─────────────────────────────────────────────
   Web Audio API hanya mengizinkan SATU MediaElementSourceNode
   per elemen <audio>. Kalau createMediaElementSource() dipanggil
   dua kali pada elemen yang sama → error → audio mati.

   Solusi: SATU AudioContext global, SATU analyser global.
   bgMusic dan favAudio bergantian di-route melalui analyser
   yang sama. Fungsi switchAudioSource() yang handle pergantian.
   ═══════════════════════════════════════════════════════════ */

// ── Elemen audio ──
const bgMusic     = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');

// ── State bg music ──
let musicEnabled = false;
let musicFadeRaf = null;
let _fadeGen     = 0;

const MUSIC_TARGET_VOLUME = 0.4;
const FADE_IN_DURATION    = 1800;
const FADE_OUT_DURATION   = 800;

// ── State favorite music ──
const favAudio      = new Audio();
favAudio.preload    = 'none';
favAudio.volume     = 0;
let currentFavTrack = -1;
let favIsPlaying    = false;
let favWasBgPlaying = false;
let favFadeRaf      = null;
let _favFadeGen     = 0;

/* ─────────────────────────────────────────────────────────────
   SHARED WEB AUDIO API — satu AudioContext untuk semuanya.
   bgMusic dan favAudio keduanya melalui satu analyser.
   ───────────────────────────────────────────────────────────── */
let sharedAudioCtx   = null;
let sharedAnalyser   = null;
let sharedDataArray  = null;
let bgSourceNode     = null;   // MediaElementSource untuk bgMusic
let favSourceNode    = null;   // MediaElementSource untuk favAudio
let audioInitDone    = false;

function initSharedAudio() {
  if (audioInitDone) return;
  try {
    sharedAudioCtx  = new (window.AudioContext || window.webkitAudioContext)();
    sharedAnalyser  = sharedAudioCtx.createAnalyser();
    sharedAnalyser.fftSize = 256;
    sharedAnalyser.smoothingTimeConstant = 0.6;
    sharedAnalyser.connect(sharedAudioCtx.destination);
    sharedDataArray = new Uint8Array(sharedAnalyser.frequencyBinCount);

    // Buat source node sekali saja — tidak bisa dibuat ulang
    if (bgMusic) {
      bgSourceNode = sharedAudioCtx.createMediaElementSource(bgMusic);
    }
    favSourceNode = sharedAudioCtx.createMediaElementSource(favAudio);

    audioInitDone = true;
  } catch(e) {
    console.warn('[Audio] Gagal init Web Audio API:', e);
  }
}

// Arahkan analyser ke sumber yang sedang aktif
function connectAnalyserTo(source) {
  if (!sharedAnalyser || !source) return;
  try {
    // Disconnect semua source dulu
    if (bgSourceNode)  { try { bgSourceNode.disconnect();  } catch(_) {} }
    if (favSourceNode) { try { favSourceNode.disconnect(); } catch(_) {} }
    // Reconnect source yang aktif ke analyser
    source.connect(sharedAnalyser);
  } catch(e) {}
}

async function ensureAudioCtxRunning() {
  if (!sharedAudioCtx) initSharedAudio();
  if (sharedAudioCtx && sharedAudioCtx.state === 'suspended') {
    await sharedAudioCtx.resume();
  }
}

/* ─────────────────────────────────────
   FADE VOLUME untuk bgMusic
   ───────────────────────────────────── */
function fadeVolume(toVolume, durationMs, onDone) {
  if (musicFadeRaf) { cancelAnimationFrame(musicFadeRaf); musicFadeRaf = null; }
  if (!bgMusic) return;
  const myGen      = ++_fadeGen;
  const fromVolume = bgMusic.volume;
  const startTime  = performance.now();
  const delta      = toVolume - fromVolume;
  if (Math.abs(delta) < 0.001) { bgMusic.volume = toVolume; if (onDone) onDone(); return; }
  function step(now) {
    if (_fadeGen !== myGen) return;
    const t = Math.min((now - startTime) / durationMs, 1);
    const e = t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t+2, 3)/2;
    bgMusic.volume = Math.max(0, Math.min(1, fromVolume + delta * e));
    if (t < 1) { musicFadeRaf = requestAnimationFrame(step); }
    else { bgMusic.volume = toVolume; musicFadeRaf = null; if (onDone) onDone(); }
  }
  musicFadeRaf = requestAnimationFrame(step);
}

/* ─────────────────────────────────────
   FADE VOLUME untuk favAudio
   ───────────────────────────────────── */
function fadeFavVolume(toVol, ms) {
  if (favFadeRaf) { cancelAnimationFrame(favFadeRaf); favFadeRaf = null; }
  const gen   = ++_favFadeGen;
  const from  = favAudio.volume;
  const delta = toVol - from;
  if (Math.abs(delta) < 0.001) { favAudio.volume = toVol; return; }
  const t0 = performance.now();
  function step(now) {
    if (_favFadeGen !== gen) return;
    const p = Math.min((now - t0) / ms, 1);
    const e = p < 0.5 ? 4*p*p*p : 1 - Math.pow(-2*p+2, 3)/2;
    favAudio.volume = Math.max(0, Math.min(1, from + delta * e));
    if (p < 1) favFadeRaf = requestAnimationFrame(step);
    else { favAudio.volume = toVol; favFadeRaf = null; }
  }
  favFadeRaf = requestAnimationFrame(step);
}

/* ─────────────────────────────────────
   BG MUSIC: start / pause / stop / toggle
   ───────────────────────────────────── */
function startMusic() {
  if (!bgMusic) return;
  ensureAudioCtxRunning().then(() => {
    // Route bgMusic through analyser
    connectAnalyserTo(bgSourceNode);
    bgMusic.volume = 0;
    bgMusic.play().then(() => {
      musicEnabled = true;
      updateMusicUI();
      fadeVolume(MUSIC_TARGET_VOLUME, FADE_IN_DURATION);
      if (typeof updateSpectrumState === 'function') updateSpectrumState(true);
    }).catch(err => {
      musicEnabled = false;
      updateMusicUI();
      console.warn('[bgMusic] play() failed:', err.message);
    });
  });
}

function pauseMusic() {
  if (!bgMusic) return;
  fadeVolume(0, FADE_OUT_DURATION, () => {
    bgMusic.pause();
    musicEnabled = false;
    updateMusicUI();
    if (typeof updateSpectrumState === 'function') updateSpectrumState(false);
  });
}

function stopBgMusicImmediate() {
  if (!bgMusic) return;
  if (musicFadeRaf) { cancelAnimationFrame(musicFadeRaf); musicFadeRaf = null; }
  ++_fadeGen;
  bgMusic.volume = 0;
  bgMusic.pause();
  musicEnabled   = false;
  updateMusicUI();
}

function toggleMusic() {
  if (musicEnabled) { pauseMusic(); } else { startMusic(); }
}

function updateMusicUI() {
  if (!musicToggle) return;
  if (musicEnabled) {
    musicToggle.classList.add('playing');
    musicToggle.title = 'Matikan musik';
  } else {
    musicToggle.classList.remove('playing');
    musicToggle.title = 'Nyalakan musik';
  }
}

/* ═══════════════════════════════════════════════════════════
   ENTRY SEQUENCE — Greeting Card + Tear Split Reveal
   ─────────────────────────────────────────────────────
   Flow:
   1. Click "enter" → entry overlay disappears instantly (display:none)
   2. Greeting card is ALREADY visible underneath (no fade, clean cut)
   3. Content staggers in with staggered animations
   4. After reading time (~3.5s), the two halves tear apart:
      top half slides up / bottom half slides down carrying the
      actual rendered text with them (clip-path halves)
   5. Homepage is revealed in the middle gap
   ═══════════════════════════════════════════════════════════ */

/* ── Random motivational quotes ── */
const MOTIVATIONAL_QUOTES = [
  { text: "Mulailah dari mana kamu berada. Gunakan apa yang kamu punya. Lakukan apa yang kamu bisa.", author: "Arthur Ashe" },
  { text: "Setiap hari adalah kesempatan baru untuk menjadi lebih baik dari kemarin.", author: "Zan's Himself" },
  { text: "Kesuksesan bukan tentang seberapa jauh kamu berlari, tapi seberapa kuat kamu bangkit setelah jatuh.", author: "Zan's Mother" },
  { text: "Jangan hitung hari-harimu, buat setiap harinya berarti.", author: "Muhammad Ali" },
  { text: "Hal-hal besar tidak dilakukan dengan dorongan sesaat, tapi oleh akumulasi hal-hal kecil.", author: "Vincent Van Gogh" },
  { text: "Hidup ini singkat. Lakukan hal yang membuatmu tersenyum.", author: "Zan's PW" },
  { text: "Kamu tidak harus hebat untuk memulai, tapi kamu harus memulai untuk menjadi hebat.", author: "Zig Ziglar" },
  { text: "Percayalah pada dirimu sendiri dan semua yang kamu miliki.", author: "Christian D. Larson" },
  { text: "Satu-satunya cara untuk melakukan pekerjaan yang baik adalah mencintai apa yang kamu kerjakan.", author: "Steve Jobs" },
  { text: "Impian tanpa tindakan hanya akan tetap menjadi impian.", author: "Zan's Himself" },
  { text: "Di balik setiap kesulitan, selalu ada kemudahan.", author: "Al-Qur'an, 94:5" },
  { text: "Kode yang baik adalah kode yang bisa dibaca oleh manusia, bukan hanya mesin.", author: "Martin Fowler" },
  { text: "Jalan terbaik untuk memprediksi masa depan adalah dengan menciptakannya.", author: "Abraham Lincoln" },
  { text: "Jangan takut gagal. Takutlah jika kamu tidak pernah mencoba.", author: "Zan's Mother" },
  { text: "Kreativitas adalah kecerdasan yang sedang bersenang-senang.", author: "Albert Einstein" },
];

function getRandomQuote() {
  return MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];
}

/* ── Time-of-day data ── */
function getTimeGreeting() {
  const h = new Date().getHours();
  if (h >= 4  && h < 6)  return { emoji:'🌄', chip:'Selamat Subuh!',  main:'SELAMAT SUBUH',    tagline:'Semoga harimu dimulai dengan penuh berkah...' };
  if (h >= 6  && h < 10) return { emoji:'☀️', chip:'Selamat Pagi!',   main:'SELAMAT PAGI',     tagline:'Semangat memulai hari yang luar biasa...' };
  if (h >= 10 && h < 12) return { emoji:'🌤️', chip:'Halo, Pagi!',     main:'HALO, PAGI!',      tagline:'Masih pagi, masih banyak hal yang bisa dilakukan...' };
  if (h >= 12 && h < 14) return { emoji:'🌞', chip:'Selamat Siang!',  main:'SELAMAT SIANG',    tagline:'Istirahat sejenak sambil eksplor web ini...' };
  if (h >= 14 && h < 16) return { emoji:'⛅', chip:'Selamat Siang!',  main:'HAI, SIANG!',      tagline:'Semoga aktivitasmu hari ini berjalan lancar...' };
  if (h >= 16 && h < 18) return { emoji:'🌇', chip:'Selamat Sore!',   main:'SELAMAT SORE',     tagline:'Waktu yang tepat untuk sedikit bersantai...' };
  if (h >= 18 && h < 20) return { emoji:'🌆', chip:'Selamat Petang!', main:'SELAMAT PETANG',   tagline:'Malam segera tiba, selamat beristirahat...' };
  if (h >= 20 && h < 22) return { emoji:'🌙', chip:'Selamat Malam!',  main:'SELAMAT MALAM',    tagline:'Malam yang tenang untuk menjelajah...' };
  if (h >= 22)            return { emoji:'🌛', chip:'Selamat Malam!',  main:'MALAM YANG SUNYI', tagline:'Masih terjaga? Terima kasih sudah mampir...' };
  /* 0–4 AM */             return { emoji:'⭐', chip:'Selamat Tengah Malam!',  main:'TENGAH MALAM',     tagline:'Jam segini masih online? Respect banget aku wok 🤙' };
}

/* ── Populate BOTH halves of the greeting card ── */
function populateGreetCard() {
  const t = getTimeGreeting();
  const q = getRandomQuote();

  // Helper: set textContent on an element by id, silently skip if missing
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

  // Populate A (top half) and B (bottom half) — identical content
  ['A', 'B'].forEach(s => {
    set('gcChipIcon'   + s, t.emoji);
    set('gcChipText'   + s, t.chip);
    set('gcGreeting'   + s, t.main);
    set('gcTagline'    + s, t.tagline);
    set('gcQuoteText'  + s, q.text);
    set('gcQuoteAuthor'+ s, '— ' + q.author);
  });

  // Update the entry overlay chip too
  set('entryGreetingTime', t.emoji);
  set('entryGreetingText', t.chip);
}

/* ── Main entry function ── */
function enterSite(withMusic) {
  // ── Username gate ──────────────────────────────────────────────
  // Tampilkan popup username jika belum pernah set (first visit)
  if (!localStorage.getItem('zanpw_username')) {
    window._zanpwUnameCallback = () => enterSite(withMusic);
    const unOv = document.getElementById('unameOverlay');
    const closeBtnEl = document.getElementById('unameCloseBtn');
    if (unOv) {
      // First visit: sembunyikan X button
      if (closeBtnEl) closeBtnEl.style.display = 'none';
      unOv.classList.add('active');
      setTimeout(() => {
        const inp = document.getElementById('unameInput');
        if (inp) inp.focus();
      }, 420);
    }
    return;
  }
  // ──────────────────────────────────────────────────────────────
  const entryOverlay = document.getElementById('entryOverlay');
  const greetCard    = document.getElementById('greetCard');
  if (!entryOverlay) return;
  if (entryOverlay.classList.contains('dismissing') || entryOverlay.classList.contains('hidden')) return;

  // ── TIMING ───────────────────────────────────────────────────
  // T+0      Entry overlay gone instantly (hidden class, no fade)
  //          Greet card is revealed underneath — already visible
  //          Content begins staggered entrance animations
  // T+~2000  All content has staggered in, user reads quote
  // T+3600   Tear split fires: top half slides up, bottom down
  //          carrying the text with them (600ms animation)
  // T+4100   Homepage fully revealed → unlock scroll
  // T+4200   Start music (after unlock)
  // T+4500   Remove greet card from layout
  // ─────────────────────────────────────────────────────────────

  // Step 1: instantly hide entry overlay, reveal greeting card
  entryOverlay.classList.add('hidden');
  document.body.classList.add('scroll-locked'); // keep locked during greeting

  // Beri tahu achievement timer bahwa user sudah masuk situs
  document.dispatchEvent(new CustomEvent('zanpw:siteEntered'));

  if (!greetCard) {
    document.body.classList.remove('scroll-locked');
    if (withMusic) startMusic();
    return;
  }

  // Greeting card is already visible (gc-active set at page load),
  // just trigger content entrance animations now
  greetCard.classList.add('gc-enter');

  // Start music immediately when quote page appears
  if (withMusic) startMusic();

  // Step 2: trigger tear split after reading time
  // Tanpa musik = lebih cepat (1800ms), dengan musik = normal (5200ms)
  const splitDelay  = withMusic ? 5200 : 2800;
  const doneDelay   = withMusic ? 8400 : 6000;

  setTimeout(() => {
    greetCard.classList.add('gc-splitting');
    document.body.classList.remove('scroll-locked');
    greetCard.style.pointerEvents = 'none';
  }, splitDelay);

  // Step 5: remove greet card entirely
  setTimeout(() => {
    greetCard.classList.add('gc-done');
  }, doneDelay);
}

(function initEntryOverlay() {
  const overlay = document.getElementById('entryOverlay');
  if (!overlay) return;
  document.body.classList.add('scroll-locked');

  // Populate greeting card content (both halves) before entry overlay appears
  populateGreetCard();

  // Pre-activate the greeting card so it's sitting visible
  // beneath the entry overlay (z-index keeps entry on top)
  const greetCard = document.getElementById('greetCard');
  if (greetCard) greetCard.classList.add('gc-active');

  // Klik sembarang tempat dinonaktifkan — user harus tekan salah satu tombol
  const entryCanvas = document.getElementById('entryCanvas');
  if (!entryCanvas) return;
  const entryCtx = entryCanvas.getContext('2d');
  let entryParticles = [];
  const ENTRY_PARTICLE_COUNT = 50;
  function resizeEntryCanvas() {
    entryCanvas.width  = window.innerWidth;
    entryCanvas.height = window.innerHeight;
  }
  class EntryParticle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * entryCanvas.width;
      this.y = Math.random() * entryCanvas.height;
      this.size = Math.random() * 1.5 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.35;
      this.speedY = (Math.random() - 0.5) * 0.35;
      this.opacity = Math.random() * 0.4 + 0.05;
      this.blinkSpeed = Math.random() * 0.004 + 0.002;
      this.blinkDir = Math.random() > 0.5 ? 1 : -1;
    }
    update() {
      this.x += this.speedX; this.y += this.speedY;
      this.opacity += this.blinkSpeed * this.blinkDir;
      if (this.opacity >= 0.45) this.blinkDir = -1;
      if (this.opacity <= 0.02) this.blinkDir = 1;
      if (this.x < 0) this.x = entryCanvas.width;
      if (this.x > entryCanvas.width) this.x = 0;
      if (this.y < 0) this.y = entryCanvas.height;
      if (this.y > entryCanvas.height) this.y = 0;
    }
    draw() {
      entryCtx.beginPath();
      entryCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      entryCtx.fillStyle = `rgba(255,255,255,${this.opacity})`;
      entryCtx.fill();
    }
  }
  resizeEntryCanvas();
  for (let i = 0; i < ENTRY_PARTICLE_COUNT; i++) entryParticles.push(new EntryParticle());
  let entryAnimRunning = true;
  function animateEntryParticles() {
    if (!entryAnimRunning) return;
    entryCtx.clearRect(0, 0, entryCanvas.width, entryCanvas.height);
    for (const p of entryParticles) { p.update(); p.draw(); }
    requestAnimationFrame(animateEntryParticles);
  }
  animateEntryParticles();
  overlay.addEventListener('transitionend', () => {
    if (overlay.classList.contains('dismissing')) entryAnimRunning = false;
  }, { once: true });
  window.addEventListener('resize', resizeEntryCanvas);
})();

/* ═══════════════════════════════════════════════════════════
   13. FAVORITE MUSIC PLAYER
   ═══════════════════════════════════════════════════════════ */

function fmtTime(sec) {
  if (!isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function getTrackData(index) {
  const card = document.querySelector(`.music-card[data-track="${index}"]`);
  if (!card) return null;
  // Cover is stored on the vinyl-label's background-image
  const labelEl = card.querySelector('.vinyl-label');
  let cover = null;
  if (labelEl) {
    const bg = labelEl.style.backgroundImage;
    const m  = bg.match(/url\(['"]?([^'"]+)['"]?\)/);
    if (m) cover = m[1];
  }
  return {
    src:    card.dataset.src,
    title:  card.dataset.title,
    artist: card.dataset.artist,
    genre:  card.dataset.genre,
    cover,
    icon:   '🎵',
  };
}

/* ── Vinyl spin helpers ── */
function setVinylSpin(index, spinning) {
  const disc = document.querySelector(`#vinyl${index} .vinyl-disc`);
  if (disc) disc.classList.toggle('spinning', spinning);
}
function stopAllVinyls() {
  document.querySelectorAll('.vinyl-disc').forEach(d => d.classList.remove('spinning'));
}

/* ── Toast notification ── */
let _toastTimer = null;
function showNowPlayingToast(track) {
  const toast      = document.getElementById('nowPlayingToast');
  const titleEl    = document.getElementById('toastTitle');
  const artistEl   = document.getElementById('toastArtist');
  const labelEl    = document.getElementById('toastVinylLabel');
  const discEl     = document.getElementById('toastVinylDisc');
  if (!toast) return;

  // Fill content
  if (titleEl)  titleEl.textContent  = track.title;
  if (artistEl) artistEl.textContent = track.artist;
  if (labelEl)  labelEl.style.backgroundImage = track.cover ? `url('${track.cover}')` : '';
  if (discEl)   discEl.classList.add('spinning');

  // Show
  clearTimeout(_toastTimer);
  toast.classList.add('show');

  // Auto-hide after 3.5s
  _toastTimer = setTimeout(() => {
    toast.classList.remove('show');
    if (discEl) discEl.classList.remove('spinning');
  }, 3500);
}

function resetAllCards() {
  document.querySelectorAll('.music-card').forEach(card => {
    card.classList.remove('active', 'playing');
    const idx   = card.dataset.track;
    const btn   = document.getElementById(`playBtn${idx}`);
    const waves = document.getElementById(`waves${idx}`);
    if (btn)   btn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
    if (waves) waves.classList.remove('active');
  });
  stopAllVinyls();
}

function updatePlaybar(track) {
  const playbar = document.getElementById('musicPlaybar');
  if (!playbar) return;
  if (!track) { playbar.classList.remove('visible'); return; }
  playbar.classList.add('visible');
  document.getElementById('playbarTitle').textContent  = track.title;
  document.getElementById('playbarArtist').textContent = track.artist;
  const artEl     = document.getElementById('playbarArt');
  const artIconEl = document.getElementById('playbarArtIcon');
  if (track.cover) {
    artEl.style.backgroundImage    = `url('${track.cover}')`;
    artEl.style.backgroundSize     = 'cover';
    artEl.style.backgroundPosition = 'center';
    if (artIconEl) artIconEl.style.display = 'none';
  } else {
    artEl.style.backgroundImage = '';
    if (artIconEl) { artIconEl.style.display = ''; artIconEl.textContent = track.icon; }
  }
  const genreEl = document.getElementById('playbarGenre');
  if (genreEl) {
    genreEl.textContent = track.genre;
    genreEl.className   = 'playbar-genre';
    if (track.genre === 'Lo-Fi') genreEl.classList.add('genre-lofi');
    else if (track.genre === 'Indie') genreEl.classList.add('genre-indie');
  }
}

function updatePlaybarBtn(playing) {
  const btn = document.getElementById('playbarPlayBtn');
  if (!btn) return;
  btn.classList.toggle('paused', playing);
}

/* ─────────────────────────────────────
   PLAY a favorite track
   ───────────────────────────────────── */
function playFavoriteTrack(index) {
  const track = getTrackData(index);
  if (!track) return;

  // Save bg music state and stop it — only when coming from fully stopped state
  if (currentFavTrack === -1) {
    favWasBgPlaying = musicEnabled || (bgMusic && !bgMusic.paused && bgMusic.volume > 0);
    stopBgMusicImmediate();
  }

  // Cancel any in-flight fav fade
  if (favFadeRaf) { cancelAnimationFrame(favFadeRaf); favFadeRaf = null; }
  ++_favFadeGen;

  const resumingSame = (currentFavTrack === index);
  currentFavTrack    = index;

  ensureAudioCtxRunning().then(() => {
    // Route favAudio through the shared analyser
    connectAnalyserTo(favSourceNode);

    if (!resumingSame) {
      favAudio.src = track.src;
    }
    favAudio.volume = 0;

    favAudio.play().then(() => {
      favIsPlaying = true;
      fadeFavVolume(0.8, 500);
      if (typeof updateSpectrumState === 'function') updateSpectrumState(true);
    }).catch(err => {
      console.warn('[FavMusic] play() failed:', err.message);
      favIsPlaying = false;
    });
  });

  // Update UI immediately
  resetAllCards();
  const card = document.querySelector(`.music-card[data-track="${index}"]`);
  if (card) {
    card.classList.add('active', 'playing');
    const btn   = document.getElementById(`playBtn${index}`);
    const waves = document.getElementById(`waves${index}`);
    if (btn)   btn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>';
    if (waves) waves.classList.add('active');
  }
  setVinylSpin(index, true);
  if (!resumingSame) showNowPlayingToast(track);
  updatePlaybar(track);
  updatePlaybarBtn(true);
}

/* ─────────────────────────────────────
   PAUSE favorite (keep position)
   ───────────────────────────────────── */
function pauseFavoriteTrack() {
  favAudio.pause();
  favIsPlaying = false;
  const card = document.querySelector(`.music-card[data-track="${currentFavTrack}"]`);
  if (card) {
    card.classList.remove('playing');
    card.classList.add('active');
    const btn   = document.getElementById(`playBtn${currentFavTrack}`);
    const waves = document.getElementById(`waves${currentFavTrack}`);
    if (btn)   btn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
    if (waves) waves.classList.remove('active');
  }
  setVinylSpin(currentFavTrack, false);
  updatePlaybarBtn(false);
  if (typeof updateSpectrumState === 'function') updateSpectrumState(false);
}

/* ─────────────────────────────────────
   STOP (✕ button) — fully stop and resume bgMusic
   ───────────────────────────────────── */
function stopFavoriteTrack() {
  // Stop fav audio completely
  if (favFadeRaf) { cancelAnimationFrame(favFadeRaf); favFadeRaf = null; }
  ++_favFadeGen;
  favAudio.pause();
  favAudio.currentTime = 0;
  favAudio.volume  = 0;
  favIsPlaying     = false;
  currentFavTrack  = -1;

  // Reset UI
  resetAllCards();
  const artEl     = document.getElementById('playbarArt');
  const artIconEl = document.getElementById('playbarArtIcon');
  if (artEl)     artEl.style.backgroundImage = '';
  if (artIconEl) { artIconEl.style.display = ''; artIconEl.textContent = '🎵'; }
  updatePlaybar(null);
  if (typeof updateSpectrumState === 'function') updateSpectrumState(false);

  // Resume bgMusic if it was playing before fav started
  if (favWasBgPlaying) {
    favWasBgPlaying = false;
    ensureAudioCtxRunning().then(() => {
      // Switch analyser back to bgMusic source
      connectAnalyserTo(bgSourceNode);
      if (musicFadeRaf) { cancelAnimationFrame(musicFadeRaf); musicFadeRaf = null; }
      ++_fadeGen;
      musicEnabled  = false;
      bgMusic.volume = 0;
      bgMusic.play().then(() => {
        musicEnabled = true;
        updateMusicUI();
        fadeVolume(MUSIC_TARGET_VOLUME, FADE_IN_DURATION);
        if (typeof updateSpectrumState === 'function') updateSpectrumState(true);
      }).catch(err => console.warn('[bgMusic] resume after fav failed:', err.message));
    });
  }
}

function toggleFavoriteTrack(index) {
  if (currentFavTrack === index && favIsPlaying) {
    pauseFavoriteTrack();
  } else {
    playFavoriteTrack(index);
  }
}

function prevFavoriteTrack() {
  const total = document.querySelectorAll('.music-card').length;
  playFavoriteTrack(currentFavTrack <= 0 ? total - 1 : currentFavTrack - 1);
}

function nextFavoriteTrack() {
  const total = document.querySelectorAll('.music-card').length;
  playFavoriteTrack((currentFavTrack + 1) % total);
}

function seekFavoriteTrack(e) {
  const bar = document.getElementById('playbarProgressBar');
  if (!bar || !favAudio.duration) return;
  const rect = bar.getBoundingClientRect();
  favAudio.currentTime = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)) * favAudio.duration;
}

// ── Progress bar updates ──
favAudio.addEventListener('timeupdate', () => {
  if (!favAudio.duration) return;
  const pct   = (favAudio.currentTime / favAudio.duration) * 100;
  const fill  = document.getElementById('playbarProgressFill');
  const thumb = document.getElementById('playbarProgressThumb');
  const cur   = document.getElementById('playbarCurrentTime');
  if (fill)  fill.style.width = pct + '%';
  if (thumb) thumb.style.left  = pct + '%';
  if (cur)   cur.textContent   = fmtTime(favAudio.currentTime);
});

favAudio.addEventListener('loadedmetadata', () => {
  const dur = document.getElementById('playbarDuration');
  if (dur) dur.textContent = fmtTime(favAudio.duration);
});

favAudio.addEventListener('ended', () => nextFavoriteTrack());

/* ═══════════════════════════════════════════════════════════
   14. PHOTO BEAT PULSE
   Reads audio energy every frame and sets --beat (0–1) on
   the photo flip scene so it scales + glows with the music.
   Works for both bgMusic and favAudio via sharedAnalyser.
   ═══════════════════════════════════════════════════════════ */
(function initPhotoPulse() {
  const scene = document.getElementById('photoFlipScene');
  if (!scene) return;

  let isActive  = false;
  let smoothed  = 0;          // smoothed energy value 0–1

  function updateSpectrumState(active) {
    isActive = active;
    if (active && sharedAudioCtx && sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume();
    }
    // When music stops, smoothly decay to zero
    if (!active) smoothed = 0;
  }
  window.updateSpectrumState = updateSpectrumState;

  function tick() {
    requestAnimationFrame(tick);

    let energy = 0;

    if (isActive && sharedAnalyser && sharedDataArray) {
      sharedAnalyser.getByteFrequencyData(sharedDataArray);
      // Full bass + mid range for maximum rhythm response
      const bins = Math.floor(sharedDataArray.length * 0.6);
      let sum = 0;
      for (let i = 0; i < bins; i++) sum += sharedDataArray[i];
      energy = (sum / bins) / 255;
      // Amplify and remap: push the signal into upper range
      energy = Math.min(1, Math.pow(energy * 2.8, 0.7));
    }

    // Very fast attack, quick decay — follows every beat clearly
    const attack = 0.75;
    const decay  = 0.30;
    smoothed += (energy - smoothed) * (energy > smoothed ? attack : decay);

    scene.style.setProperty('--beat', smoothed.toFixed(4));
  }

  tick();
})();



/* ═══════════════════════════════════════════════════════════
   SCROLL REVEAL — IntersectionObserver
   ─────────────────────────────────────────────────────────
   Auto-tags key elements with data-reveal + stagger delays,
   then observes them. No HTML changes needed.
   ═══════════════════════════════════════════════════════════ */
(function initScrollReveal() {
  // Skip if browser doesn't support IntersectionObserver
  if (!('IntersectionObserver' in window)) return;

  // ── 1. Auto-tag elements with reveal attributes ──────────
  // Each entry: { selector, reveal direction, base delay, stagger between siblings }
  const REVEAL_MAP = [
    // Section headers
    { sel: '.section-header',     dir: 'up',    delay: 0,   stagger: 0 },
    { sel: '.section-tag',        dir: 'up',    delay: 0,   stagger: 0 },
    { sel: '.section-title',      dir: 'up',    delay: 100, stagger: 0 },

    // About
    { sel: '.about-text p',       dir: 'up',    delay: 150, stagger: 80 },
    { sel: '.fact-card',          dir: 'scale', delay: 200, stagger: 80 },

    // Experience
    { sel: '.exp-item',           dir: 'left',  delay: 100, stagger: 100 },

    // Certificates
    { sel: '.cert-card',          dir: 'up',    delay: 100, stagger: 80 },

    // Music
    { sel: '.music-track',        dir: 'up',    delay: 100, stagger: 60 },
    { sel: '.music-player',       dir: 'scale', delay: 150, stagger: 0 },

    // Contact
    { sel: '.contact-card',       dir: 'up',    delay: 100, stagger: 100 },
    { sel: '.contact-form',       dir: 'up',    delay: 200, stagger: 0 },

    // Hero (subtle — already visible on load, just a soft entrance)
    { sel: '.hero-identity',      dir: 'up',    delay: 100, stagger: 0 },
    { sel: '.hero-right',         dir: 'right', delay: 200, stagger: 0 },

    // Bulletin / Papan Pesan
    { sel: '.bulletin-form-card', dir: 'up',    delay: 100, stagger: 0 },
    { sel: '.bulletin-board',     dir: 'up',    delay: 200, stagger: 0 },

    // Meme of the Month
    { sel: '.meme-video-wrap',    dir: 'up',    delay: 100, stagger: 0 },

    // Video Perkenalan
    { sel: '.video-wrapper',      dir: 'up',    delay: 100, stagger: 0 },
  ];

  REVEAL_MAP.forEach(({ sel, dir, delay, stagger }) => {
    // Group siblings by their parent so stagger is per-group
    const elements = Array.from(document.querySelectorAll(sel));
    const groups   = new Map();

    elements.forEach(el => {
      // Skip if already tagged
      if (el.hasAttribute('data-reveal')) return;
      const parent = el.parentElement;
      if (!groups.has(parent)) groups.set(parent, []);
      groups.get(parent).push(el);
    });

    groups.forEach(siblings => {
      siblings.forEach((el, i) => {
        el.setAttribute('data-reveal', dir === 'up' ? 'true' : dir);
        const d = delay + i * stagger;
        if (d > 0) el.setAttribute('data-delay', String(d));
      });
    });
  });

  // ── 2. Observe all tagged elements ───────────────────────
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // only animate once
      }
    });
  }, {
    threshold: 0.12,      // trigger when 12% of element is visible
    rootMargin: '0px 0px -40px 0px' // slight offset from bottom
  });

  document.querySelectorAll('[data-reveal]').forEach(el => {
    observer.observe(el);
  });

  // On touch/mobile use a lower threshold so elements trigger earlier
  const mobileObserver = window.matchMedia('(pointer: coarse)').matches
    ? new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            mobileObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' })
    : null;

  if (mobileObserver) {
    document.querySelectorAll('[data-reveal]').forEach(el => {
      observer.unobserve(el);
      mobileObserver.observe(el);
    });
  }
})();

/* ═══════════════════════════════════════════════════════════
   SKILL TOOLTIP
   ─────────────────────────────────────────────────────────
   Appears above any .tag[data-tip] on hover.
   Positioned dynamically so it never clips off-screen.
   ═══════════════════════════════════════════════════════════ */
(function initSkillTooltip() {
  const tooltip = document.getElementById('skillTooltip');
  const tipLabel = document.getElementById('skillTooltipLabel');
  const tipText  = document.getElementById('skillTooltipText');
  if (!tooltip || !tipLabel || !tipText) return;

  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  let hideTimer  = null;
  let activeTag  = null; // currently shown tag (touch only)

  /* ── Position & show tooltip above (or below) a tag ── */
  function show(tag) {
    clearTimeout(hideTimer);
    const text  = tag.getAttribute('data-tip');
    const label = tag.getAttribute('data-tip-label');
    if (!text) return;

    tipLabel.textContent = label || '';
    tipText.textContent  = text;

    tooltip.style.visibility = 'hidden';
    tooltip.style.display    = 'block';
    tooltip.classList.remove('is-visible');

    const tagRect = tag.getBoundingClientRect();
    const tipW    = tooltip.offsetWidth;
    const tipH    = tooltip.offsetHeight;
    const GAP     = 10;
    const pad     = 10;

    let left = tagRect.left + tagRect.width / 2 - tipW / 2;
    let top  = tagRect.top  - tipH - GAP;

    // Clamp horizontally
    left = Math.max(pad, Math.min(left, window.innerWidth - tipW - pad));

    // Flip below if not enough room above
    const arrow = tooltip.querySelector('.skill-tooltip-arrow');
    if (top < pad) {
      top = tagRect.bottom + GAP;
      arrow.style.top         = '-5px';
      arrow.style.bottom      = 'auto';
      arrow.style.borderRight = 'none';
      arrow.style.borderBottom= 'none';
      arrow.style.borderLeft  = '1px solid rgba(255,255,255,0.1)';
      arrow.style.borderTop   = '1px solid rgba(255,255,255,0.1)';
    } else {
      arrow.style.top         = 'auto';
      arrow.style.bottom      = '-5px';
      arrow.style.borderLeft  = '';
      arrow.style.borderTop   = '';
      arrow.style.borderRight = '1px solid rgba(255,255,255,0.1)';
      arrow.style.borderBottom= '1px solid rgba(255,255,255,0.1)';
    }

    tooltip.style.left       = left + 'px';
    tooltip.style.top        = top  + 'px';
    tooltip.style.visibility = 'visible';

    requestAnimationFrame(() => tooltip.classList.add('is-visible'));
  }

  function hide(immediate) {
    if (immediate) {
      tooltip.classList.remove('is-visible');
      activeTag = null;
    } else {
      hideTimer = setTimeout(() => {
        tooltip.classList.remove('is-visible');
        activeTag = null;
      }, 80);
    }
  }

  /* ── Mouse events (desktop) ── */
  if (!isTouch) {
    document.addEventListener('mouseover', e => {
      const tag = e.target.closest('.tag[data-tip]');
      if (tag) show(tag);
    });
    document.addEventListener('mouseout', e => {
      const tag = e.target.closest('.tag[data-tip]');
      if (tag) hide(false);
    });
  }

  /* ── Touch events (mobile) ── */
  if (isTouch) {
    document.addEventListener('touchstart', e => {
      const tag = e.target.closest('.tag[data-tip]');
      if (tag) {
        // Toggle: tap same tag = hide, tap new tag = show new
        if (activeTag === tag) {
          hide(true);
          e.preventDefault(); // prevent ghost click
          return;
        }
        activeTag = tag;
        show(tag);
        e.preventDefault(); // prevent ghost click
      } else {
        // Tapped outside — hide
        if (tooltip.classList.contains('is-visible')) {
          hide(true);
        }
      }
    }, { passive: false });
  }

  // Hide on scroll
  window.addEventListener('scroll', () => hide(true), { passive: true });
})();



/* ═══════════════════════════════════════════════════════════
   ACHIEVEMENT — "High-Value Respect"
   ─────────────────────────────────────────────────────────
   Muncul setelah user ada di halaman selama 2 menit aktif.
   Hanya 1x per sesi (sampai tab di-refresh / ditutup).
   Menggunakan sessionStorage → otomatis reset saat refresh.
   ═══════════════════════════════════════════════════════════ */
(function initAchievement() {
  const toast = document.getElementById('achievementToast');
  if (!toast) return;

  // sessionStorage: otomatis hilang saat tab ditutup / di-refresh
  const KEY = 'zanpw_ach_hvr_session';
  if (sessionStorage.getItem(KEY)) return; // sudah muncul sesi ini, skip

  const THRESHOLD = 2 * 60 * 1000; // 2 menit dalam ms
  let elapsed   = 0;
  let lastTick  = null;
  let ticker    = null;
  let triggered = false;
  let started   = false; // flag: timer hanya boleh jalan setelah user masuk situs

  function startTicking() {
    if (ticker || triggered || !started) return;
    lastTick = Date.now();
    ticker = setInterval(() => {
      if (document.hidden) return; // pause kalau tab tidak aktif
      elapsed += Date.now() - lastTick;
      lastTick = Date.now();
      if (elapsed >= THRESHOLD) {
        triggered = true;
        clearInterval(ticker);
        ticker = null;
        showAchievement();
      }
    }, 500);
  }

  function stopTicking() {
    if (ticker) { clearInterval(ticker); ticker = null; }
  }

  // Pause saat tab disembunyikan, lanjut saat kembali aktif
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopTicking();
    } else {
      if (!triggered && started) {
        lastTick = Date.now();
        startTicking();
      }
    }
  });

  // ── Tunggu user benar-benar masuk situs (klik tombol di entry overlay) ──
  // enterSite() memanggil event custom ini setelah overlay hilang
  document.addEventListener('zanpw:siteEntered', () => {
    if (triggered) return;
    started = true;
    startTicking();
  });

  // ── Achievement Sound (Web Audio API) ──
  function playAchievementSound() {
    try {
      const actx = new (window.AudioContext || window.webkitAudioContext)();
      function playNote(freq, startTime, duration, gainVal) {
        const osc  = actx.createOscillator();
        const gain = actx.createGain();
        osc.connect(gain);
        gain.connect(actx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, startTime);
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(gainVal, startTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
        osc.start(startTime);
        osc.stop(startTime + duration);
      }
      const t = actx.currentTime;
      playNote(523.25, t + 0.00, 0.18, 0.35); // C5
      playNote(659.25, t + 0.12, 0.18, 0.35); // E5
      playNote(783.99, t + 0.24, 0.18, 0.35); // G5
      playNote(1046.5, t + 0.36, 0.40, 0.30); // C6
      setTimeout(() => actx.close(), 1200);
    } catch (e) { /* skip jika AudioContext tidak didukung */ }
  }

  function showAchievement() {
    // Tandai sudah muncul di sesi ini
    sessionStorage.setItem(KEY, '1');

    playAchievementSound();

    // Tampilkan toast
    toast.classList.add('is-visible');

    // Auto-sembunyikan setelah 6 detik
    setTimeout(() => {
      toast.classList.add('is-hiding');
      setTimeout(() => {
        toast.classList.remove('is-visible', 'is-hiding');
      }, 500);
    }, 6000);
  }
})();

/* ═══════════════════════════════════════════════════════════
   VIDEO INTRO PLAYER
   ─────────────────────────────────────────────────────────
   Custom media player untuk section video perkenalan.
   - Play/Pause toggle + big play overlay
   - Backward / Forward 10 detik
   - Progress bar seekable + draggable
   - Mute toggle
   - Fullscreen
   - Saat video diputar → bg music pause
   - Saat video pause/end → bg music resume (jika sebelumnya aktif)
   ═══════════════════════════════════════════════════════════ */
(function initVideoPlayer() {
  const video       = document.getElementById('introVideo');
  const placeholder = document.getElementById('videoPlaceholder');
  const bigPlay     = document.getElementById('videoBigPlay');
  const playBtn     = document.getElementById('vpPlayBtn');
  const fill        = document.getElementById('vpProgressFill');
  const thumb       = document.getElementById('vpProgressThumb');
  const barWrap     = document.getElementById('vpProgressBar');
  const curTime     = document.getElementById('vpCurrentTime');
  const durTime     = document.getElementById('vpDuration');
  const volBtn      = document.getElementById('vpVolBtn');
  const fsBtn       = document.getElementById('vpFsBtn');
  const bgMusic     = document.getElementById('bgMusic');

  if (!video) return;

  // ── Pastikan video tidak muted dan volume penuh ──
  video.muted  = false;
  video.volume = 1;
  if (volBtn) volBtn.classList.remove('is-muted');
  function checkSrc() {
    const hasSrc = video.getAttribute('src') && video.getAttribute('src') !== '';
    if (placeholder) placeholder.style.display = hasSrc ? 'none' : 'flex';
    if (bigPlay)     bigPlay.style.display      = hasSrc ? 'flex' : 'none';
  }
  checkSrc();

  // ── Format seconds → m:ss ──
  function fmt(s) {
    if (isNaN(s)) return '0:00';
    const m   = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, '0')}`;
  }

  // ── BG music bridge ──
  let bgWasPlaying = false;

  function pauseBgMusic() {
    // Hanya bertindak kalau musik memang sedang playing
    if (bgMusic && !bgMusic.paused && bgMusic.volume > 0) {
      bgWasPlaying = true;
      // Fade out smooth selama 1 detik, lalu pause
      fadeVolume(0, 1000, () => {
        bgMusic.pause();
        musicEnabled = false;
        if (typeof updateMusicUI === 'function') updateMusicUI();
        if (typeof updateSpectrumState === 'function') updateSpectrumState(false);
      });
    }
  }
  window.pauseBgMusic  = pauseBgMusic;

  function resumeBgMusic() {
    // Resume hanya kalau musik memang sedang kita yang pause-kan karena video
    if (bgMusic && bgWasPlaying) {
      bgWasPlaying = false;
      // Pastikan AudioContext jalan dulu, lalu fade in
      ensureAudioCtxRunning().then(() => {
        connectAnalyserTo(bgSourceNode);
        bgMusic.volume = 0;
        bgMusic.play().then(() => {
          musicEnabled = true;
          if (typeof updateMusicUI === 'function') updateMusicUI();
          if (typeof updateSpectrumState === 'function') updateSpectrumState(true);
          // Fade in smooth selama 1.5 detik
          fadeVolume(MUSIC_TARGET_VOLUME, 1500);
        }).catch(() => {});
      });
    }
  }
  window.resumeBgMusic = resumeBgMusic;

  // ── Play / Pause ──
  window.videoTogglePlay = function () {
    if (!video.getAttribute('src') || video.getAttribute('src') === '') return;
    if (video.paused) { video.play(); } else { video.pause(); }
  };

  video.addEventListener('play', () => {
    if (playBtn) playBtn.classList.add('is-playing');
    if (bigPlay) bigPlay.style.opacity = '0';
    pauseBgMusic();
  });
  video.addEventListener('pause', () => {
    if (playBtn) playBtn.classList.remove('is-playing');
    if (bigPlay) bigPlay.style.opacity = '1';
    resumeBgMusic();
  });
  video.addEventListener('ended', () => {
    if (playBtn) playBtn.classList.remove('is-playing');
    if (bigPlay) bigPlay.style.opacity = '1';
    resumeBgMusic();
  });

  // ── Big play overlay click ──
  if (bigPlay) bigPlay.addEventListener('click', window.videoTogglePlay);

  // ── Skip forward / backward ──
  window.videoSkip = function (sec) {
    if (!video.getAttribute('src')) return;
    video.currentTime = Math.max(0, Math.min(video.duration || 0, video.currentTime + sec));
  };

  // ── Progress update ──
  video.addEventListener('timeupdate', () => {
    if (!video.duration) return;
    const pct = (video.currentTime / video.duration) * 100;
    if (fill)    fill.style.width  = pct + '%';
    if (thumb)   thumb.style.left  = pct + '%';
    if (curTime) curTime.textContent = fmt(video.currentTime);
  });
  video.addEventListener('loadedmetadata', () => {
    if (durTime) durTime.textContent = fmt(video.duration);
    checkSrc();
  });

  // ── Seek on click + drag ──
  if (barWrap) {
    function seek(e) {
      if (!video.duration) return;
      const rect = barWrap.getBoundingClientRect();
      const pct  = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      video.currentTime = pct * video.duration;
    }
    barWrap.addEventListener('click', seek);
    let dragging = false;
    barWrap.addEventListener('mousedown', () => { dragging = true; });
    document.addEventListener('mousemove', (e) => { if (dragging) seek(e); });
    document.addEventListener('mouseup',   () => { dragging = false; });
  }

  // ══ Volume Control ══════════════════════════════════════
  const volTrack      = document.getElementById('vpVolTrack');
  const volFill       = document.getElementById('vpVolFill');
  const volThumb      = document.getElementById('vpVolThumb');
  const volPct        = document.getElementById('vpVolPct');
  const volBackdrop   = document.getElementById('vpVolBackdrop');
  const volSheet      = document.getElementById('vpVolSheet');
  const volSheetTrack = document.getElementById('vpVolSheetTrack');
  const volSheetFill  = document.getElementById('vpVolSheetFill');
  const volSheetThumb = document.getElementById('vpVolSheetThumb');
  const volSheetPct   = document.getElementById('vpVolSheetPct');
  const volSheetIcon  = document.getElementById('vpVolSheetIcon');
  let lastVol = 1;

  function updateVolUI(val) {
    const pct   = Math.round(val * 100);
    const muted = val === 0 || video.muted;
    // Desktop slider
    if (volFill)       volFill.style.width       = pct + '%';
    if (volThumb)      volThumb.style.left        = pct + '%';
    if (volPct)        volPct.textContent         = pct + '%';
    // Mobile sheet
    if (volSheetFill)  volSheetFill.style.width   = pct + '%';
    if (volSheetThumb) volSheetThumb.style.left   = pct + '%';
    if (volSheetPct)   volSheetPct.textContent    = pct + '%';
    if (volSheetIcon)  volSheetIcon.textContent   = muted ? '🔇' : val < 0.4 ? '🔉' : '🔊';
    // Button icon state
    if (volBtn) {
      volBtn.classList.remove('is-muted', 'is-low');
      if (muted)          volBtn.classList.add('is-muted');
      else if (val < 0.4) volBtn.classList.add('is-low');
    }
    // Highlight active preset
    document.querySelectorAll('.vp-vol-preset-btn').forEach(btn => {
      const m = btn.getAttribute('onclick').match(/setVolPreset\(([^)]+)\)/);
      if (m) btn.classList.toggle('active', Math.abs(parseFloat(m[1]) - val) < 0.01);
    });
  }
  updateVolUI(1);

  function setVol(val) {
    video.muted  = val === 0;
    video.volume = val;
    if (val > 0) lastVol = val;
    updateVolUI(val);
  }

  // Mute toggle (dipakai di desktop klik icon)
  window.videoToggleMute = function () {
    setVol(video.muted || video.volume === 0 ? (lastVol > 0 ? lastVol : 1) : 0);
  };

  // Desktop: klik icon = mute toggle | Mobile: klik icon = buka sheet
  window.videoVolBtnClick = function () {
    if (window.matchMedia('(max-width:600px)').matches) openVolSheet();
    else window.videoToggleMute();
  };

  // Desktop drag
  let volDrag = false;
  function volSeek(cx) {
    if (!volTrack) return;
    const r = volTrack.getBoundingClientRect();
    setVol(Math.max(0, Math.min(1, (cx - r.left) / r.width)));
  }
  if (volTrack) {
    volTrack.addEventListener('mousedown',  e => { volDrag = true; volSeek(e.clientX); });
    volTrack.addEventListener('touchstart', e => { e.preventDefault(); volDrag = true; volSeek(e.touches[0].clientX); }, { passive: false });
    volTrack.addEventListener('touchmove',  e => { e.preventDefault(); if (volDrag) volSeek(e.touches[0].clientX); }, { passive: false });
    volTrack.addEventListener('touchend',   () => { volDrag = false; });
  }
  document.addEventListener('mousemove', e => { if (volDrag) volSeek(e.clientX); });
  document.addEventListener('mouseup',   () => { volDrag = false; });

  // Mobile bottom sheet (position:fixed di body, tidak terpotong overflow)
  function openVolSheet() {
    if (volSheet)   volSheet.classList.add('is-open');
    if (volBackdrop) volBackdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  window.closeVolSheet = function () {
    if (volSheet)   volSheet.classList.remove('is-open');
    if (volBackdrop) volBackdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  };
  window.setVolPreset = function (val) { setVol(val); };

  // Mobile sheet drag
  let sheetDrag = false;
  function sheetSeek(cx) {
    if (!volSheetTrack) return;
    const r = volSheetTrack.getBoundingClientRect();
    setVol(Math.max(0, Math.min(1, (cx - r.left) / r.width)));
  }
  if (volSheetTrack) {
    volSheetTrack.addEventListener('mousedown',  e => { sheetDrag = true; sheetSeek(e.clientX); });
    volSheetTrack.addEventListener('touchstart', e => { sheetDrag = true; sheetSeek(e.touches[0].clientX); }, { passive: true });
    volSheetTrack.addEventListener('touchmove',  e => { if (sheetDrag) sheetSeek(e.touches[0].clientX); }, { passive: true });
    volSheetTrack.addEventListener('touchend',   () => { sheetDrag = false; });
  }
  document.addEventListener('mousemove', e => { if (sheetDrag) sheetSeek(e.clientX); });
  document.addEventListener('mouseup',   () => { sheetDrag = false; });

  // ── Fullscreen ──
  window.videoToggleFullscreen = function () {
    const el = document.getElementById('videoSlot');
    if (!document.fullscreenElement) {
      (el.requestFullscreen || el.webkitRequestFullscreen || el.mozRequestFullScreen).call(el);
    } else {
      (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    }
  };
  document.addEventListener('fullscreenchange', () => {
    if (fsBtn) fsBtn.classList.toggle('is-fullscreen', !!document.fullscreenElement);
  });
})();

/* ═══════════════════════════════════════════════════════════
   VIDEO UPLOAD HANDLER
   ─────────────────────────────────────────────────────────
   Memungkinkan user upload video langsung dari browser.
   Menggunakan URL.createObjectURL() agar video langsung
   bisa diputar tanpa upload ke server.
   ═══════════════════════════════════════════════════════════ */
(function initVideoUpload() {
  const placeholder  = document.getElementById('videoPlaceholder');
  const uploadZone   = document.getElementById('videoUploadZone');
  const changeBtn    = document.getElementById('videoChangeBtn');
  const video        = document.getElementById('introVideo');
  const bigPlay      = document.getElementById('videoBigPlay');
  const durTime      = document.getElementById('vpDuration');

  if (!placeholder || !video) return;

  // ── Handle file dari input / drop ──
  window.handleVideoUpload = function (e) {
    const file = e.target.files?.[0];
    if (!file) return;
    loadVideoFile(file);
  };

  function loadVideoFile(file) {
    // Revoke URL lama kalau ada
    if (video._objectURL) {
      URL.revokeObjectURL(video._objectURL);
    }

    const url = URL.createObjectURL(file);
    video._objectURL = url;
    video.src = url;
    video.load();

    // Sembunyikan placeholder, tampilkan big play & change btn
    placeholder.style.display = 'none';
    if (bigPlay)    { bigPlay.style.display = 'flex'; bigPlay.style.opacity = '1'; }
    if (changeBtn)  { changeBtn.classList.add('is-visible'); }
    if (durTime)    { durTime.textContent = '0:00'; }

    // Reset progress
    const fill  = document.getElementById('vpProgressFill');
    const thumb = document.getElementById('vpProgressThumb');
    const cur   = document.getElementById('vpCurrentTime');
    if (fill)  fill.style.width = '0%';
    if (thumb) thumb.style.left = '0%';
    if (cur)   cur.textContent  = '0:00';
  }

  // ── Drag & Drop ──
  ['dragenter', 'dragover'].forEach(evt => {
    placeholder.addEventListener(evt, (e) => {
      e.preventDefault();
      placeholder.classList.add('drag-over');
    });
  });

  ['dragleave', 'dragend', 'drop'].forEach(evt => {
    placeholder.addEventListener(evt, () => {
      placeholder.classList.remove('drag-over');
    });
  });

  placeholder.addEventListener('drop', (e) => {
    e.preventDefault();
    const file = e.dataTransfer?.files?.[0];
    if (file && file.type.startsWith('video/')) {
      loadVideoFile(file);
    }
  });
})();

/* ═══════════════════════════════════════════════════════════
   SKILLS PROGRESS BAR ANIMATION
   Bars animate in when they scroll into view.
   ═══════════════════════════════════════════════════════════ */
(function initSkillBars() {
  const items = document.querySelectorAll('.skill-item');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const item = entry.target;
        item.classList.add('in-view');
        const fill = item.querySelector('.skill-bar-fill');
        if (fill) fill.classList.add('animated');
        observer.unobserve(item);
      }
    });
  }, { threshold: 0.3 });

  items.forEach(item => observer.observe(item));
})();

/* ═══════════════════════════════════════════════════════════
   BULLETIN BOARD  (v5 — custom modal + clear-all + delete fix)
   ═══════════════════════════════════════════════════════════════ */

/* ── Custom Modal (pengganti alert/confirm biasa) ───────────── */
const ZanModal = (() => {
  const backdrop  = document.getElementById('zanpwModalBackdrop');
  const iconEl    = document.getElementById('zanpwModalIcon');
  const titleEl   = document.getElementById('zanpwModalTitle');
  const descEl    = document.getElementById('zanpwModalDesc');
  const cancelBtn = document.getElementById('zanpwModalCancel');
  const confirmBtn= document.getElementById('zanpwModalConfirm');
  const iconRing  = document.querySelector('.zanpw-modal-icon-ring');

  let _resolve = null;

  function open({ icon='🗑️', title='Hapus?', desc='', confirmText='Hapus', cancelText='Batal', type='danger' }) {
    iconEl.textContent     = icon;
    titleEl.textContent    = title;
    descEl.textContent     = desc;
    confirmBtn.textContent = confirmText;
    cancelBtn.textContent  = cancelText;
    confirmBtn.className   = 'zanpw-modal-btn zanpw-btn-confirm' + (type === 'info' ? ' is-info' : '');
    backdrop.classList.add('is-open');
    return new Promise(resolve => { _resolve = resolve; });
  }

  function close(result) {
    backdrop.classList.remove('is-open');
    if (_resolve) { _resolve(result); _resolve = null; }
  }

  cancelBtn.addEventListener('click',  () => close(false));
  confirmBtn.addEventListener('click', () => close(true));
  backdrop.addEventListener('click', e => { if (e.target === backdrop) close(false); });
  document.addEventListener('keydown', e => {
    if (!backdrop.classList.contains('is-open')) return;
    if (e.key === 'Escape') close(false);
    if (e.key === 'Enter')  close(true);
  });

  return { open };
})();

(function initMemePlayer() {
  const video   = document.getElementById('memeVideo');
  const playBtn = document.getElementById('memePlayBtn');
  const wrap    = video ? video.closest('.meme-video-wrap') : null;
  if (!video || !playBtn || !wrap) return;

  // Click wrap → toggle play/pause
  wrap.addEventListener('click', () => {
    if (video.paused) { video.play(); }
    else              { video.pause(); }
  });

  // Play → hide button + fade out bg music
  video.addEventListener('play', () => {
    playBtn.classList.add('hidden');
    if (typeof window.pauseBgMusic === 'function') window.pauseBgMusic();
  });

  // Pause → show button + fade in bg music
  video.addEventListener('pause', () => {
    playBtn.classList.remove('hidden');
    if (typeof window.resumeBgMusic === 'function') window.resumeBgMusic();
  });

  // Ended → show button + fade in bg music
  video.addEventListener('ended', () => {
    playBtn.classList.remove('hidden');
    if (typeof window.resumeBgMusic === 'function') window.resumeBgMusic();
  });
})();

(function initBulletinBoard() {

  const FIREBASE_URL = 'https://personalweb-zan-default-rtdb.asia-southeast1.firebasedatabase.app';
  const BASE         = `${FIREBASE_URL}/bulletin`;
  const ENDPOINT     = `${BASE}.json`;
  const TOKEN_KEY    = 'zanpw_blt_tokens';

  const nameInput   = document.getElementById('bulletinName');
  const msgInput    = document.getElementById('bulletinMsg');
  const submitBtn   = document.getElementById('bulletinSubmit');
  const statusEl    = document.getElementById('bulletinStatus');
  const listEl      = document.getElementById('bulletinList');
  const loadingEl   = document.getElementById('bulletinLoading');
  const emptyEl     = document.getElementById('bulletinEmpty');
  const charCountEl = document.getElementById('bulletinCharCount');
  if (!nameInput || !msgInput) return;

  /* ── Username from saved value ──────────────────────── */
  // nameInput is now a hidden field; its value is set by initUsernameSystem → updateChip
  // Ensure it's populated on init
  const _savedUsername = localStorage.getItem('zanpw_username') || '';
  if (_savedUsername && nameInput) nameInput.value = _savedUsername;

  /* ── Reaction constants ──────────────────────────────────────── */
  // key = string disimpan di Firebase, emoji = yang ditampilkan
  const REACTIONS = [
    { key: 'like',  emoji: '👍' },
    { key: 'heart', emoji: '❤️' },
    { key: 'haha',  emoji: '😂' },
    { key: 'fire',  emoji: '🔥' },
    { key: 'wow',   emoji: '😮' },
  ];
  const REACT_STORE = 'zanpw_reacts'; // { "msgId:key": true }

  function getMyReacts() {
    try { return JSON.parse(localStorage.getItem(REACT_STORE) || '{}'); } catch { return {}; }
  }
  function setMyReact(msgId, key, val) {
    const r = getMyReacts();
    const k = `${msgId}:${key}`;
    if (val) r[k] = true; else delete r[k];
    localStorage.setItem(REACT_STORE, JSON.stringify(r));
  }
  function hasMyReact(msgId, key) {
    return !!getMyReacts()[`${msgId}:${key}`];
  }
  function getUserId() {
    let id = localStorage.getItem('zanpw_userid');
    if (!id) {
      id = 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      localStorage.setItem('zanpw_userid', id);
    }
    return id;
  }

  /* ── Toggle reaction (optimistic UI + Firebase) ─────────────── */
  async function toggleReaction(msgId, key) {
    const userId    = getUserId();
    const reacted   = hasMyReact(msgId, key);
    const path      = `${BASE}/${msgId}/reactions/${key}/${userId}.json`;
    const card      = listEl.querySelector(`.blt-card[data-id="${msgId}"]`);
    const btn       = card?.querySelector(`.blt-react-btn[data-rkey="${key}"]`);
    const countSpan = btn?.querySelector('.blt-react-count');

    // Optimistic update
    if (btn && countSpan) {
      let cur = parseInt(countSpan.textContent) || 0;
      if (reacted) {
        cur = Math.max(0, cur - 1);
        btn.classList.remove('active');
      } else {
        cur++;
        btn.classList.add('active');
        btn.classList.add('react-pop');
        setTimeout(() => btn.classList.remove('react-pop'), 320);
      }
      countSpan.textContent = cur;
      countSpan.classList.add('count-bounce');
      setTimeout(() => countSpan.classList.remove('count-bounce'), 360);
    }
    setMyReact(msgId, key, !reacted);

    try {
      if (reacted) {
        await fetch(path, { method: 'DELETE' });
      } else {
        await fetch(path, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(true)
        });
      }
    } catch(e) {
      // Revert on error
      setMyReact(msgId, key, reacted);
    }
  }

  /* ── Render reactions row ────────────────────────────────────── */
  function renderReactions(msgId, reactionsData) {
    const wrap = document.createElement('div');
    wrap.className = 'blt-reactions';
    wrap.dataset.reactMsgid = msgId;

    REACTIONS.forEach(({ key, emoji }) => {
      const voters = (reactionsData && reactionsData[key]) ? reactionsData[key] : {};
      const count  = Object.values(voters).filter(Boolean).length;
      const active = hasMyReact(msgId, key);

      const btn = document.createElement('button');
      btn.className      = 'blt-react-btn' + (active ? ' active' : '');
      btn.dataset.rkey   = key;
      btn.title          = emoji;
      btn.innerHTML      = `<span class="blt-react-emoji">${emoji}</span><span class="blt-react-count">${count}</span>`;
      btn.addEventListener('click', () => toggleReaction(msgId, key));
      wrap.appendChild(btn);
    });
    return wrap;
  }

  /* ── Update reaction counts from fresh Firebase data ───────────
     Called by SSE listener and polling fallback                   */
  function refreshReactions(allData) {
    if (!allData) return;
    Object.entries(allData).forEach(([msgId, msg]) => {
      if (!msg || !msg.reactions) return;
      const card = listEl.querySelector(`.blt-card[data-id="${msgId}"]`);
      if (!card) return;
      const wrap = card.querySelector('.blt-reactions');
      if (!wrap) return;
      REACTIONS.forEach(({ key }) => {
        const btn       = wrap.querySelector(`.blt-react-btn[data-rkey="${key}"]`);
        if (!btn) return;
        const voters    = msg.reactions[key] || {};
        const newCount  = Object.values(voters).filter(Boolean).length;
        const countSpan = btn.querySelector('.blt-react-count');
        if (countSpan && parseInt(countSpan.textContent) !== newCount) {
          countSpan.textContent = newCount;
          countSpan.classList.add('count-bounce');
          setTimeout(() => countSpan.classList.remove('count-bounce'), 360);
        }
        // Keep active class in sync with localStorage
        const active = hasMyReact(msgId, key);
        btn.classList.toggle('active', active);
      });
    });
  }

  /* ═════════════════════════════════════════════════════
     REALTIME ENGINE — Firebase SSE + poll fallback
     ─────────────────────────────────────────────────────
     • Firebase RTDB streams SSE at the plain .json URL
       (no ?stream=true needed — EventSource triggers it)
     • On full-path update: diff IDs → add/remove cards
     • On sub-path update: refresh only that card's data
     • Polling fallback runs every 20 s as a safety net
  ═════════════════════════════════════════════════════ */
  let _knownIds    = new Set();   // IDs currently rendered
  let _sseActive   = false;       // true once SSE connected
  let _initDone    = false;       // skip first SSE dump (loadMessages already did it)

  /* ── Show "new message" pip in board topbar ── */
  function showNewMsgPip() {
    const topbar = document.querySelector('.bulletin-board-topbar');
    if (!topbar) return;
    let pip = topbar.querySelector('.blt-new-pip');
    if (pip) { pip.dataset.count = (parseInt(pip.dataset.count||0)+1); return; }
    pip = document.createElement('span');
    pip.className = 'blt-new-pip';
    pip.dataset.count = 1;
    pip.textContent = '● pesan baru';
    pip.style.cssText = `
      font-size:.75rem; font-weight:600; color:#10b981;
      animation: blt-pip-pulse 1.6s ease-in-out infinite;
      cursor:pointer; user-select:none;
    `;
    pip.addEventListener('click', () => {
      pip.remove();
      listEl.firstElementChild?.scrollIntoView({ behavior:'smooth', block:'nearest' });
    });
    topbar.appendChild(pip);
    // auto-hide after 12 s
    setTimeout(() => pip?.remove(), 12000);
  }

  /* ── Insert a brand-new card at the TOP of the list ── */
  function insertNewCard(msgId, msg) {
    if (_knownIds.has(msgId)) return; // already exists
    _knownIds.add(msgId);
    const card = renderCard(msgId, msg);
    card.style.opacity   = '0';
    card.style.transform = 'translateY(-12px)';
    card.style.transition = 'opacity .35s ease, transform .35s ease';
    listEl.prepend(card);
    // tiny defer so transition fires
    requestAnimationFrame(() => requestAnimationFrame(() => {
      card.style.opacity   = '1';
      card.style.transform = 'translateY(0)';
    }));
    emptyEl.style.display = 'none';
    updateCount();
    showNewMsgPip();
  }

  /* ── Remove a card that was deleted by another user ── */
  function removeCardById(msgId) {
    if (!_knownIds.has(msgId)) return;
    _knownIds.delete(msgId);
    const card = listEl.querySelector(`.blt-card[data-id="${msgId}"]`);
    if (!card) return;
    card.style.transition = 'opacity .3s, transform .3s';
    card.style.opacity    = '0';
    card.style.transform  = 'scale(.96)';
    setTimeout(() => {
      card.remove();
      updateCount();
      if (!listEl.querySelector('.blt-card')) emptyEl.style.display = 'flex';
    }, 320);
  }

  /* ── Full-snapshot diff: add new, remove deleted ── */
  function applyFullSnapshot(data) {
    if (!data) {
      // Board was wiped
      [..._knownIds].forEach(id => removeCardById(id));
      return;
    }
    const incoming = new Set(Object.keys(data));

    // New messages
    Object.entries(data)
      .sort(([,a],[,b]) => b.time - a.time)   // newest first
      .forEach(([id, msg]) => {
        if (!_knownIds.has(id)) insertNewCard(id, msg);
      });

    // Deleted messages
    [..._knownIds].forEach(id => {
      if (!incoming.has(id)) removeCardById(id);
    });

    // Update reactions for existing cards
    refreshReactions(data);
  }

  /* ── Handle a sub-path SSE update ── */
  function applyPatchUpdate(path, value) {
    const parts  = path.split('/').filter(Boolean); // e.g. [msgId] or [msgId, 'reactions', ...]
    const msgId  = parts[0];
    if (!msgId) return;

    if (parts.length === 1) {
      // Whole message was added or set
      if (value === null) {
        removeCardById(msgId);
      } else if (!_knownIds.has(msgId)) {
        insertNewCard(msgId, value);
      } else {
        // Message already exists; refresh its reactions
        if (value.reactions) refreshReactions({ [msgId]: value });
      }
      return;
    }

    if (parts[1] === 'reactions') {
      // Reaction sub-path changed; do a targeted fetch
      fetch(`${BASE}/${msgId}/reactions.json`)
        .then(r => r.json())
        .then(node => {
          if (node === null) return;
          refreshReactions({ [msgId]: { reactions: node } });
        })
        .catch(() => {});
    }
  }

  /* ── Start SSE ── */
  (function startSSE() {
    if (typeof EventSource === 'undefined') {
      startPollFallback(); return;
    }
    try {
      // Firebase RTDB auto-streams when URL is opened as EventSource
      const es = new EventSource(ENDPOINT);
      _sseActive = true;

      es.addEventListener('put', e => {
        try {
          const payload = JSON.parse(e.data);
          if (!payload) return;

          // Very first event = initial full dump; loadMessages() already painted it
          if (!_initDone) {
            _initDone = true;
            // Still sync _knownIds so diffs work
            if (payload.path === '/' && payload.data) {
              Object.keys(payload.data).forEach(id => _knownIds.add(id));
            }
            return;
          }

          if (payload.path === '/') {
            applyFullSnapshot(payload.data);
          } else {
            applyPatchUpdate(payload.path, payload.data);
          }
        } catch(err) { /* ignore */ }
      });

      es.addEventListener('patch', e => {
        try {
          const payload = JSON.parse(e.data);
          if (!payload || !payload.data) return;
          Object.entries(payload.data).forEach(([subPath, val]) => {
            applyPatchUpdate(payload.path + '/' + subPath, val);
          });
        } catch(err) { /* ignore */ }
      });

      es.onerror = () => {}; // EventSource auto-reconnects
    } catch(e) {
      startPollFallback();
    }
  })();

  /* ── Poll fallback: every 20 s, runs even if SSE is active ── */
  function startPollFallback() {
    setInterval(async () => {
      try {
        const data = await fetch(ENDPOINT).then(r => r.json());
        if (!_sseActive) applyFullSnapshot(data);   // SSE-less: full diff
        else             refreshReactions(data);     // SSE active: just sync counts
      } catch(e) { /* ignore */ }
    }, 20000);
  }
  startPollFallback(); // always start poll for reaction sync safety

  /* ── Token helpers (localStorage) ──────────────────────── */
  function getTokens() {
    try { return JSON.parse(localStorage.getItem(TOKEN_KEY) || '{}'); } catch { return {}; }
  }
  function saveToken(id, token) {
    const t = getTokens(); t[id] = token;
    localStorage.setItem(TOKEN_KEY, JSON.stringify(t));
  }
  function isOwner(id, storedToken) {
    if (!storedToken) return false;
    return getTokens()[id] === storedToken;
  }
  function genToken() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  }

  /* ── Bad word filter ─────────────────────────────────────
     Daftar kata kasar/kotor (Indonesia + umum).
     Tambahkan kata lain sesuai kebutuhan.                  */
  const BAD_WORDS = [
    'anjing','anjir','anj','bangsat','bangsa','bajingan','brengsek',
    'keparat','kampret','goblok','goblog','tolol','idiot','bodoh','dungu',
    'tai','tahi','taik','kotoran','kontol','memek','ngentot','entot',
    'jancok','jancuk','cok','cuk','asu','asuw','celeng','babi','bajing',
    'sundal','setan','iblis','laknat','sialan','sial','kurang ajar',
    'fuck','shit','asshole','bitch','bastard','damn','crap','dick',
    'pussy','ass','nigga','nigger','whore','slut','cunt','faggot',
    'motherfucker','bullshit'
  ];

  function containsBadWord(text) {
    const lower = text.toLowerCase().replace(/[^a-z0-9\s]/g,'');
    return BAD_WORDS.some(w => {
      // exact word match, atau substring tanpa spasi (misal "g0bl0k")
      const re = new RegExp(`\\b${w.replace(/\s/g,'\\s*')}\\b`, 'i');
      return re.test(lower) || lower.includes(w.replace(/\s/g,''));
    });
  }

  /* ── Helpers ─────────────────────────────────────────── */
  function escHtml(s) {
    return String(s)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;')
      .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
  function avatarColor(name) {
    const c = ['#6366f1','#ec4899','#f59e0b','#10b981','#3b82f6','#8b5cf6','#ef4444','#14b8a6'];
    return c[(name||'?').charCodeAt(0) % c.length];
  }
  function fmtDate(ts) {
    return new Date(ts).toLocaleDateString('id-ID', {
      day:'numeric', month:'short', year:'numeric',
      hour:'2-digit', minute:'2-digit'
    });
  }
  function t(key) {
    return (translations[currentLang] || translations['id'])[key] || key;
  }

  /* ── Character counter ──────────────────────────────── */
  msgInput.addEventListener('input', () => {
    charCountEl.textContent = msgInput.value.length;
  });

  /* ── Sync message placeholder on lang change ─────────── */
  function syncMainPh() {
    msgInput.placeholder = t('bulletin_msg_ph');
  }
  syncMainPh();
  document.addEventListener('zanpw:langChanged', syncMainPh);
  document.addEventListener('zanpw:langChanged', () => { if (window._zanpwUpdateChip) window._zanpwUpdateChip(); });

  // Keep hidden name input in sync whenever username changes
  document.addEventListener('zanpw:usernameChanged', () => {
    const u = localStorage.getItem('zanpw_username') || '';
    if (nameInput) nameInput.value = u;
  });

  /* ═════════════════════════════════════════════════════
     RENDER REPLY CARD
  ═════════════════════════════════════════════════════ */
  function renderReplyCard(reply, replyId, msgId) {
    const div     = document.createElement('div');
    div.className = 'blt-reply-card';
    const color   = avatarColor(reply.name);
    const initial = (reply.name||'?').charAt(0).toUpperCase();
    const owner   = isOwner(`${msgId}__r__${replyId}`, reply.ownerToken);

    div.innerHTML = `
      <div class="blt-reply-avatar" style="background:${color}">${initial}</div>
      <div class="blt-reply-body">
        <div class="blt-row">
          <span class="blt-name">${escHtml(reply.name)}</span>
          <span class="blt-time">${fmtDate(reply.time)}</span>
        </div>
        <p class="blt-msg">${escHtml(reply.message)}</p>
        ${owner ? `<button class="blt-del-btn blt-del-reply">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M9 6V4h6v2"/>
          </svg><span class="blt-del-reply-label">${t('bulletin_btn_delete')}</span>
        </button>` : ''}
      </div>`;

    // Re-sync delete button label on language change
    if (owner) {
      const delLabelEl = div.querySelector('.blt-del-reply-label');
      if (delLabelEl) {
        document.addEventListener('zanpw:langChanged', () => {
          delLabelEl.textContent = t('bulletin_btn_delete');
        });
      }
    }

    if (owner) {
      div.querySelector('.blt-del-reply').addEventListener('click', async () => {
        const ok = await ZanModal.open({
          icon: '🗑️',
          title: t('bulletin_del_reply_title'),
          desc: t('bulletin_del_reply_desc'),
          confirmText: t('bulletin_del_reply_ok'),
          cancelText: t('bulletin_del_cancel')
        });
        if (!ok) return;
        try {
          const resp = await fetch(`${BASE}/${msgId}/replies/${replyId}.json`, { method:'DELETE' });
          if (resp.ok || resp.status === 200) {
            div.style.transition = 'opacity .25s';
            div.style.opacity = '0';
            setTimeout(() => { div.remove(); updateCount(); }, 260);
          }
        } catch(e) {
          await ZanModal.open({ icon:'⚠️', title: t('bulletin_del_fail_title'), desc: t('bulletin_del_reply_fail_desc'), confirmText: t('bulletin_del_fail_ok'), cancelText:'', type:'info' });
        }
      });
    }
    return div;
  }

  /* ═════════════════════════════════════════════════════
     RENDER PESAN UTAMA
  ═════════════════════════════════════════════════════ */
  function renderCard(msgId, msg) {
    const card    = document.createElement('div');
    card.className = 'blt-card';
    card.dataset.id = msgId;
    const color   = avatarColor(msg.name);
    const initial = (msg.name||'?').charAt(0).toUpperCase();
    const owner   = isOwner(msgId, msg.ownerToken);

    card.innerHTML = `
      <div class="blt-avatar" style="background:${color}">${initial}</div>
      <div class="blt-body">
        <div class="blt-row">
          <span class="blt-name">${escHtml(msg.name)}</span>
          <span class="blt-time">${fmtDate(msg.time)}</span>
        </div>
        <p class="blt-msg">${escHtml(msg.message)}</p>
        <div class="blt-actions">
          <button class="blt-action-btn blt-reply-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/>
            </svg><span class="blt-reply-label">${t('bulletin_btn_reply')}</span>
          </button>
          ${owner ? `<button class="blt-action-btn blt-delete-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M9 6V4h6v2"/>
            </svg><span class="blt-delete-label">${t('bulletin_btn_delete')}</span>
          </button>` : ''}
        </div>

        <!-- Reply form -->
        <div class="blt-reply-form" style="display:none">
          <input type="text" class="bulletin-input blt-rname" maxlength="40" placeholder="${t('bulletin_name_ph')}" />
          <textarea class="bulletin-textarea blt-rmsg" maxlength="300" rows="2" placeholder="${t('bulletin_reply_ph')}"></textarea>
          <div class="blt-reply-btns">
            <button class="blt-send-reply"><span class="blt-send-label">${t('bulletin_btn_send')}</span></button>
            <button class="blt-cancel-reply"><span class="blt-cancel-label">${t('bulletin_btn_cancel')}</span></button>
          </div>
        </div>

        <!-- Replies -->
        <div class="blt-replies"></div>
      </div>`;

    // Inject reaction row
    const bodyEl = card.querySelector('.blt-body');
    const msgEl  = card.querySelector('.blt-msg');
    if (bodyEl && msgEl) {
      const reactRow = renderReactions(msgId, msg.reactions);
      msgEl.insertAdjacentElement('afterend', reactRow);
    }

    const body      = card.querySelector('.blt-body');
    const form      = body.querySelector('.blt-reply-form');
    const rName     = body.querySelector('.blt-rname');
    const rMsg      = body.querySelector('.blt-rmsg');
    const repliesEl = body.querySelector('.blt-replies');

    // Sync placeholder
    const syncPh = () => {
      rName.placeholder = t('bulletin_name_ph');
      rMsg.placeholder  = t('bulletin_reply_ph');
      // Also sync all visible action labels in this card
      const replyLbl  = card.querySelector('.blt-reply-label');
      const deleteLbl = card.querySelector('.blt-delete-label');
      const sendLbl   = card.querySelector('.blt-send-label');
      const cancelLbl = card.querySelector('.blt-cancel-label');
      if (replyLbl)  replyLbl.textContent  = t('bulletin_btn_reply');
      if (deleteLbl) deleteLbl.textContent = t('bulletin_btn_delete');
      if (sendLbl)   sendLbl.textContent   = t('bulletin_btn_send');
      if (cancelLbl) cancelLbl.textContent = t('bulletin_btn_cancel');
    };
    syncPh();
    document.addEventListener('zanpw:langChanged', syncPh);

    // Pre-fill reply name with saved username
    const _uname = localStorage.getItem('zanpw_username') || '';
    if (_uname) {
      rName.value    = _uname;
      rName.readOnly = true;
      rName.style.opacity = '0.72';
    }

    // Render existing replies
    if (msg.replies) {
      Object.entries(msg.replies)
        .sort(([,a],[,b]) => a.time - b.time)
        .forEach(([rId, r]) => repliesEl.appendChild(renderReplyCard(r, rId, msgId)));
    }

    // Toggle reply form
    body.querySelector('.blt-reply-btn').addEventListener('click', () => {
      const open = form.style.display !== 'none';
      form.style.display = open ? 'none' : 'block';
      if (!open) rName.focus();
    });

    // Cancel reply
    body.querySelector('.blt-cancel-reply').addEventListener('click', () => {
      form.style.display = 'none';
      rName.value = ''; rMsg.value = '';
    });

    // Send reply
    body.querySelector('.blt-send-reply').addEventListener('click', async () => {
      const name    = rName.value.trim();
      const message = rMsg.value.trim();
      if (!name || !message) return;
      if (containsBadWord(name) || containsBadWord(message)) {
        showStatus(t('bulletin_badword'), 'error'); return;
      }
      const btn = body.querySelector('.blt-send-reply');
      btn.disabled = true; btn.style.opacity = '.6';
      const token = genToken();
      try {
        const res  = await fetch(`${BASE}/${msgId}/replies.json`, {
          method:'POST', headers:{'Content-Type':'application/json'},
          body: JSON.stringify({ name, message, time: Date.now(), ownerToken: token })
        });
        const json = await res.json();
        const replyId = json.name;
        saveToken(`${msgId}__r__${replyId}`, token);
        repliesEl.appendChild(renderReplyCard({ name, message, time: Date.now(), ownerToken: token }, replyId, msgId));
        updateCount();
        rName.value = ''; rMsg.value = '';
        form.style.display = 'none';
      } catch(e) { console.warn('[Bulletin] Reply error:', e); }
      finally { btn.disabled = false; btn.style.opacity = ''; }
    });

    // Delete message
    if (owner) {
      body.querySelector('.blt-delete-btn').addEventListener('click', async () => {
        const ok = await ZanModal.open({
          icon: '🗑️',
          title: t('bulletin_del_msg_title'),
          desc: t('bulletin_del_msg_desc'),
          confirmText: t('bulletin_del_msg_ok'),
          cancelText: t('bulletin_del_cancel')
        });
        if (!ok) return;
        try {
          const resp = await fetch(`${BASE}/${msgId}.json`, { method:'DELETE' });
          if (resp.ok || resp.status === 200) {
            card.style.transition = 'opacity .3s, transform .3s';
            card.style.opacity = '0'; card.style.transform = 'scale(.96)';
            setTimeout(() => {
              card.remove();
              updateCount();
              if (!listEl.querySelector('.blt-card')) emptyEl.style.display = 'flex';
            }, 320);
          }
        } catch(e) {
          await ZanModal.open({ icon:'⚠️', title: t('bulletin_del_fail_title'), desc: t('bulletin_del_fail_desc'), confirmText: t('bulletin_del_fail_ok'), cancelText:'', type:'info' });
        }
      });
    }

    return card;
  }

  /* ═════════════════════════════════════════════════════
     LOAD PESAN + REALTIME COUNTER
  ═════════════════════════════════════════════════════ */
  const countEl = document.getElementById('bulletinCount');

  // Sembunyikan tombol Reset Pesanku permanen
  const clearAllBtn = document.getElementById('bulletinClearAll');
  if (clearAllBtn) clearAllBtn.style.display = 'none';

  // Update counter dari jumlah card di DOM (realtime setiap hapus/tambah)
  function updateCount() {
    if (!countEl) return;
    const msgs    = listEl.querySelectorAll('.blt-card').length;
    const replies = listEl.querySelectorAll('.blt-reply-card').length;
    const total   = msgs + replies;
    if (total === 0) { countEl.textContent = ''; return; }
    countEl.textContent = replies > 0
      ? `${msgs} pesan · ${replies} balasan`
      : `${msgs} pesan`;
  }

  async function loadMessages() {
    loadingEl.style.display = 'flex';
    listEl.innerHTML = '';
    _knownIds.clear();
    emptyEl.style.display = 'none';
    if (countEl) countEl.textContent = '';
    try {
      const data = await fetch(ENDPOINT).then(r => r.json());
      loadingEl.style.display = 'none';
      if (!data || Object.keys(data).length === 0) {
        emptyEl.style.display = 'flex'; return;
      }
      const entries = Object.entries(data).sort(([,a],[,b]) => b.time - a.time);
      entries.forEach(([id, msg]) => {
        listEl.appendChild(renderCard(id, msg));
        _knownIds.add(id);
      });
      updateCount();
    } catch(e) {
      loadingEl.style.display = 'none';
      emptyEl.style.display = 'flex';
    }
  }

  /* ═════════════════════════════════════════════════════
     KIRIM PESAN BARU
  ═════════════════════════════════════════════════════ */
  async function submitMessage() {
    const name    = nameInput.value.trim();
    const message = msgInput.value.trim();
    if (!name || !message)                              { showStatus(t('bulletin_fill'), 'error'); return; }
    if (containsBadWord(name) || containsBadWord(message)) { showStatus(t('bulletin_badword'), 'error'); return; }

    submitBtn.disabled = true; submitBtn.style.opacity = '.6';
    const token = genToken();
    try {
      const res  = await fetch(ENDPOINT, {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ name, message, time: Date.now(), ownerToken: token })
      });
      const json = await res.json();
      saveToken(json.name, token);
      // Restore username (don't clear) if a saved username is present
      if (!_savedUsername) nameInput.value = '';
      msgInput.value = '';
      charCountEl.textContent = '0';
      showStatus(t('bulletin_success'), 'success');
      // SSE will handle inserting the new card; no need for full reload
      // but do a one-time reload so the card's ownerToken is validated
      await loadMessages();
    } catch(e) { showStatus(t('bulletin_error'), 'error'); }
    finally { submitBtn.disabled = false; submitBtn.style.opacity = ''; }
  }

  function showStatus(msg, type) {
    statusEl.textContent   = msg;
    statusEl.className     = `bulletin-status bulletin-status--${type}`;
    statusEl.style.display = 'block';
    setTimeout(() => { statusEl.style.display = 'none'; }, 4000);
  }

  submitBtn.addEventListener('click', submitMessage);
  msgInput.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submitMessage(); }
  });

  // ── Reset semua pesan (jalankan sekali dari console browser) ──
  // Ketik di console: window.resetBulletinBoard()
  window.resetBulletinBoard = async function() {
    const ok = await ZanModal.open({
      icon: '⚠️',
      title: 'Hapus SEMUA Pesan?',
      desc: 'Seluruh pesan di papan akan dihapus permanen. Ini tidak bisa dibatalkan!',
      confirmText: 'Ya, Hapus Semua!',
      cancelText: 'Batal'
    });
    if (!ok) return;
    await fetch(ENDPOINT, { method: 'DELETE' });
    await loadMessages();
    console.log('[Bulletin] Semua pesan berhasil dihapus.');
  };

  loadMessages();
})();


/* ═══════════════════════════════════════════════════════════
   USERNAME SYSTEM  (v2)
   ─────────────────────────────────────────────────────────
   • First visit  → popup wajib isi username (tanpa X)
   • Username terkunci 3 hari setelah disimpan
   • Setelah 7 hari → tombol "Ganti" aktif, bisa ubah
   • Popup ganti username sama modal, tapi ada X untuk batal
   • Chip username tampil di atas form papan pesan
   ═══════════════════════════════════════════════════════════ */
(function initUsernameSystem() {
  const UNAME_KEY    = 'zanpw_username';
  const UNAME_TS_KEY = 'zanpw_username_ts';   // timestamp saat disimpan
  const USERID_KEY   = 'zanpw_userid';
  const FIREBASE_URL = 'https://personalweb-zan-default-rtdb.asia-southeast1.firebasedatabase.app';
  const LOCK_MS      = 3 * 24 * 60 * 60 * 1000; // 3 hari dalam ms
  const BAD_WORDS_U  = ['anjing','bangsat','kontol','memek','ngentot','jancok',
                        'fuck','shit','bitch','asshole','bastard','cunt'];

  /* ── Helpers ─────────────────────────────────────── */
  function getOrCreateUserId() {
    let id = localStorage.getItem(USERID_KEY);
    if (!id) {
      id = 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
      localStorage.setItem(USERID_KEY, id);
    }
    return id;
  }
  window._zanpwGetUserId = getOrCreateUserId;

  function getSavedUsername()  { return localStorage.getItem(UNAME_KEY) || ''; }
  function getSavedTs()        { return parseInt(localStorage.getItem(UNAME_TS_KEY) || '0', 10); }
  function isLocked()          { return getSavedUsername() && (Date.now() - getSavedTs() < LOCK_MS); }
  function daysUntilUnlock()   {
    const remaining = LOCK_MS - (Date.now() - getSavedTs());
    return Math.ceil(remaining / (24 * 60 * 60 * 1000));
  }

  async function saveToFirebase(username) {
    const userId = getOrCreateUserId();
    try {
      await fetch(`${FIREBASE_URL}/users/${userId}.json`, {
        method : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body   : JSON.stringify({ username, updatedAt: Date.now() })
      });
    } catch(e) { /* silent */ }
  }

  function avatarColorFor(name) {
    const c = ['#6366f1','#ec4899','#f59e0b','#10b981','#3b82f6','#8b5cf6','#ef4444','#14b8a6'];
    return c[(name||'?').charCodeAt(0) % c.length];
  }

  /* ── DOM refs ─────────────────────────────────────── */
  const overlay    = document.getElementById('unameOverlay');
  const inputEl    = document.getElementById('unameInput');
  const btnEl      = document.getElementById('unameBtn');
  const btnLabel   = document.getElementById('unameBtnLabel');
  const noteEl     = document.getElementById('unameNote');
  const closeBtnEl = document.getElementById('unameCloseBtn');
  const titleEl    = document.getElementById('unameModalTitle');
  const subEl      = document.getElementById('unameModalSub');
  const waveEl     = document.getElementById('unameWaveEmoji');
  if (!overlay || !inputEl || !btnEl) return;

  /* ── Bulletin chip DOM refs ──────────────────────── */
  const chipRow        = document.getElementById('bltUserChipRow');
  const chipAvatar     = document.getElementById('bltUserChipAvatar');
  const chipName       = document.getElementById('bltUserChipName');
  const changeBtn      = document.getElementById('bltChangeUnameBtn');
  const changeBtnLabel = document.getElementById('bltChangeUnameBtnLabel');

  /* ── Update the bulletin chip display ───────────── */
  function updateChip() {
    const uname = getSavedUsername();
    if (!chipRow) return;
    if (!uname) { chipRow.style.display = 'none'; return; }

    chipRow.style.display = '';
    if (chipAvatar) {
      chipAvatar.textContent    = uname.charAt(0).toUpperCase();
      chipAvatar.style.background = avatarColorFor(uname);
    }
    if (chipName) chipName.textContent = uname;

    // Also keep hidden input in sync (used by submitMessage)
    const bltName = document.getElementById('bulletinName');
    if (bltName) bltName.value = uname;

    if (changeBtn && changeBtnLabel) {
      if (isLocked()) {
        changeBtn.classList.add('locked');
        const days = daysUntilUnlock();
        changeBtnLabel.textContent = (translations[currentLang]?.uname_change_btn_locked || 'Ganti ({days} hari lagi)').replace('{days}', days);
        changeBtn.title = (translations[currentLang]?.uname_change_title_locked || 'Username terkunci. Bisa diubah dalam {days} hari.').replace('{days}', days);
      } else {
        changeBtn.classList.remove('locked');
        changeBtnLabel.textContent = translations[currentLang]?.uname_change_btn || 'Ganti';
        changeBtn.title = translations[currentLang]?.uname_change_title || 'Ganti Username';
      }
    }

    // Remove cooldown chip if already there
    chipRow.parentElement.querySelectorAll('.blt-cooldown-chip').forEach(el => el.remove());
    if (isLocked()) {
      const chip = document.createElement('span');
      chip.className   = 'blt-cooldown-chip';
      chip.textContent = (translations[currentLang]?.uname_cooldown_chip || '🔒 Dapat diganti dalam {days} hari').replace('{days}', daysUntilUnlock());
      chipRow.insertAdjacentElement('afterend', chip);
    }
  }

  /* ── Open popup in "change" mode ─────────────────── */
  function openChangeMode() {
    if (isLocked()) return;
    if (titleEl)  titleEl.textContent = translations[currentLang]?.uname_change_title || 'Ganti Username';
    if (subEl)    subEl.textContent   = translations[currentLang]?.uname_change_sub || 'Masukkan username barumu. Username lama akan digantikan.';
    if (waveEl)   waveEl.textContent  = '✏️';
    if (btnLabel) btnLabel.textContent = 'Simpan Username Baru';
    inputEl.value   = getSavedUsername();
    inputEl.select();
    noteEl.textContent = '';
    noteEl.className   = 'uname-note';
    // Show X close button (can dismiss without saving)
    if (closeBtnEl) closeBtnEl.style.display = 'flex';
    overlay.classList.add('active');
    setTimeout(() => inputEl.focus(), 420);
  }

  /* ── Close popup without saving ─────────────────── */
  function closePopup() {
    overlay.classList.remove('active');
    noteEl.textContent = '';
    // reset modal to default first-visit state for next time
    if (titleEl)  titleEl.textContent  = 'Hai, siapa namamu?';
    if (subEl)    subEl.textContent    = 'Username-mu akan muncul saat kamu kirim pesan di papan pesan!';
    if (waveEl)   waveEl.textContent   = '👋';
    if (btnLabel) btnLabel.textContent = 'Lanjut Masuk';
    if (closeBtnEl) closeBtnEl.style.display = 'none';
  }

  /* ── Submit / save handler ───────────────────────── */
  async function doSubmit() {
    const val = inputEl.value.trim();
    if (!val) {
      noteEl.textContent = 'Username tidak boleh kosong!';
      noteEl.className   = 'uname-note error';
      inputEl.focus(); return;
    }
    if (val.length < 2) {
      noteEl.textContent = 'Minimal 2 karakter ya!';
      noteEl.className   = 'uname-note error'; return;
    }
    if (BAD_WORDS_U.some(w => val.toLowerCase().includes(w))) {
      noteEl.textContent = 'Username mengandung kata tidak pantas 🚫';
      noteEl.className   = 'uname-note error'; return;
    }
    if (val === getSavedUsername()) {
      // Same as before — just close
      closePopup();
      if (typeof window._zanpwUnameCallback === 'function') {
        const cb = window._zanpwUnameCallback;
        window._zanpwUnameCallback = null;
        cb();
      }
      return;
    }

    noteEl.textContent = 'Menyimpan...';
    noteEl.className   = 'uname-note info';
    btnEl.disabled     = true;

    localStorage.setItem(UNAME_KEY, val);
    localStorage.setItem(UNAME_TS_KEY, Date.now().toString());
    await saveToFirebase(val);

    updateChip();
    document.dispatchEvent(new CustomEvent('zanpw:usernameChanged', { detail: val }));
    closePopup();
    btnEl.disabled = false;

    // Fire pending enterSite callback (first visit only)
    if (typeof window._zanpwUnameCallback === 'function') {
      const cb = window._zanpwUnameCallback;
      window._zanpwUnameCallback = null;
      cb();
    }
  }

  /* ── Event listeners ─────────────────────────────── */
  btnEl.addEventListener('click', doSubmit);
  inputEl.addEventListener('keydown', e => { if (e.key === 'Enter') doSubmit(); });
  if (closeBtnEl) closeBtnEl.addEventListener('click', closePopup);

  // Change button in bulletin chip
  if (changeBtn) changeBtn.addEventListener('click', () => {
    if (!isLocked()) openChangeMode();
  });

  /* ── Wave emoji animation ─────────────────────────── */
  if (waveEl) {
    const waves = ['👋','✋','🖐️','👋'];
    let wi = 0;
    setInterval(() => {
      // Only animate when showing the welcome version
      if (waveEl.textContent !== '✏️') waveEl.textContent = waves[wi++ % waves.length];
    }, 1400);
  }

  /* ── Show close button on popup only if user already has a name ──
     (i.e. this is a "change" session triggered from chip, not first visit) */
  // The enterSite gate sets _zanpwUnameCallback — if it's set AND username is
  // already present, that means re-entry (shouldn't happen, but guard anyway)

  /* ── On page load: init chip ─────────────────────── */
  updateChip();

  /* ── Expose helper for bulletin board init ────────── */
  window._zanpwUpdateChip = updateChip;
})();
