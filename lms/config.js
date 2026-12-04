/* ============================================================
   KONFIGURASI LMS
   Ubah nilai di file ini sesuai kebutuhan kelas.
   ============================================================ */
window.LMS_CONFIG = {
  courseTitle: 'Petualangan ke Bawah Tanah Bumi',
  courseSubtitle: 'Kelas Digital IPA tentang Lapisan Bumi',
  schoolName: 'Kelas Digital',

  /* Akun guru. Ganti sebelum dipakai di kelas. */
  teacher: {
    username: 'guru',
    password: 'guru123',
    displayName: 'Guru Kelas'
  },

  /* Kode kelas yang dibagikan ke siswa. */
  studentCode: 'BUMI2026',

  /* Penerima nilai yang sudah dipakai game. */
  scoreEndpoint: 'https://script.google.com/macros/s/AKfycbxCqm6Yl_5enBE5AZdyG7acGEhQTJCuqlxPm7d8D5yYJCcvh5OLvwEeTIb2_sTIR--2/exec',

  /* Opsional. Tempel tautan CSV Spreadsheet yang sudah di-publish. */
  scoreCsvUrl: '',

  /* Opsional. Tempel tautan Spreadsheet untuk tombol buka spreadsheet. */
  spreadsheetUrl: '',

  links: {
    ebook: 'https://heyzine.com/flip-book/2ac3c843a9.html',
    video: 'https://drive.google.com/file/d/1OtUwPJr_KdY29E0VHlSq5thyz145SX1d/view?usp=drive_link',
    videoPreview: 'https://drive.google.com/file/d/1OtUwPJr_KdY29E0VHlSq5thyz145SX1d/preview',
    game: 'https://findi26.github.io/petualangan-bumi/',
    scrapbookTemplate: ''
  },

  /* Bobot nilai akhir. Total harus 100. */
  weights: {
    diskusi: 20,
    kuis: 25,
    project: 25,
    evaluasi: 30
  },

  components: {
    diskusi: { label: 'Diskusi', full: 'Skor Diskusi', icon: 'chat', tone: 'violet' },
    kuis: { label: 'Kuis', full: 'Skor Kuis', icon: 'quiz', tone: 'sky' },
    project: { label: 'Project', full: 'Skor Project', icon: 'scissors', tone: 'peach' },
    evaluasi: { label: 'Evaluasi', full: 'Skor Evaluasi', icon: 'check', tone: 'green' }
  }
};
