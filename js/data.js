// =====================================================================
//  DATA PORTFOLIO — ubah semua isi di file ini dengan datamu sendiri.
//  Tidak perlu menyentuh index.html atau main.js.
// =====================================================================

const PROFILE = {
  name: 'Sarah Agus Amalia', // ganti dengan nama kamu
  shortName: 'Sarah',
  // Teks yang berganti-ganti di bagian atas (efek mengetik)
  roles: ['Content Creator', 'Public Relations', 'Social Media Specialist', 'Editor'],
  headline: 'Turning Ideas into Stories That Connect.',
  intro:
    'Mahasiswa Ilmu Komunikasi Universitas Siber Asia yang memiliki ketertarikan dalam dunia editing dan content creation, dengan fokus mengolah ide menjadi visual yang kreatif, menarik, dan komunikatif.', 
  // Foto: taruh file di folder "assets", lalu tulis path-nya. Kosongkan '' jika belum ada.
  photo: 'assets/foto 1.jpeg',
  location: 'Tegal, Indonesia',
  email: 'sarahagusamalia@gmail.com',
  whatsapp: '62881024995138', // format internasional tanpa + dan tanpa spasi
  cv: '', // link CV (Google Drive, dsb). Kosongkan '' untuk menyembunyikan tombol.
  socials: [
    { label: 'Instagram', url: 'https://www.instagram.com/sarathejourney?fqnt=cW9yMXEwZWV1M2R6/' },
    { label: 'TikTok', url: 'https://www.tiktok.com/@sharaajourney?_r=1&_t=ZS-9BoIa4uOYUe/' },
  ],
  about: [
    'Saya percaya bahwa sebuah video bukan hanya tentang visual yang menarik, tetapi juga tentang bagaimana sebuah cerita dan pesan dapat tersampaikan dengan baik. Sebagai mahasiswa Ilmu Komunikasi di Universitas Siber Asia, saya mempelajari bagaimana pesan dibentuk dan dikomunikasikan melalui media visual.',

'Saya memiliki ketertarikan dan pengalaman dalam video editing serta content creation, mulai dari mengolah ide, menyusun alur cerita, memilih visual, hingga menghasilkan konten yang kreatif, informatif, dan mampu menarik perhatian audiens',
  ],
  stats: [
    { value: 100, suffix: '+', label: 'Project Editing' },
    { value: 6, suffix: '', label: 'Akun media sosial dikelola' },
    { value: 5, suffix: '+', label: 'Event & Collaboration' },
  ],
}

// Keahlian: level 1–5
const SKILLS = [
  { name: 'Public Speaking', icon: '🎙️', level: 4, desc: 'MC acara, presentasi, dan moderator diskusi.' },
  { name: 'Copywriting', icon: '✍️', level: 5, desc: 'Menulis caption, dan naskah iklan.' },
  { name: 'Social Media Management', icon: '📱', level: 4, desc: 'Perencanaan konten, kalender posting, dan analisis insight.' },
  { name: 'Public Relations', icon: '🤝', level: 4, desc: 'Media relations, dan manajemen isu.' },
  { name: 'Editing', icon: '📰', level: 3, desc: 'Pemotongan video, storytelling, transisi, color grading, dan penyusunan konten visual' },
  { name: 'Desain Konten', icon: '🎨', level: 3, desc: 'Membuat visual dengan berbagai software editing.' },
]

const TOOLS = ['Canva', 'CapCut', 'Adobe Premiere', 'Adobe Illustrator', 'Davinci', 'ChatGpt', 'Claude', 'Gemini']

