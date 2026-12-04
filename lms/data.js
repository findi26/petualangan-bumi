/* ============================================================
   ISI PEMBELAJARAN
   ============================================================ */
window.LMS_DATA = {
  objectives: [
    'Mengidentifikasi empat lapisan bumi, yaitu kerak, mantel, inti luar, dan inti dalam.',
    'Menjelaskan ciri-ciri dan urutan setiap lapisan bumi.',
    'Mengelompokkan bahan penyusun lapisan bumi dengan tepat.',
    'Menunjukkan sikap ingin tahu, teliti, dan bekerja sama selama pembelajaran.'
  ],

  instructions: [
    'Masuk menggunakan nama lengkap, kelas, dan kode kelas dari guru.',
    'Baca ebook dan tonton video materi sebelum mengerjakan aktivitas.',
    'Mainkan game Petualangan ke Bawah Tanah Bumi sampai tiga aktivitas selesai.',
    'Kerjakan kuis, scrapbook, diskusi, dan evaluasi sesuai urutan.',
    'Periksa nilai di menu Nilai. Hubungi guru jika ada nilai yang belum masuk.'
  ],

  materials: {
    ebook: {
      title: 'Ebook Lapisan Bumi',
      description: 'Flipbook interaktif tentang empat lapisan bumi. Baca halaman demi halaman, lalu catat ciri-ciri setiap lapisan.',
      tag: 'Bacaan'
    },
    video: {
      title: 'Video Materi',
      description: 'Tonton video animasi tentang lapisan bumi. Perhatikan istilah, urutan, dan contoh yang disebutkan.',
      tag: 'Tontonan'
    },
    game: {
      title: 'Game Petualangan',
      description: 'Selesaikan tiga aktivitas di game: seret lapisan, urutkan lapisan, dan kelompokkan bahan. Nilai game otomatis masuk ke Spreadsheet.',
      tag: 'Permainan'
    }
  },

  activities: {
    animation: {
      title: 'Video Animasi Pembelajaran',
      description: 'Simak animasi singkat tentang perjalanan ke bawah tanah bumi. Catat tiga hal baru yang kamu temukan.',
      tag: 'Amati'
    },
    game: {
      title: 'Game Interaktif',
      description: 'Mainkan game sampai tuntas. Gunakan pengetahuan dari ebook dan video untuk menyelesaikan setiap tantangan.',
      tag: 'Lakukan'
    },
    scrapbook: {
      title: 'Scrapbook Lapisan Bumi',
      description: 'Buat scrapbook digital tentang empat lapisan bumi, lalu kumpulkan tautannya di sini.',
      tag: 'Buat'
    },
    connect: {
      title: 'Connect: Bumi di Sekitarmu',
      description: 'Hubungkan materi dengan pengalamanmu. Ceritakan satu pengalaman atau pengamatan tentang bumi di sekitarmu.',
      tag: 'Hubungkan'
    }
  },

  scrapbook: {
    steps: [
      'Siapkan empat halaman, satu halaman untuk setiap lapisan bumi.',
      'Tulis nama lapisan, ciri-ciri, dan contohnya.',
      'Tambahkan gambar atau ilustrasi yang sesuai.',
      'Beri warna berbeda untuk setiap lapisan.',
      'Unggah ke Google Drive atau Canva, lalu kirim tautannya.',
      'Tulis refleksi singkat tentang hal baru yang kamu pelajari.'
    ]
  },

  discussion: {
    title: 'Diskusi: Menjaga Bumi dari Dalam',
    prompt: 'Menurutmu, mengapa kita perlu mempelajari lapisan bumi? Tuliskan satu manfaat pembelajaran ini bagi kehidupan sehari-hari dan satu cara menjaga bumi.',
    minLength: 80
  },

  connect: {
    title: 'Connect: Bumi di Sekitarmu',
    prompt: 'Pernahkah kamu merasakan gempa, melihat gunung, atau menemukan batuan? Ceritakan pengalamanmu dan hubungkan dengan materi lapisan bumi.',
    minLength: 50
  },

  quiz: {
    title: 'Kuis Materi',
    description: '5 soal pilihan ganda untuk mengecek pemahaman awal tentang lapisan bumi.',
    questions: [
      {
        q: 'Lapisan bumi yang paling luar dan menjadi tempat hidup makhluk hidup adalah...',
        options: ['Mantel', 'Kerak', 'Inti luar', 'Inti dalam'],
        answer: 1,
        explain: 'Kerak adalah lapisan paling luar bumi. Di lapisan inilah makhluk hidup tinggal.'
      },
      {
        q: 'Lapisan di bawah kerak bumi yang bersuhu tinggi dan bersifat plastis adalah...',
        options: ['Kerak', 'Mantel', 'Inti luar', 'Inti dalam'],
        answer: 1,
        explain: 'Mantel berada di bawah kerak. Suhunya tinggi dan batuan di dalamnya bersifat plastis.'
      },
      {
        q: 'Inti luar bumi bersifat...',
        options: ['Padat', 'Cair', 'Gas', 'Debu'],
        answer: 1,
        explain: 'Inti luar berupa logam cair, terutama besi dan nikel.'
      },
      {
        q: 'Lapisan bumi yang dipercaya menghasilkan medan magnet adalah...',
        options: ['Kerak', 'Mantel', 'Inti luar', 'Inti dalam'],
        answer: 2,
        explain: 'Pergerakan logam cair di inti luar menghasilkan medan magnet bumi.'
      },
      {
        q: 'Urutan lapisan bumi dari luar ke dalam adalah...',
        options: [
          'Kerak, inti luar, mantel, inti dalam',
          'Kerak, mantel, inti luar, inti dalam',
          'Mantel, kerak, inti dalam, inti luar',
          'Inti dalam, inti luar, mantel, kerak'
        ],
        answer: 1,
        explain: 'Urutan dari luar ke dalam adalah kerak, mantel, inti luar, lalu inti dalam.'
      }
    ]
  },

  evaluation: {
    title: 'Evaluasi Akhir',
    description: '10 soal pilihan ganda dan 3 soal uraian. Nilai pilihan ganda dihitung otomatis, sedangkan jawaban uraian diperiksa guru.',
    questions: [
      {
        q: 'Bahan utama penyusun kerak bumi adalah...',
        options: ['Besi dan nikel', 'Batuan padat', 'Gas hidrogen', 'Air'],
        answer: 1,
        explain: 'Kerak bumi tersusun atas batuan padat.'
      },
      {
        q: 'Lapisan bumi yang paling tebal adalah...',
        options: ['Kerak', 'Mantel', 'Inti luar', 'Inti dalam'],
        answer: 1,
        explain: 'Mantel adalah lapisan paling tebal, mencapai sekitar 2.900 kilometer.'
      },
      {
        q: 'Suhu inti dalam bumi diperkirakan mencapai...',
        options: ['500 derajat Celsius', '1.000 derajat Celsius', '5.000 derajat Celsius', '50.000 derajat Celsius'],
        answer: 2,
        explain: 'Suhu inti dalam bumi diperkirakan sekitar 5.000 sampai 6.000 derajat Celsius.'
      },
      {
        q: 'Bagian bumi yang berupa logam cair dan mengelilingi inti dalam adalah...',
        options: ['Kerak', 'Mantel', 'Inti luar', 'Litosfer'],
        answer: 2,
        explain: 'Inti luar berupa logam cair dan berada di antara mantel dan inti dalam.'
      },
      {
        q: 'Magma adalah...',
        options: ['Batuan padat', 'Batuan cair pijar', 'Gas vulkanik', 'Air tanah'],
        answer: 1,
        explain: 'Magma adalah batuan cair pijar yang berasal dari dalam bumi.'
      },
      {
        q: 'Gempa bumi dapat terjadi karena...',
        options: ['Perubahan cuaca', 'Pergerakan lapisan bumi', 'Pasang surut air laut', 'Gerhana bulan'],
        answer: 1,
        explain: 'Gempa bumi dapat terjadi akibat pergerakan lapisan bumi dan aktivitas vulkanik.'
      },
      {
        q: 'Lapisan bumi yang tersusun dari besi dan nikel adalah...',
        options: ['Kerak', 'Mantel', 'Inti', 'Litosfer'],
        answer: 2,
        explain: 'Inti bumi tersusun terutama dari besi dan nikel.'
      },
      {
        q: 'Manfaat mempelajari lapisan bumi adalah...',
        options: [
          'Mengetahui waktu panen',
          'Memahami penyebab gempa dan gunung meletus',
          'Menghitung kecepatan angin',
          'Menentukan warna langit'
        ],
        answer: 1,
        explain: 'Dengan memahami lapisan bumi, kita dapat memahami penyebab gempa dan gunung meletus.'
      },
      {
        q: 'Lapisan bumi yang paling tipis dibandingkan lapisan lainnya adalah...',
        options: ['Kerak', 'Mantel', 'Inti luar', 'Inti dalam'],
        answer: 0,
        explain: 'Kerak adalah lapisan paling tipis, meskipun ketebalannya berbeda di daratan dan lautan.'
      },
      {
        q: 'Pernyataan yang benar tentang mantel bumi adalah...',
        options: [
          'Berada di atas kerak',
          'Berada di antara kerak dan inti',
          'Berbentuk gas',
          'Tidak bersuhu tinggi'
        ],
        answer: 1,
        explain: 'Mantel berada di antara kerak dan inti bumi.'
      }
    ],
    essays: [
      {
        q: 'Jelaskan perbedaan ciri-ciri kerak, mantel, inti luar, dan inti dalam.',
        hint: 'Sebutkan sifat, bahan penyusun, dan posisinya.'
      },
      {
        q: 'Mengapa bagian dalam bumi sangat panas? Jelaskan dengan bahasamu sendiri.',
        hint: 'Kaitkan dengan proses pembentukan bumi dan peluruhan zat radioaktif.'
      },
      {
        q: 'Sebutkan dua cara menjaga bumi dan jelaskan manfaatnya bagi kehidupan.',
        hint: 'Contoh: menghemat energi, mengurangi sampah, menanam pohon.'
      }
    ]
  }
};