// Karya / portofolio. category harus salah satu dari: 'Tulisan', 'Media Sosial', 'Video', 'Kampanye'
// image: path gambar sampul (opsional). Jika kosong, tampil sampul warna otomatis.
const WORKS = [
  {
    title: 'Project Editing 1',
    category: 'Iklan',
    year: '2026',
    image: 'assets/foto 2.png',
    summary: 'Video Iklan.',
    detail:
      'Mempromosikan produk digital melalui meta ads',
    role: 'Talking Head',
    link: 'https://youtube.com/shorts/odcaHs8PifE?si=7kXhxeIXHxMLN3bx',
  },
  {
    title: 'Project Editing 2',
    category: 'Iklan',
    year: '2026',
    image: 'assets/foto 3.jpeg',
    summary: 'Edukasi',
    detail: 'Dibuat untuk mengedukasi khalayak umum terkait peringatan keamanan data pribadi.',
    role: 'Talking Head',
    link: 'https://youtube.com/shorts/PG7BzLqw-m0?si=2Xm9xnj_-V5lj7xn',
  },
  {
    title: 'Project Editing 3',
    category: 'Media Sosial',
    year: '2025',
    image: 'assets/foto 4.jpeg',
    summary: 'Iklan',
    detail: 'Membuat video promosi UMKM menggunakan bantuan AI',
    role: 'Social Media Promotion',
    link: 'https://youtube.com/shorts/6qGgAIFPG_Y?si=r0ou_aMV0CZldrXu',
  },
  {
    title: 'Project Editing 4',
    category: 'Influencer',
    year: '2026',
    image: 'assets/foto 9.jpeg',
    summary: 'Iklan',
    detail: 'Video pendek mencari editor video',
    role: 'Promotion',
    link: 'https://youtube.com/shorts/HOwnifXDI8E?si=zjVRa9RF8-StlpwJ',
  },
  {
    title: 'Project Editing 5',
    category: 'Influencer',
    year: '2026',
    image: 'assets/foto 5.jpeg',
    summary: 'Produk promotion brand',
    detail: 'Mempromosikan produk secara real time saya berperan sebagai editor',
    role: 'Collaboration Brand With Influencer',
    link: 'https://www.instagram.com/reel/Db7k-p_o7wo/?knvt=MTlybWM3Z241YndxMw==',
  },
  {
    title: 'Content Creator',
    category: 'Edukasi',
    year: '2026',
    image: 'assets/foto 7.jpeg',
    summary: 'Edukasi Pendidikan',
    detail: 'Seri video singkat tentang menjawab pertanyaan wali murid terkait sekolah.',
    role: 'Content Creator',
    link: 'https://www.instagram.com/reel/DbCUKCkTjmt/?knvt=MWNkN2ZmNHhoMW9tYw==',
},
  {

    title: 'Content Creator',
    category: 'Edukasi Komunikasi',
    year: '2026',
    image: 'assets/foto 8.jpeg',
    summary: 'Edukasi Pendidikan',
    detail: 'Seri video singkat tentang menjawab pertanyaan wali murid terkait sekolah.',
    role: 'Content Creator',
    link: 'https://www.instagram.com/reel/DamW4mnRVYn/?hvrq=bnRwYXg3ZTN6anBo,'
    
    
    
  },
]

// Riwayat: type = 'Organisasi' | 'Pengalaman' | 'Pendidikan'
const JOURNEY = [
  { type: 'Pendidikan', period: 'Tahun — Sekarang', title: 'S1 Ilmu Komunikasi', place: 'Universitas Siber Asia', desc: 'Mempelajari komunikasi massa, public relations, jurnalistik, dan komunikasi digital.' },
  { type: 'Organisasi', period: '2025 — 2026', title: 'Kepala Divisi Media & Informasi', place: 'Project magang selama 6 bulan di PT Balina Industrial Perkasa', desc: 'Memimpin tim beranggotakan 3 orang untuk mengelola publikasi dan strategi marketing perusahaan.' },
  { type: 'Organisasi', period: '2023-2024', title: 'Staf Marketing', place: 'Universitas Siber Asia', desc: 'Membuat laporan data mahasiswa, menjadi narahubung media, dan produksi konten serta editing.' },
   { type: 'Pengalaman', period: 'November 2023- April 2024', title: 'Admin marketing', place: 'PT Balina Industrial Perkasa', desc: 'Input data penjualan, Administrasi, dan Perantara komunikasi atau public relation.' },
  { type: 'Pengalaman', period: 'Juli 2024 - Juni 2025', title: 'Admin sosial media', place: 'Masuk Frame Studio', desc: 'Membantu media monitoring, merekap dan membuat laporan sosial media, dan menyiapkan materi konten.' },
  { type: 'Pengalaman', period: 'Februari 2025 - Maret 2026', title: 'Content creator dan editor', place: 'BIMBA AIUEO', desc: 'Produksi konten, braninstroming, scripting, editing, publikasi' },
    { type: 'Pengalaman', period: 'Maret - Juli 2026', title: 'Content creator dan editor', place: 'Bengkel Ayu Lestari Motor', desc: 'Produksi konten, braninstroming, scripting, editing, publikasi' },
]

// Sertifikasi — terbaru di atas. link: '' jika tidak ada.
const CERTIFICATES = [
  { title: 'UJI KEMAHIRAN BAHASA INDONESIA PREDIKAT UNGGUL', issuer: 'Kementrian Pendidikan, Kebudayaan, Riset, dan Teknologi Republik Indonesia', date: '09 September 2024', },
  { title: 'Sertifikat Design Grafis', issuer: 'PT Spesial Skill Indonesia', date: 'November 2026', link: '' },
  { title: 'Sertifikat TOEFL dengan skor 653', issuer: 'Central Course ', date: 'November 2026', link: '' },
]
