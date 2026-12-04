/* ============================================================
   LMS PETUALANGAN KE BAWAH TANAH BUMI
   Aplikasi satu halaman, tanpa build.
   ============================================================ */
(function () {
  'use strict';

  const CFG = window.LMS_CONFIG;
  const DATA = window.LMS_DATA;
  const COMPONENTS = ['diskusi', 'kuis', 'project', 'evaluasi'];

  const STORE = {
    session: 'lms_session_v1',
    scores: 'lms_scores_v1',
    submissions: 'lms_submissions_v1',
    pending: 'lms_pending_v1',
    seen: 'lms_seen_v1',
    students: 'lms_students_v1',
    lastSync: 'lms_last_sync_v1'
  };

  const ACTIVITY_MAP = {
    diskusi: { level: 5, label: 'LMS Diskusi', code: 'lms-diskusi' },
    kuis: { level: 6, label: 'LMS Kuis', code: 'lms-kuis' },
    project: { level: 7, label: 'LMS Scrapbook', code: 'lms-project' },
    evaluasi: { level: 8, label: 'LMS Evaluasi', code: 'lms-evaluasi' }
  };

  const STUDENT_NAV = [
    { id: 'home', label: 'Beranda', icon: 'home' },
    { id: 'materi', label: 'Materi', icon: 'book' },
    { id: 'aktivitas', label: 'Aktivitas', icon: 'game' },
    { id: 'diskusi', label: 'Diskusi', icon: 'chat' },
    { id: 'evaluasi', label: 'Evaluasi', icon: 'quiz' },
    { id: 'nilai', label: 'Nilai', icon: 'chart' }
  ];

  const TEACHER_NAV = [
    { id: 'overview', label: 'Ringkasan', icon: 'home' },
    { id: 'scores', label: 'Rekap Nilai', icon: 'chart' },
    { id: 'submissions', label: 'Tugas & Diskusi', icon: 'file' },
    { id: 'guide', label: 'Panduan', icon: 'info' }
  ];

  const TITLES = {
    home: 'Beranda',
    materi: 'Materi',
    aktivitas: 'Aktivitas & Connect',
    diskusi: 'Diskusi',
    evaluasi: 'Evaluasi',
    nilai: 'Nilai Saya',
    overview: 'Ringkasan Kelas',
    scores: 'Rekap Nilai',
    submissions: 'Tugas & Diskusi',
    guide: 'Panduan'
  };

  /* ---------- Ikon ---------- */
  const ICONS = {
    layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
    home: '<path d="m3 10.5 9-7.5 9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 0-2 2V5Z"/><path d="M8 3v18"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3Z"/>',
    game: '<rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4"/><path d="M15.5 11h.01M18 13h.01"/>',
    chat: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z"/>',
    quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1 1-1 1.7"/><path d="M12 17h.01"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m20 4-8.5 8.5M20 20l-8.5-8.5"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/>',
    external: '<path d="M14 3h7v7"/><path d="M10 14 21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    award: '<circle cx="12" cy="8" r="5"/><path d="m8.5 12-1.5 9 5-3 5 3-1.5-9"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    play: '<path d="m8 5 11 7-11 7Z"/>',
    arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9Z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/>',
    alert: '<path d="M12 3 2.5 20h19L12 3Z"/><path d="M12 9v5"/><path d="M12 17h.01"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6"/>',
    cloud: '<path d="M17.5 19a4.5 4.5 0 0 0 .5-9 6 6 0 0 0-11.6 1.7A3.5 3.5 0 0 0 6.5 19h11Z"/>',
    lock: '<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'
  };

  function icon(name, size) {
    const s = size || 20;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  /* ---------- State ---------- */
  const state = {
    session: read(STORE.session, null),
    scores: read(STORE.scores, {}),
    submissions: read(STORE.submissions, {}),
    pending: read(STORE.pending, []),
    seen: read(STORE.seen, {}),
    students: read(STORE.students, {}),
    lastSync: read(STORE.lastSync, null),
    view: 'home',
    loginRole: 'siswa',
    quiz: null,
    csv: null,
    syncing: 0
  };

  /* ---------- Penyimpanan ---------- */
  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const val = JSON.parse(raw);
      return val === null || val === undefined ? fallback : val;
    } catch (e) {
      return fallback;
    }
  }

  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  function uid() {
    if (window.crypto && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
    return 'lms-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 9);
  }

  /* ---------- Utilitas ---------- */
  function esc(value) {
    return String(value === null || value === undefined ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function clampScore(value) {
    const n = Number(value);
    if (!isFinite(n)) return 0;
    return Math.max(0, Math.min(100, Math.round(n)));
  }

  function studentKey(name, kelas) {
    return String(name || '').trim().toLowerCase() + '|' + String(kelas || '').trim().toLowerCase();
  }

  function initials(name) {
    return String(name || '?').trim().split(/\s+/).slice(0, 2).map(function (w) { return w.charAt(0); }).join('').toUpperCase();
  }

  function formatDate(value) {
    if (!value) return '-';
    const d = new Date(value);
    if (isNaN(d.getTime())) return '-';
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function formatDateTime(value) {
    if (!value) return '-';
    const d = new Date(value);
    if (isNaN(d.getTime())) return '-';
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) + ', ' + d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  }

  function scoreClass(value) {
    if (value === null || value === undefined) return 'empty';
    const n = Number(value);
    if (n >= 80) return 'good';
    if (n >= 60) return 'mid';
    return 'low';
  }

  function scorePill(value) {
    if (value === null || value === undefined || value === '') return '<span class="score-pill empty">-</span>';
    return '<span class="score-pill ' + scoreClass(value) + '">' + clampScore(value) + '</span>';
  }

  function weightedGrade(rec) {
    let total = 0;
    let weight = 0;
    COMPONENTS.forEach(function (c) {
      if (rec && rec[c] !== null && rec[c] !== undefined && rec[c] !== '') {
        const w = Number(CFG.weights[c]) || 0;
        total += Number(rec[c]) * w;
        weight += w;
      }
    });
    return weight ? Math.round(total / weight) : null;
  }

  function stars(value) {
    const n = Number(value || 0);
    if (n >= 90) return 3;
    if (n >= 75) return 2;
    if (n >= 60) return 1;
    return 0;
  }

  function scoreStarsHTML(value) {
    const n = stars(value);
    let out = '';
    for (let i = 0; i < 3; i++) {
      out += '<span style="color:' + (i < n ? 'var(--gold)' : 'var(--line-strong)') + '">' + icon('star', 16) + '</span>';
    }
    return out;
  }

  function ensureScoreRecord(name, kelas) {
    const key = studentKey(name, kelas);
    if (!state.scores[key]) {
      state.scores[key] = {
        key: key,
        nama: name,
        kelas: kelas,
        diskusi: null,
        kuis: null,
        project: null,
        evaluasi: null,
        updatedAt: {}
      };
    } else {
      state.scores[key].nama = name || state.scores[key].nama;
      state.scores[key].kelas = kelas || state.scores[key].kelas;
    }
    return state.scores[key];
  }

  function saveComponentScore(name, kelas, component, value, meta) {
    const rec = ensureScoreRecord(name, kelas);
    const score = clampScore(value);
    rec[component] = score;
    rec.updatedAt = rec.updatedAt || {};
    rec.updatedAt[component] = new Date().toISOString();
    write(STORE.scores, state.scores);
    submitScoreRecord(rec, component, score, meta || {});
    return rec;
  }

  /* ---------- Kirim nilai ---------- */
  function submitScoreRecord(rec, component, score, meta) {
    const map = ACTIVITY_MAP[component];
    if (!map) return;
    const payload = {
      id: uid(),
      waktu: new Date().toISOString(),
      nama: rec.nama,
      kelas: rec.kelas,
      level: map.level,
      levelNama: map.label,
      aktivitas: map.code,
      bintang: stars(score),
      salah: Number(meta.salah) || 0,
      nyawa: 0,
      kombo: 0,
      skor: clampScore(score),
      benar: Number(meta.benar) || 0
    };
    queueAndSend(payload);
  }

  function queueAndSend(payload) {
    if (!state.pending.some(function (p) { return p.id === payload.id; })) {
      state.pending.push(payload);
      write(STORE.pending, state.pending);
    }
    updateSyncBadge('sync');
    sendPayload(payload);
  }

  async function sendPayload(payload) {
    state.syncing += 1;
    updateSyncBadge('sync');
    const options = {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify(payload),
      redirect: 'follow',
      cache: 'no-store'
    };
    let ok = false;
    try {
      const res = await fetch(CFG.scoreEndpoint, options);
      let data = null;
      try { data = await res.json(); } catch (e) {}
      ok = !!(data && data.ok);
      if (!ok) console.warn('Nilai belum diterima:', (data && data.error) || ('HTTP ' + res.status));
    } catch (e) {
      try {
        await fetch(CFG.scoreEndpoint, Object.assign({}, options, { mode: 'no-cors' }));
        ok = true;
      } catch (e2) {
        console.warn('Koneksi nilai gagal:', e2);
      }
    }
    state.syncing = Math.max(0, state.syncing - 1);
    if (ok) {
      state.pending = state.pending.filter(function (p) { return p.id !== payload.id; });
      write(STORE.pending, state.pending);
      state.lastSync = new Date().toISOString();
      write(STORE.lastSync, state.lastSync);
    }
    updateSyncBadge(ok ? 'ok' : 'fail');
  }

  async function flushPending() {
    if (!state.pending.length) return;
    const list = state.pending.slice(0, 30);
    for (const payload of list) {
      await sendPayload(payload);
    }
  }

  function updateSyncBadge(mode) {
    const el = document.getElementById('syncBadge');
    if (!el) return;
    let text = 'Siap';
    let cls = '';
    if (mode === 'sync' || state.syncing > 0) {
      text = 'Menyimpan';
      cls = '';
    } else if (state.pending.length) {
      text = state.pending.length + ' menunggu';
      cls = 'fail';
    } else if (state.lastSync) {
      text = 'Tersimpan';
      cls = 'ok';
    }
    el.className = 'sync-badge ' + cls;
    el.innerHTML = '<span class="sync-dot"></span><span>' + esc(text) + '</span>';
  }

  /* ---------- Login ---------- */
  function renderLogin() {
    const app = document.getElementById('app');
    app.className = '';
    const isStudent = state.loginRole === 'siswa';
    app.innerHTML = `
      <main class="login">
        <section class="login-hero">
          <div class="brand-line">
            <span class="brand-mark">${icon('layers', 24)}</span>
            <div>
              <strong>${esc(CFG.schoolName)}</strong>
              <span>Ruang belajar IPA</span>
            </div>
          </div>
          <div class="login-copy">
            <span class="eyebrow">Kelas Digital</span>
            <h1>Petualangan ke Bawah Tanah <em>Bumi</em></h1>
            <p>Selamat datang di kelas digital Petualangan ke Bawah Tanah Bumi. Belajar empat lapisan bumi lewat bacaan, video, game, aktivitas, dan evaluasi dalam satu tempat.</p>
            <div class="login-badges">
              <span>${icon('layers', 15)} 4 lapisan bumi</span>
              <span>${icon('game', 15)} 3 aktivitas game</span>
              <span>${icon('award', 15)} 4 komponen nilai</span>
            </div>
          </div>
          <div class="login-art">
            <img src="../poster-bumi.png" alt="Ilustrasi lapisan bumi" onerror="this.style.display='none'">
            <div class="login-art-note">
              <strong>Satu ruang, banyak cara belajar</strong>
              <p>Materi, permainan, scrapbook, diskusi, dan evaluasi saling terhubung.</p>
            </div>
          </div>
        </section>

        <section class="login-panel">
          <div class="login-card">
            <div class="segmented" role="tablist" aria-label="Pilih peran">
              <button class="seg ${isStudent ? 'active' : ''}" type="button" data-login-role="siswa">Siswa</button>
              <button class="seg ${!isStudent ? 'active' : ''}" type="button" data-login-role="guru">Guru</button>
            </div>
            <h2>${isStudent ? 'Masuk kelas' : 'Masuk sebagai guru'}</h2>
            <p>${isStudent ? 'Gunakan nama lengkap, kelas, dan kode kelas dari guru.' : 'Gunakan akun guru untuk membuka rekap nilai dan tugas.'}</p>
            <p class="form-error" id="loginError"></p>
            <form id="loginForm" novalidate>
              ${isStudent ? studentLoginFields() : teacherLoginFields()}
              <input type="hidden" id="loginRole" value="${state.loginRole}">
              <button class="btn btn-lg btn-block" type="submit">${icon(isStudent ? 'arrow' : 'lock', 18)} ${isStudent ? 'Masuk kelas' : 'Masuk ruang guru'}</button>
            </form>
            <p class="login-foot">${isStudent ? 'Kode kelas diberikan oleh guru. Hubungi guru jika belum menerimanya.' : 'Akun guru diatur di berkas konfigurasi LMS.'}</p>
          </div>
        </section>
      </main>
    `;

    document.querySelectorAll('[data-login-role]').forEach(function (btn) {
      btn.onclick = function () {
        state.loginRole = btn.dataset.loginRole;
        renderLogin();
      };
    });
    document.getElementById('loginForm').onsubmit = handleLogin;
  }

  function studentLoginFields() {
    return `
      <div class="field">
        <label for="loginName">Nama lengkap</label>
        <input id="loginName" name="name" type="text" autocomplete="name" maxlength="40" placeholder="Contoh: Ni Putu Ayu" autofocus>
      </div>
      <div class="field">
        <label for="loginClass">Kelas</label>
        <input id="loginClass" name="class" type="text" maxlength="20" placeholder="Contoh: 5A">
      </div>
      <div class="field">
        <label for="loginCode">Kode kelas</label>
        <input id="loginCode" name="code" type="password" maxlength="40" placeholder="Kode dari guru">
        <span class="field-hint">Kode kelas membedakan kelas yang satu dengan kelas lainnya.</span>
      </div>
    `;
  }

  function teacherLoginFields() {
    return `
      <div class="field">
        <label for="loginUser">Nama pengguna</label>
        <input id="loginUser" name="username" type="text" autocomplete="username" maxlength="40" placeholder="Nama pengguna guru" autofocus>
      </div>
      <div class="field">
        <label for="loginPass">Kata sandi</label>
        <input id="loginPass" name="password" type="password" autocomplete="current-password" maxlength="80" placeholder="Kata sandi">
      </div>
    `;
  }

  function handleLogin(event) {
    event.preventDefault();
    const err = document.getElementById('loginError');
    const role = document.getElementById('loginRole').value;
    err.classList.remove('show');
    err.textContent = '';

    if (role === 'siswa') {
      const name = document.getElementById('loginName').value.trim().replace(/\s+/g, ' ');
      const kelas = document.getElementById('loginClass').value.trim().replace(/\s+/g, ' ');
      const code = document.getElementById('loginCode').value.trim();
      if (name.length < 2) return showLoginError('Nama minimal dua huruf.');
      if (!kelas) return showLoginError('Kelas wajib diisi.');
      if (code.toUpperCase() !== String(CFG.studentCode).toUpperCase()) {
        return showLoginError('Kode kelas belum tepat. Tanyakan kepada guru.');
      }
      const key = studentKey(name, kelas);
      state.session = { role: 'siswa', name: name, kelas: kelas, key: key, since: new Date().toISOString() };
      state.students[key] = { key: key, nama: name, kelas: kelas, lastLogin: new Date().toISOString() };
      write(STORE.students, state.students);
      write(STORE.session, state.session);
      state.quiz = null;
      state.view = 'home';
      history.replaceState(null, '', '#home');
      renderShell();
      toast('Selamat datang, ' + name + '.', 'ok');
      return;
    }

    const username = document.getElementById('loginUser').value.trim();
    const password = document.getElementById('loginPass').value;
    if (username !== CFG.teacher.username || password !== CFG.teacher.password) {
      return showLoginError('Nama pengguna atau kata sandi guru belum tepat.');
    }
    state.session = { role: 'guru', name: CFG.teacher.displayName, key: 'guru', since: new Date().toISOString() };
    write(STORE.session, state.session);
    state.quiz = null;
    state.view = 'overview';
    history.replaceState(null, '', '#overview');
    renderShell();
    toast('Ruang guru dibuka.', 'ok');
  }

  function showLoginError(message) {
    const err = document.getElementById('loginError');
    err.textContent = message;
    err.classList.add('show');
  }

  function logout() {
    if (!confirm('Keluar dari kelas digital?')) return;
    localStorage.removeItem(STORE.session);
    state.session = null;
    state.quiz = null;
    state.view = 'home';
    history.replaceState(null, '', location.pathname);
    renderLogin();
  }

  /* ---------- Shell ---------- */
  function renderShell() {
    if (!state.session) {
      renderLogin();
      return;
    }
    const isTeacher = state.session.role === 'guru';
    const nav = isTeacher ? TEACHER_NAV : STUDENT_NAV;
    if (!nav.some(function (n) { return n.id === state.view; })) {
      state.view = isTeacher ? 'overview' : 'home';
    }
    const app = document.getElementById('app');
    app.className = 'app';
    app.innerHTML = `
      <div class="drawer-back" id="drawerBack"></div>
      <aside class="sidebar">
        <div class="brand-line">
          <span class="brand-mark">${icon('layers', 23)}</span>
          <div>
            <strong>${esc(CFG.schoolName)}</strong>
            <span>${isTeacher ? 'Ruang Guru' : 'Kelas Siswa'}</span>
          </div>
        </div>
        <nav class="nav" aria-label="Navigasi utama">
          <div class="nav-label">${isTeacher ? 'Kelola kelas' : 'Menu belajar'}</div>
          ${nav.map(function (item) { return navButton(item, state.view === item.id); }).join('')}
        </nav>
        <div class="sidebar-foot">
          <div class="user-card">
            <span class="avatar">${esc(initials(state.session.name))}</span>
            <div class="grow">
              <strong class="truncate">${esc(state.session.name)}</strong>
              <span>${isTeacher ? 'Guru' : 'Kelas ' + esc(state.session.kelas)}</span>
            </div>
          </div>
          <button class="btn btn-ghost btn-block" id="logoutBtn" type="button">${icon('logout', 18)} Keluar</button>
        </div>
      </aside>

      <div class="main-wrap">
        <header class="topbar">
          <button class="icon-btn mobile-menu" id="menuBtn" type="button" aria-label="Buka menu">${icon('menu', 20)}</button>
          <div class="grow">
            <div class="topbar-kicker">${isTeacher ? 'Ruang guru' : 'Kelas ' + esc(state.session.kelas)}</div>
            <h1 id="pageTitle">${esc(TITLES[state.view] || '')}</h1>
          </div>
          <div class="topbar-right">
            <div class="sync-badge" id="syncBadge"><span class="sync-dot"></span><span>Siap</span></div>
          </div>
        </header>
        <main id="content" class="content"></main>
      </div>

      <nav class="mobile-nav" aria-label="Navigasi bawah">
        ${nav.map(function (item) { return navButton(item, state.view === item.id); }).join('')}
      </nav>
    `;

    document.querySelectorAll('[data-nav]').forEach(function (btn) {
      btn.onclick = function () {
        navigate(btn.dataset.nav);
        closeDrawer();
      };
    });
    document.getElementById('logoutBtn').onclick = logout;
    document.getElementById('menuBtn').onclick = function () {
      app.classList.toggle('drawer-open');
    };
    document.getElementById('drawerBack').onclick = closeDrawer;
    renderView();
  }

  function navButton(item, active) {
    return '<button class="nav-item ' + (active ? 'active' : '') + '" type="button" data-nav="' + item.id + '">' +
      icon(item.icon, 19) + '<span>' + esc(item.label) + '</span></button>';
  }

  function closeDrawer() {
    const app = document.querySelector('.app');
    if (app) app.classList.remove('drawer-open');
  }

  function navigate(view) {
    const isTeacher = state.session && state.session.role === 'guru';
    const nav = isTeacher ? TEACHER_NAV : STUDENT_NAV;
    if (!nav.some(function (n) { return n.id === view; })) return;
    state.view = view;
    state.quiz = null;
    history.replaceState(null, '', '#' + view);
    renderShell();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderView() {
    const el = document.getElementById('content');
    const title = document.getElementById('pageTitle');
    if (title) title.textContent = TITLES[state.view] || '';
    if (!state.session) return;
    if (state.session.role === 'guru') {
      if (state.view === 'overview') renderTeacherOverview(el);
      else if (state.view === 'scores') renderTeacherScores(el);
      else if (state.view === 'submissions') renderTeacherSubmissions(el);
      else renderTeacherGuide(el);
    } else {
      if (state.view === 'home') renderStudentHome(el);
      else if (state.view === 'materi') renderStudentMateri(el);
      else if (state.view === 'aktivitas') renderStudentActivities(el);
      else if (state.view === 'diskusi') renderStudentDiscussion(el);
      else if (state.view === 'evaluasi') renderStudentEvaluation(el);
      else renderStudentScores(el);
    }
    updateSyncBadge();
  }

  /* ---------- Beranda siswa ---------- */
  function renderStudentHome(el) {
    const s = state.session;
    const rec = state.scores[s.key] || {};
    const grade = weightedGrade(rec);
    const filled = COMPONENTS.filter(function (c) { return rec[c] !== null && rec[c] !== undefined; }).length;

    el.innerHTML = `
      <section class="hero">
        <div class="hero-copy">
          <span class="eyebrow">Selamat datang</span>
          <h2>Halo, <em>${esc(s.name)}</em>. Selamat datang di kelas digital Petualangan ke Bawah Tanah Bumi.</h2>
          <p>Kamu akan menjelajahi empat lapisan bumi lewat bacaan, video, game, dan aktivitas. Setiap langkah belajar akan membantu kamu memahami bumi tempat kita tinggal.</p>
          <div class="hero-actions">
            <button class="btn btn-lg" type="button" data-go="materi">${icon('book', 18)} Mulai dari materi</button>
            <button class="btn btn-ghost btn-lg" type="button" data-go="evaluasi">${icon('quiz', 18)} Lihat evaluasi</button>
          </div>
          <div class="hero-meta">
            <span>${icon('layers', 15)} 4 lapisan bumi</span>
            <span>${icon('game', 15)} 3 aktivitas game</span>
            <span>${icon('clock', 15)} Belajar mandiri</span>
          </div>
        </div>
        <div class="hero-art">
          <img src="../poster-bumi.png" alt="Poster lapisan bumi" onerror="this.style.display='none'">
        </div>
      </section>

      <div class="grid grid-2" style="margin-top:16px;">
        <section class="card">
          <span class="eyebrow">Tujuan pembelajaran</span>
          <h3 style="margin:10px 0 14px;">Setelah belajar, kamu dapat:</h3>
          <ul class="clean-list">
            ${DATA.objectives.map(function (item) { return '<li>' + esc(item) + '</li>'; }).join('')}
          </ul>
        </section>
        <section class="card">
          <span class="eyebrow">Petunjuk belajar</span>
          <h3 style="margin:10px 0 14px;">Ikuti langkah berikut:</h3>
          <ol class="steps">
            ${DATA.instructions.map(function (item) { return '<li>' + esc(item) + '</li>'; }).join('')}
          </ol>
        </section>
      </div>

      <div class="section-head">
        <div>
          <h2>Progres Nilai</h2>
          <p>${filled} dari 4 komponen sudah memiliki nilai.</p>
        </div>
        <button class="btn btn-soft" type="button" data-go="nilai">${icon('chart', 18)} Lihat rincian</button>
      </div>
      <div class="grid grid-4">
        ${COMPONENTS.map(function (c) { return scoreCardHTML(c, rec[c]); }).join('')}
      </div>

      <div class="section-head">
        <div>
          <h2>Langkah Berikutnya</h2>
          <p>Pilih kegiatan yang ingin kamu lanjutkan.</p>
        </div>
      </div>
      <div class="grid grid-3">
        ${quickCard('book', 'violet', 'Materi', 'Baca ebook dan tonton video tentang lapisan bumi.', 'materi')}
        ${quickCard('game', 'green', 'Aktivitas', 'Mainkan game, buat scrapbook, dan hubungkan materi dengan kehidupan.', 'aktivitas')}
        ${quickCard('quiz', 'sky', 'Evaluasi', 'Kerjakan kuis dan evaluasi akhir untuk mengukur pemahaman.', 'evaluasi')}
      </div>

      ${grade !== null ? `
        <div class="card" style="margin-top:16px;display:flex;align-items:center;gap:18px;flex-wrap:wrap;">
          <div class="progress-ring" style="--p:${grade}"><span>${grade}<small>Nilai</small></span></div>
          <div class="grow">
            <span class="eyebrow">Nilai sementara</span>
            <h3 style="margin:6px 0 4px;">Teruskan belajarmu</h3>
            <p>Nilai ini dihitung dari komponen yang sudah terisi. Nilai diskusi dan project akan diisi guru setelah kegiatan selesai.</p>
          </div>
          <button class="btn btn-ghost" type="button" data-go="nilai">Rincian nilai ${icon('arrow', 16)}</button>
        </div>
      ` : ''}
    `;

    el.querySelectorAll('[data-go]').forEach(function (btn) {
      btn.onclick = function () { navigate(btn.dataset.go); };
    });
  }

  function quickCard(ico, tone, title, desc, view) {
    return `
      <article class="material">
        <div class="material-top">
          <span class="tile ${tone}">${icon(ico, 22)}</span>
          <div><h3>${esc(title)}</h3></div>
        </div>
        <p>${esc(desc)}</p>
        <div class="material-foot">
          <span class="tag">Buka</span>
          <button class="btn btn-soft btn-sm" type="button" data-go="${view}">Buka ${icon('arrow', 16)}</button>
        </div>
      </article>
    `;
  }

  function scoreCardHTML(component, value) {
    const c = CFG.components[component];
    const weight = CFG.weights[component];
    const has = value !== null && value !== undefined && value !== '';
    const pct = has ? clampScore(value) : 0;
    const toneClass = c.tone === 'violet' ? '' : c.tone;
    return `
      <div class="score-card">
        <div class="score-top">
          <span class="score-label">${esc(c.label)}</span>
          <span class="tile ${c.tone}">${icon(c.icon, 19)}</span>
        </div>
        <div class="score-value">${has ? pct : '--'}<small>/100</small></div>
        <div class="track ${toneClass}"><span style="width:${pct}%"></span></div>
        <div class="score-foot"><span>Bobot ${weight}%</span><span>${has ? 'Terisi' : 'Belum ada'}</span></div>
      </div>
    `;
  }

  /* ---------- Materi ---------- */
  function renderStudentMateri(el) {
    el.innerHTML = `
      <div class="section-head">
        <div>
          <h2>Materi Pembelajaran</h2>
          <p>Mulai dari bacaan, lanjutkan dengan video, lalu uji pemahaman lewat game.</p>
        </div>
      </div>
      <div class="grid grid-3">
        ${materialCard('ebook', DATA.materials.ebook, { icon: 'book', tone: 'violet', cta: 'Baca ebook' })}
        ${materialCard('video', DATA.materials.video, { icon: 'video', tone: 'sky', cta: 'Tonton video' })}
        ${materialCard('game', DATA.materials.game, { icon: 'game', tone: 'green', cta: 'Mainkan game' })}
      </div>
      <div class="card card-quiet" style="margin-top:16px;">
        <div class="row" style="align-items:flex-start;gap:14px;">
          <span class="tile gold">${icon('info', 22)}</span>
          <div>
            <h3 style="margin-bottom:6px;">Cara belajar yang disarankan</h3>
            <p>Baca ebook terlebih dahulu, lalu tonton video. Setelah itu mainkan game untuk menguji pemahaman. Tandai materi yang sudah selesai agar progres belajarmu terlihat.</p>
          </div>
        </div>
      </div>
    `;
    wireMaterialButtons(el);
  }

  function materialCard(kind, data, extra) {
    const seen = (state.seen[state.session.key] || []).indexOf(kind) >= 0;
    return `
      <article class="material">
        <div class="material-top">
          <span class="tile ${extra.tone}">${icon(extra.icon, 22)}</span>
          <div>
            <span class="tag">${esc(data.tag)}</span>
            <h3 style="margin-top:7px;">${esc(data.title)}</h3>
          </div>
        </div>
        <p>${esc(data.description)}</p>
        <div class="material-foot">
          <button class="btn btn-soft" type="button" data-open-material="${kind}">${esc(extra.cta)} ${icon('arrow', 16)}</button>
          ${seen ? '<span class="done-mark">' + icon('check', 14) + ' Selesai</span>' : '<button class="btn btn-quiet small" type="button" data-seen-material="' + kind + '">Tandai selesai</button>'}
        </div>
      </article>
    `;
  }

  function wireMaterialButtons(el) {
    el.querySelectorAll('[data-open-material]').forEach(function (btn) {
      btn.onclick = function () { openMaterialModal(btn.dataset.openMaterial); };
    });
    el.querySelectorAll('[data-seen-material]').forEach(function (btn) {
      btn.onclick = function () {
        const key = state.session.key;
        const list = state.seen[key] || [];
        if (list.indexOf(btn.dataset.seenMaterial) < 0) list.push(btn.dataset.seenMaterial);
        state.seen[key] = list;
        write(STORE.seen, state.seen);
        renderView();
        toast('Materi ditandai selesai.', 'ok');
      };
    });
  }

  function openMaterialModal(kind) {
    if (kind === 'ebook') {
      openMediaModal('Ebook Lapisan Bumi', 'Flipbook interaktif tentang empat lapisan bumi.', CFG.links.ebook, CFG.links.ebook, '');
    } else if (kind === 'video') {
      openMediaModal('Video Materi', 'Tonton video animasi tentang lapisan bumi.', CFG.links.videoPreview, CFG.links.video, '');
    } else if (kind === 'game') {
      openMediaModal('Game Petualangan ke Bawah Tanah Bumi', 'Selesaikan tiga aktivitas di game. Nilai game otomatis masuk ke Spreadsheet.', CFG.links.game, CFG.links.game, 'game');
    }
  }

  function openMediaModal(title, subtitle, embedUrl, externalUrl, frameType) {
    const frame = frameType === 'game'
      ? '<div class="frame-game"><iframe src="' + esc(embedUrl) + '" title="' + esc(title) + '" allowfullscreen></iframe></div>'
      : '<div class="frame-16x9"><iframe src="' + esc(embedUrl) + '" title="' + esc(title) + '" allowfullscreen loading="lazy"></iframe></div>';
    openModal(title, subtitle, frame + `
      <div class="modal-actions" style="justify-content:space-between;">
        <span class="small muted">Jika konten tidak tampil, buka di tab baru.</span>
        <a class="btn btn-ghost" href="${esc(externalUrl)}" target="_blank" rel="noopener">${icon('external', 17)} Buka di tab baru</a>
      </div>
    `);
  }

  /* ---------- Aktivitas ---------- */
  function renderStudentActivities(el) {
    const sub = state.submissions[state.session.key] || {};
    el.innerHTML = `
      <div class="section-head">
        <div>
          <h2>Aktivitas & Connect</h2>
          <p>Lakukan, buat, dan hubungkan materi dengan kehidupan sehari-hari.</p>
        </div>
      </div>
      <div class="grid grid-2">
        ${activityCard('animation', DATA.activities.animation, 'Tonton animasi', 'sky', '')}
        ${activityCard('game', DATA.activities.game, 'Mainkan game', 'green', '')}
        ${activityCard('scrapbook', DATA.activities.scrapbook, 'Buka formulir', 'peach', sub.project ? '<span class="badge green">Terkumpul</span>' : '<span class="badge muted">Belum</span>')}
        ${activityCard('connect', DATA.activities.connect, 'Tulis refleksi', 'violet', sub.connect ? '<span class="badge green">Sudah diisi</span>' : '<span class="badge muted">Belum</span>')}
      </div>
      <div class="notice" style="margin-top:16px;">
        ${icon('info', 18)}
        <div>Skor diskusi dan project diisi guru setelah kegiatan selesai. Skor kuis dan evaluasi dihitung otomatis dari jawaban pilihan ganda.</div>
      </div>
    `;
    el.querySelectorAll('[data-activity]').forEach(function (btn) {
      btn.onclick = function () {
        const kind = btn.dataset.activity;
        if (kind === 'animation') openMaterialModal('video');
        else if (kind === 'game') openMaterialModal('game');
        else if (kind === 'scrapbook') openScrapbookModal();
        else openConnectModal();
      };
    });
  }

  function activityCard(kind, data, cta, tone, status) {
    const ico = kind === 'scrapbook' ? 'scissors' : kind === 'connect' ? 'chat' : kind === 'game' ? 'game' : 'video';
    return `
      <article class="material">
        <div class="material-top">
          <span class="tile ${tone}">${icon(ico, 22)}</span>
          <div>
            <span class="tag">${esc(data.tag)}</span>
            <h3 style="margin-top:7px;">${esc(data.title)}</h3>
          </div>
        </div>
        <p>${esc(data.description)}</p>
        <div class="material-foot">
          <button class="btn btn-soft" type="button" data-activity="${kind}">${esc(cta)} ${icon('arrow', 16)}</button>
          ${status}
        </div>
      </article>
    `;
  }

  function openScrapbookModal() {
    const sub = state.submissions[state.session.key] && state.submissions[state.session.key].project;
    const body = `
      <div class="grid grid-2">
        <div class="card card-quiet">
          <h3 style="margin-bottom:10px;">Langkah membuat scrapbook</h3>
          <ol class="steps">${DATA.scrapbook.steps.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('')}</ol>
        </div>
        <div class="stack">
          <div class="field">
            <label for="sbLink">Tautan scrapbook</label>
            <input id="sbLink" type="url" placeholder="https://drive.google.com/..." value="${esc(sub ? sub.link : '')}">
            <span class="field-hint">Tempel tautan Google Drive, Canva, atau aplikasi lain.</span>
          </div>
          <div class="field">
            <label for="sbReflection">Refleksi singkat</label>
            <textarea id="sbReflection" placeholder="Apa hal baru yang kamu pelajari saat membuat scrapbook?">${esc(sub ? sub.reflection : '')}</textarea>
          </div>
          ${sub ? '<p class="small muted">Terkumpul pada ' + formatDateTime(sub.at) + '. Kamu masih bisa memperbarui.</p>' : ''}
        </div>
      </div>
    `;
    openModal('Scrapbook Lapisan Bumi', 'Kumpulkan karya dan refleksimu di sini.', body, [
      { label: 'Batal', className: 'btn-ghost', onClick: closeModal },
      {
        label: 'Simpan scrapbook', className: 'btn', onClick: function () {
          const link = document.getElementById('sbLink').value.trim();
          const reflection = document.getElementById('sbReflection').value.trim();
          if (!link || !/^https?:\/\//i.test(link)) { toast('Masukkan tautan yang diawali http:// atau https://.', 'fail'); return; }
          if (reflection.length < 20) { toast('Tulis refleksi minimal 20 karakter.', 'fail'); return; }
          saveSubmission('project', { link: link, reflection: reflection });
          closeModal();
          renderView();
          toast('Scrapbook terkumpul. Guru akan memberi skor project.', 'ok');
        }
      }
    ]);
  }

  function openConnectModal() {
    const sub = state.submissions[state.session.key] && state.submissions[state.session.key].connect;
    const body = `
      <p style="margin-bottom:14px;">${esc(DATA.connect.prompt)}</p>
      <div class="field">
        <label for="connectText">Ceritamu</label>
        <textarea id="connectText" placeholder="Tulis pengalaman atau pengamatanmu..." style="min-height:160px;">${esc(sub ? sub.text : '')}</textarea>
        <span class="field-hint">Minimal ${DATA.connect.minLength} karakter.</span>
      </div>
      ${sub ? '<p class="small muted">Disimpan pada ' + formatDateTime(sub.at) + '.</p>' : ''}
    `;
    openModal('Connect: Bumi di Sekitarmu', 'Hubungkan materi dengan pengalamanmu.', body, [
      { label: 'Batal', className: 'btn-ghost', onClick: closeModal },
      {
        label: 'Simpan refleksi', className: 'btn', onClick: function () {
          const text = document.getElementById('connectText').value.trim();
          if (text.length < DATA.connect.minLength) { toast('Tulis minimal ' + DATA.connect.minLength + ' karakter.', 'fail'); return; }
          saveSubmission('connect', { text: text });
          closeModal();
          renderView();
          toast('Refleksi tersimpan.', 'ok');
        }
      }
    ]);
  }

  /* ---------- Diskusi ---------- */
  function renderStudentDiscussion(el) {
    const s = state.session;
    const sub = state.submissions[s.key] && state.submissions[s.key].diskusi;
    const rec = state.scores[s.key] || {};
    const score = rec.diskusi;
    el.innerHTML = `
      <div class="section-head">
        <div>
          <h2>${esc(DATA.discussion.title)}</h2>
          <p>Diskusi ini melatih kemampuanmu menjelaskan alasan dan memberi contoh.</p>
        </div>
        ${score !== null && score !== undefined ? '<span class="badge green">Skor ' + clampScore(score) + '</span>' : '<span class="badge muted">Menunggu penilaian</span>'}
      </div>
      <div class="grid grid-2">
        <section class="card">
          <span class="eyebrow">Pertanyaan diskusi</span>
          <h3 style="margin:9px 0 10px;">${esc(DATA.discussion.title)}</h3>
          <p>${esc(DATA.discussion.prompt)}</p>
          <div class="notice" style="margin-top:16px;">
            ${icon('info', 18)}
            <div>Skor diskusi diberikan guru setelah membaca jawabanmu. Panjang jawaban minimal ${DATA.discussion.minLength} karakter.</div>
          </div>
        </section>
        <section class="card">
          <div class="field">
            <label for="discussionText">Jawabanmu</label>
            <textarea id="discussionText" style="min-height:220px;" placeholder="Tulis jawabanmu di sini...">${esc(sub ? sub.text : '')}</textarea>
            <span class="field-hint" id="discussionCount">0 karakter</span>
          </div>
          <div class="row" style="justify-content:space-between;">
            <span class="small muted">${sub ? 'Terkirim ' + formatDateTime(sub.at) : 'Belum dikirim'}</span>
            <button class="btn" type="button" id="sendDiscussion">${icon('arrow', 17)} Kirim jawaban</button>
          </div>
        </section>
      </div>
    `;
    const area = document.getElementById('discussionText');
    const count = document.getElementById('discussionCount');
    function updateCount() {
      const n = area.value.trim().length;
      count.textContent = n + ' karakter' + (n < DATA.discussion.minLength ? ' (minimal ' + DATA.discussion.minLength + ')' : '');
      count.style.color = n >= DATA.discussion.minLength ? 'var(--green)' : 'var(--muted)';
    }
    area.addEventListener('input', updateCount);
    updateCount();
    document.getElementById('sendDiscussion').onclick = function () {
      const text = area.value.trim();
      if (text.length < DATA.discussion.minLength) {
        toast('Tulis minimal ' + DATA.discussion.minLength + ' karakter.', 'fail');
        return;
      }
      saveSubmission('diskusi', { text: text });
      renderView();
      toast('Jawaban diskusi terkirim. Guru akan menilai.', 'ok');
    };
  }

  /* ---------- Evaluasi dan kuis ---------- */
  function renderStudentEvaluation(el) {
    if (state.quiz) {
      renderQuizView(el);
      return;
    }
    const rec = state.scores[state.session.key] || {};
    el.innerHTML = `
      <div class="section-head">
        <div>
          <h2>Evaluasi</h2>
          <p>Kerjakan kuis materi, lalu lanjutkan dengan evaluasi akhir.</p>
        </div>
      </div>
      <div class="grid grid-2">
        ${assessmentCard('kuis', DATA.quiz.title, DATA.quiz.description, rec.kuis, rec.updatedAt && rec.updatedAt.kuis, 'Mulai kuis', 'sky', 'quiz')}
        ${assessmentCard('evaluasi', DATA.evaluation.title, DATA.evaluation.description, rec.evaluasi, rec.updatedAt && rec.updatedAt.evaluasi, 'Mulai evaluasi', 'violet', 'check')}
      </div>
      <div class="card card-quiet" style="margin-top:16px;">
        <div class="row" style="align-items:flex-start;gap:12px;">
          <span class="tile gold">${icon('award', 22)}</span>
          <div>
            <h3 style="margin-bottom:5px;">Cara penilaian</h3>
            <p>Nilai kuis dan evaluasi dihitung otomatis dari jawaban pilihan ganda. Jawaban uraian pada evaluasi disimpan untuk diperiksa guru. Guru dapat menyesuaikan skor evaluasi setelah memeriksa uraian.</p>
          </div>
        </div>
      </div>
    `;
    el.querySelectorAll('[data-start-quiz]').forEach(function (btn) {
      btn.onclick = function () { startQuiz(btn.dataset.startQuiz); };
    });
  }

  function assessmentCard(kind, title, description, value, updatedAt, cta, tone, ico) {
    const has = value !== null && value !== undefined;
    return `
      <section class="card">
        <div class="spread" style="align-items:flex-start;">
          <div class="row" style="align-items:flex-start;gap:12px;">
            <span class="tile ${tone}">${icon(ico, 22)}</span>
            <div>
              <h3>${esc(title)}</h3>
              <p style="margin-top:4px;">${esc(description)}</p>
            </div>
          </div>
          <div class="center">
            <div class="result-score" style="font-size:1.8rem;">${has ? clampScore(value) : '--'}<small>/100</small></div>
            <div class="small muted">${has ? 'Nilai terakhir' : 'Belum dikerjakan'}</div>
          </div>
        </div>
        <div class="row" style="margin-top:16px;justify-content:space-between;">
          <span class="small muted">${has ? 'Diperbarui ' + formatDate(updatedAt) : 'Kerjakan untuk mendapatkan nilai'}</span>
          <button class="btn btn-soft" type="button" data-start-quiz="${kind}">${has ? 'Ulangi' : esc(cta)} ${icon('arrow', 16)}</button>
        </div>
      </section>
    `;
  }

  function startQuiz(kind) {
    state.quiz = { kind: kind, idx: 0, correct: 0, locked: false, selected: null, done: false, score: null, total: 0 };
    renderView();
  }

  function renderQuizView(el) {
    const qz = state.quiz;
    const bank = qz.kind === 'kuis' ? DATA.quiz : DATA.evaluation;
    const total = bank.questions.length;
    if (qz.done) {
      renderQuizResult(el, bank, total);
      return;
    }
    const q = bank.questions[qz.idx];
    const pct = Math.round((qz.idx / total) * 100);
    const options = q.options.map(function (opt, i) {
      let cls = 'option';
      if (qz.locked) {
        if (i === q.answer) cls += ' correct';
        else if (i === qz.selected) cls += ' wrong';
      }
      return '<button class="' + cls + '" type="button" data-answer="' + i + '" ' + (qz.locked ? 'disabled' : '') + '>' +
        '<span class="opt-letter">' + String.fromCharCode(65 + i) + '</span><span>' + esc(opt) + '</span></button>';
    }).join('');
    const isCorrect = qz.selected === q.answer;
    el.innerHTML = `
      <div class="quiz-shell">
        <div class="quiz-head">
          <div>
            <span class="eyebrow">${qz.kind === 'kuis' ? 'Kuis materi' : 'Evaluasi akhir'}</span>
            <h2 style="margin-top:6px;">${qz.kind === 'kuis' ? 'Kuis Materi' : 'Evaluasi Akhir'}</h2>
          </div>
          <button class="btn btn-quiet" type="button" id="quizExit">${icon('close', 16)} Keluar</button>
        </div>
        <div class="card">
          <div class="quiz-progress">
            <span>Soal ${qz.idx + 1} dari ${total}</span>
            <div class="track" style="flex:1;max-width:220px;"><span style="width:${pct}%"></span></div>
          </div>
          <h3 class="question">${esc(q.q)}</h3>
          <div class="options">${options}</div>
          <div class="answer-note ${qz.locked ? 'show' : ''} ${isCorrect ? '' : 'bad'}">
            <strong>${isCorrect ? 'Tepat.' : 'Belum tepat.'}</strong> ${esc(q.explain)}
          </div>
          <div class="row" style="justify-content:flex-end;margin-top:16px;">
            ${qz.locked ? '<button class="btn" type="button" id="quizNext">' + (qz.idx + 1 >= total ? 'Lihat hasil' : 'Soal berikutnya') + ' ' + icon('arrow', 16) + '</button>' : ''}
          </div>
        </div>
      </div>
    `;
    el.querySelectorAll('[data-answer]').forEach(function (btn) {
      btn.onclick = function () { answerQuiz(Number(btn.dataset.answer)); };
    });
    document.getElementById('quizExit').onclick = function () {
      state.quiz = null;
      renderView();
    };
    const next = document.getElementById('quizNext');
    if (next) next.onclick = nextQuiz;
  }

  function answerQuiz(index) {
    const qz = state.quiz;
    if (!qz || qz.locked) return;
    const bank = qz.kind === 'kuis' ? DATA.quiz : DATA.evaluation;
    const q = bank.questions[qz.idx];
    qz.selected = index;
    qz.locked = true;
    if (index === q.answer) qz.correct += 1;
    renderView();
  }

  function nextQuiz() {
    const qz = state.quiz;
    if (!qz) return;
    const bank = qz.kind === 'kuis' ? DATA.quiz : DATA.evaluation;
    if (qz.idx + 1 >= bank.questions.length) {
      const score = Math.round((qz.correct / bank.questions.length) * 100);
      qz.done = true;
      qz.score = score;
      qz.total = bank.questions.length;
      saveComponentScore(state.session.name, state.session.kelas, qz.kind, score, {
        benar: qz.correct,
        salah: bank.questions.length - qz.correct,
        source: 'otomatis'
      });
      renderView();
      toast('Nilai ' + qz.kind + ' tersimpan dan dikirim ke Spreadsheet.', 'ok');
      return;
    }
    qz.idx += 1;
    qz.locked = false;
    qz.selected = null;
    renderView();
  }

  function renderQuizResult(el, bank, total) {
    const qz = state.quiz;
    const score = qz.score;
    const message = score >= 90 ? 'Luar biasa, pemahamanmu sangat baik.' : score >= 75 ? 'Bagus, pertahankan dan pelajari bagian yang belum tepat.' : score >= 60 ? 'Cukup. Baca kembali materi dan coba lagi.' : 'Jangan menyerah. Baca ebook dan tonton video, lalu coba lagi.';
    const sub = state.submissions[state.session.key] && state.submissions[state.session.key].essays;
    const essayBlock = qz.kind === 'evaluasi' ? `
      <div class="card" style="margin-top:16px;text-align:left;">
        <span class="eyebrow">Soal uraian</span>
        <h3 style="margin:8px 0 4px;">Jawab pertanyaan berikut</h3>
        <p>Jawaban uraian akan diperiksa guru. Skor evaluasi di atas baru dihitung dari pilihan ganda dan dapat disesuaikan guru setelah uraian diperiksa.</p>
        <div class="stack" style="margin-top:16px;">
          ${DATA.evaluation.essays.map(function (item, i) {
            const val = sub && sub.answers ? (sub.answers[i] || '') : '';
            return `
              <div class="field">
                <label for="essay${i}">${esc(item.q)}</label>
                <textarea id="essay${i}" placeholder="${esc(item.hint)}">${esc(val)}</textarea>
              </div>
            `;
          }).join('')}
        </div>
        <div class="row" style="justify-content:space-between;margin-top:10px;">
          <span class="small muted">${sub ? 'Tersimpan ' + formatDateTime(sub.at) : 'Belum disimpan'}</span>
          <button class="btn btn-green" type="button" id="saveEssays">${icon('check', 17)} Simpan jawaban uraian</button>
        </div>
      </div>
    ` : '';
    el.innerHTML = `
      <div class="card">
        <div class="result-card">
          <span class="eyebrow">${qz.kind === 'kuis' ? 'Hasil kuis' : 'Hasil evaluasi'}</span>
          <div class="result-score">${score}<small>/100</small></div>
          <div class="row" style="gap:3px;">${scoreStarsHTML(score)}</div>
          <h3>${esc(message)}</h3>
          <p>Benar ${qz.correct} dari ${total} soal pilihan ganda.</p>
          <div class="result-actions">
            <button class="btn btn-soft" type="button" id="quizAgain">${icon('refresh', 17)} Ulangi</button>
            <button class="btn btn-ghost" type="button" id="quizBack">Kembali ke evaluasi</button>
          </div>
        </div>
        ${essayBlock}
      </div>
    `;
    document.getElementById('quizAgain').onclick = function () { startQuiz(qz.kind); };
    document.getElementById('quizBack').onclick = function () { state.quiz = null; renderView(); };
    const save = document.getElementById('saveEssays');
    if (save) {
      save.onclick = function () {
        const answers = DATA.evaluation.essays.map(function (_, i) {
          const el = document.getElementById('essay' + i);
          return el ? el.value.trim() : '';
        });
        if (answers.some(function (a) { return a.length < 10; })) {
          toast('Lengkapi semua jawaban uraian minimal 10 karakter.', 'fail');
          return;
        }
        saveSubmission('essays', { answers: answers });
        renderView();
        toast('Jawaban uraian tersimpan. Guru akan memeriksanya.', 'ok');
      };
    }
  }

  /* ---------- Nilai siswa ---------- */
  function renderStudentScores(el) {
    const s = state.session;
    const rec = state.scores[s.key] || {};
    const grade = weightedGrade(rec);
    const filled = COMPONENTS.filter(function (c) { return rec[c] !== null && rec[c] !== undefined; }).length;
    const rows = COMPONENTS.map(function (c) {
      const value = rec[c];
      const has = value !== null && value !== undefined;
      return '<tr>' +
        '<td><strong>' + esc(CFG.components[c].full) + '</strong><div class="small muted">Bobot ' + CFG.weights[c] + '%</div></td>' +
        '<td class="num">' + scorePill(value) + '</td>' +
        '<td class="num">' + CFG.weights[c] + '%</td>' +
        '<td class="num">' + (has ? (Number(value) * CFG.weights[c] / 100).toFixed(1) : '-') + '</td>' +
        '<td>' + (has ? '<span class="badge green">Terisi</span>' : '<span class="badge muted">Belum</span>') + '</td>' +
        '</tr>';
    }).join('');

    el.innerHTML = `
      <div class="section-head">
        <div>
          <h2>Nilai Saya</h2>
          <p>${filled} dari 4 komponen sudah memiliki nilai.</p>
        </div>
        <div class="row">
          ${CFG.scoreCsvUrl ? '<button class="btn btn-ghost" type="button" id="reloadStudentScores">' + icon('refresh', 17) + ' Muat nilai terbaru</button>' : ''}
          <button class="btn btn-ghost" type="button" id="printScores">${icon('file', 17)} Cetak</button>
        </div>
      </div>
      <div class="grid grid-4">
        ${COMPONENTS.map(function (c) { return scoreCardHTML(c, rec[c]); }).join('')}
      </div>
      <div class="grid grid-2" style="margin-top:16px;">
        <section class="card">
          <div class="spread">
            <div>
              <span class="eyebrow">Nilai akhir</span>
              <h3 style="margin:8px 0 4px;">${grade !== null ? 'Nilai sementara' : 'Belum ada nilai'}</h3>
              <p>${grade !== null ? 'Dihitung dari komponen yang sudah terisi dengan bobot yang berlaku.' : 'Kerjakan kuis dan evaluasi untuk mulai mengumpulkan nilai.'}</p>
            </div>
            <div class="progress-ring" style="--p:${grade || 0}"><span>${grade !== null ? grade : '--'}<small>/100</small></span></div>
          </div>
          <div class="track" style="margin-top:14px;"><span style="width:${grade || 0}%"></span></div>
          <div class="row" style="justify-content:space-between;margin-top:8px;">
            <span class="small muted">${filled}/4 komponen terisi</span>
            <span class="small muted">Bobot total 100%</span>
          </div>
        </section>
        <section class="card">
          <span class="eyebrow">Catatan</span>
          <h3 style="margin:8px 0 10px;">Cara nilai dihitung</h3>
          <ul class="clean-list">
            <li>Skor kuis dan evaluasi dihitung otomatis dari jawaban pilihan ganda.</li>
            <li>Skor diskusi dan project diisi guru setelah kegiatan selesai.</li>
            <li>Nilai akhir memakai bobot diskusi ${CFG.weights.diskusi}%, kuis ${CFG.weights.kuis}%, project ${CFG.weights.project}%, dan evaluasi ${CFG.weights.evaluasi}%.</li>
            <li>Jika nilai baru saja diisi guru di perangkat lain, tekan Muat nilai terbaru.</li>
          </ul>
        </section>
      </div>
      <div class="section-head"><div><h2>Rincian Komponen</h2><p>Kontribusi setiap komponen terhadap nilai akhir.</p></div></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Komponen</th><th class="num">Skor</th><th class="num">Bobot</th><th class="num">Kontribusi</th><th>Status</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;

    const reload = document.getElementById('reloadStudentScores');
    if (reload) reload.onclick = loadCsvForStudent;
    document.getElementById('printScores').onclick = function () { window.print(); };
  }

  async function loadCsvForStudent() {
    if (!CFG.scoreCsvUrl) { toast('Guru belum mengatur tautan CSV Spreadsheet.', 'fail'); return; }
    toast('Memuat nilai dari Spreadsheet...', 'ok');
    try {
      const rows = await fetchCsvRows();
      const s = state.session;
      let changed = 0;
      rows.forEach(function (r) {
        if (studentKey(r.nama, r.kelas) !== s.key) return;
        const comp = activityToComponent(r.aktivitas);
        if (!comp) return;
        const rec = ensureScoreRecord(s.name, s.kelas);
        const t = Date.parse(r.waktu) || 0;
        const prev = Date.parse(rec.updatedAt && rec.updatedAt[comp]) || 0;
        if (t >= prev) {
          rec[comp] = clampScore(r.skor);
          rec.updatedAt = rec.updatedAt || {};
          rec.updatedAt[comp] = new Date(t || Date.now()).toISOString();
          changed += 1;
        }
      });
      write(STORE.scores, state.scores);
      renderView();
      toast(changed ? 'Nilai terbaru berhasil dimuat.' : 'Belum ada nilai baru untuk namamu.', changed ? 'ok' : 'fail');
    } catch (e) {
      toast('Gagal memuat nilai. Periksa tautan CSV dan koneksi.', 'fail');
    }
  }

  /* ---------- Tugas dan diskusi ---------- */
  function saveSubmission(kind, data) {
    const s = state.session;
    const entry = state.submissions[s.key] || { nama: s.name, kelas: s.kelas };
    entry.nama = s.name;
    entry.kelas = s.kelas;
    entry[kind] = Object.assign({}, data, { at: new Date().toISOString() });
    state.submissions[s.key] = entry;
    write(STORE.submissions, state.submissions);
  }

  /* ---------- Rekap guru ---------- */
  function buildRows() {
    const map = {};
    Object.keys(state.students).forEach(function (key) {
      const st = state.students[key];
      map[key] = { key: key, nama: st.nama, kelas: st.kelas, diskusi: null, kuis: null, project: null, evaluasi: null, updatedAt: {} };
    });
    Object.keys(state.scores).forEach(function (key) {
      const rec = state.scores[key];
      const row = map[key] || (map[key] = { key: key, nama: rec.nama, kelas: rec.kelas, diskusi: null, kuis: null, project: null, evaluasi: null, updatedAt: {} });
      row.nama = rec.nama || row.nama;
      row.kelas = rec.kelas || row.kelas;
      COMPONENTS.forEach(function (c) {
        if (rec[c] !== null && rec[c] !== undefined) {
          row[c] = rec[c];
          row.updatedAt[c] = Date.parse(rec.updatedAt && rec.updatedAt[c]) || 0;
        }
      });
    });
    if (state.csv && state.csv.length) {
      state.csv.forEach(function (r) {
        const comp = activityToComponent(r.aktivitas);
        if (!comp) return;
        const key = studentKey(r.nama, r.kelas);
        const row = map[key] || (map[key] = { key: key, nama: r.nama, kelas: r.kelas, diskusi: null, kuis: null, project: null, evaluasi: null, updatedAt: {} });
        const t = Date.parse(r.waktu) || 0;
        if (row[comp] === null || row[comp] === undefined || t >= (row.updatedAt[comp] || 0)) {
          row[comp] = clampScore(r.skor);
          row.updatedAt[comp] = t;
        }
      });
    }
    return Object.keys(map).map(function (key) {
      const row = map[key];
      row.grade = weightedGrade(row);
      row.filled = COMPONENTS.filter(function (c) { return row[c] !== null && row[c] !== undefined; }).length;
      row.lastAt = Math.max.apply(null, COMPONENTS.map(function (c) { return row.updatedAt[c] || 0; }).concat([0]));
      return row;
    }).sort(function (a, b) {
      return String(a.kelas || '').localeCompare(String(b.kelas || '')) || String(a.nama || '').localeCompare(String(b.nama || ''));
    });
  }

  function average(rows, key) {
    const vals = rows.map(function (r) { return r[key]; }).filter(function (v) { return v !== null && v !== undefined; });
    if (!vals.length) return null;
    return Math.round(vals.reduce(function (a, b) { return a + Number(b); }, 0) / vals.length);
  }

  function renderTeacherOverview(el) {
    const rows = buildRows();
    const withGrade = rows.filter(function (r) { return r.grade !== null; });
    const avg = function (key) { return average(withGrade, key); };
    const recent = rows.filter(function (r) { return r.lastAt; }).sort(function (a, b) { return b.lastAt - a.lastAt; }).slice(0, 5);

    el.innerHTML = `
      <section class="hero" style="grid-template-columns:1fr;">
        <div class="hero-copy">
          <span class="eyebrow">Ruang guru</span>
          <h2>Pantau pembelajaran <em>lapisan bumi</em> dalam satu tampilan.</h2>
          <p>Lihat siswa yang sudah mengerjakan, nilai yang masuk, dan tugas yang perlu diperiksa. Nilai dari perangkat siswa dapat digabungkan lewat CSV Spreadsheet.</p>
          <div class="hero-actions">
            <button class="btn btn-lg" type="button" data-teacher-go="scores">${icon('chart', 18)} Buka rekap nilai</button>
            <button class="btn btn-ghost btn-lg" type="button" data-teacher-action="load-csv">${icon('refresh', 18)} Muat dari Spreadsheet</button>
          </div>
        </div>
      </section>

      <div class="grid grid-4" style="margin-top:16px;">
        ${statCard('Siswa', rows.length, 'Terdaftar di kelas ini')}
        ${statCard('Rata-rata kuis', avg('kuis'), 'Dari siswa yang sudah mengerjakan')}
        ${statCard('Rata-rata evaluasi', avg('evaluasi'), 'Dari siswa yang sudah mengerjakan')}
        ${statCard('Rata-rata akhir', average(withGrade, 'grade'), 'Dari komponen yang terisi')}
      </div>

      <div class="grid grid-2" style="margin-top:16px;">
        <section class="card">
          <div class="spread">
            <div>
              <span class="eyebrow">Aktivitas terbaru</span>
              <h3 style="margin:7px 0 4px;">Nilai yang baru masuk</h3>
            </div>
            <button class="btn btn-quiet" type="button" data-teacher-go="scores">Semua ${icon('arrow', 16)}</button>
          </div>
          ${recent.length ? '<div class="stack" style="margin-top:14px;">' + recent.map(function (r) {
            const comp = COMPONENTS.filter(function (c) { return r.updatedAt[c]; }).sort(function (a, b) { return r.updatedAt[b] - r.updatedAt[a]; })[0];
            return '<div class="row" style="justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--line);">' +
              '<div class="row" style="gap:9px;"><span class="mini-avatar">' + esc(initials(r.nama)) + '</span><div><strong class="small">' + esc(r.nama) + '</strong><div class="small muted">Kelas ' + esc(r.kelas) + ' · ' + esc(CFG.components[comp].label) + '</div></div></div>' +
              '<div class="row">' + scorePill(r[comp]) + '<span class="small muted">' + formatDate(new Date(r.updatedAt[comp]).toISOString()) + '</span></div></div>';
          }).join('') + '</div>' : emptyState('chart', 'Belum ada nilai masuk', 'Minta siswa mengerjakan kuis atau muat CSV dari Spreadsheet.')}
        </section>
        <section class="card">
          <span class="eyebrow">Tautan cepat</span>
          <h3 style="margin:7px 0 12px;">Kelola kelas</h3>
          <div class="stack">
            <button class="btn btn-ghost" type="button" data-teacher-action="load-csv" style="justify-content:flex-start;">${icon('refresh', 17)} Muat nilai dari Spreadsheet</button>
            <button class="btn btn-ghost" type="button" data-teacher-action="open-sheet" style="justify-content:flex-start;">${icon('external', 17)} Buka Spreadsheet</button>
            <button class="btn btn-ghost" type="button" data-teacher-go="submissions" style="justify-content:flex-start;">${icon('file', 17)} Periksa tugas dan diskusi</button>
            <button class="btn btn-ghost" type="button" data-teacher-go="guide" style="justify-content:flex-start;">${icon('info', 17)} Baca panduan koneksi</button>
          </div>
          ${!CFG.scoreCsvUrl ? '<div class="notice warn" style="margin-top:14px;">' + icon('alert', 18) + '<div>Rekap dari perangkat siswa lain belum aktif. Atur <strong>scoreCsvUrl</strong> di <code>config.js</code> agar nilai bisa dimuat dari Spreadsheet.</div></div>' : ''}
        </section>
      </div>
    `;
    wireTeacherActions(el);
  }

  function statCard(label, value, note) {
    return '<div class="stat"><span class="stat-label">' + esc(label) + '</span><span class="stat-value">' + (value === null || value === undefined ? '--' : value) + '</span><span class="stat-note">' + esc(note) + '</span></div>';
  }

  function emptyState(ico, title, desc) {
    return '<div class="empty"><span class="tile violet">' + icon(ico, 24) + '</span><strong>' + esc(title) + '</strong><p>' + esc(desc) + '</p></div>';
  }

  function renderTeacherScores(el) {
    const rows = buildRows();
    el.innerHTML = `
      <div class="section-head">
        <div>
          <h2>Rekap Nilai</h2>
          <p>Diskusi, kuis, project, dan evaluasi dalam satu tabel.</p>
        </div>
        <div class="row">
          <button class="btn btn-ghost" type="button" data-teacher-action="export-scores">${icon('download', 17)} Ekspor CSV</button>
          <button class="btn btn-soft" type="button" data-teacher-action="load-csv">${icon('refresh', 17)} Muat dari Spreadsheet</button>
        </div>
      </div>
      ${!CFG.scoreCsvUrl ? '<div class="notice warn" style="margin-bottom:14px;">' + icon('alert', 18) + '<div>Tabel ini masih memakai data dari browser ini. Atur <strong>scoreCsvUrl</strong> di <code>config.js</code> untuk menggabungkan nilai dari perangkat siswa lain.</div></div>' : ''}
      ${rows.length ? `
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Siswa</th><th>Kelas</th><th class="num">Diskusi</th><th class="num">Kuis</th><th class="num">Project</th><th class="num">Evaluasi</th><th class="num">Nilai Akhir</th><th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map(function (r) {
                return '<tr>' +
                  '<td><div class="cell-name"><span class="mini-avatar">' + esc(initials(r.nama)) + '</span><div><strong>' + esc(r.nama) + '</strong><span>' + r.filled + '/4 komponen</span></div></div></td>' +
                  '<td>' + esc(r.kelas) + '</td>' +
                  '<td class="num">' + scorePill(r.diskusi) + '</td>' +
                  '<td class="num">' + scorePill(r.kuis) + '</td>' +
                  '<td class="num">' + scorePill(r.project) + '</td>' +
                  '<td class="num">' + scorePill(r.evaluasi) + '</td>' +
                  '<td class="num">' + (r.grade === null ? '<span class="score-pill empty">-</span>' : '<span class="badge gold">' + r.grade + '</span>') + '</td>' +
                  '<td><button class="btn btn-quiet small" type="button" data-edit-row="' + esc(r.key) + '">' + icon('edit', 15) + ' Edit</button></td>' +
                  '</tr>';
              }).join('')}
            </tbody>
          </table>
        </div>
        <div class="card card-quiet" style="margin-top:14px;">
          <p class="small muted">Nilai akhir dihitung dari komponen yang sudah terisi dengan bobot diskusi ${CFG.weights.diskusi}%, kuis ${CFG.weights.kuis}%, project ${CFG.weights.project}%, dan evaluasi ${CFG.weights.evaluasi}%. Klik Edit untuk mengisi nilai diskusi atau project.</p>
        </div>
      ` : emptyState('users', 'Belum ada siswa di rekap', 'Minta siswa masuk ke LMS, atau muat CSV Spreadsheet untuk mengambil data yang sudah ada.')}
    `;
    wireTeacherActions(el);
    el.querySelectorAll('[data-edit-row]').forEach(function (btn) {
      btn.onclick = function () {
        const row = rows.filter(function (r) { return r.key === btn.dataset.editRow; })[0];
        if (row) openEditScoreModal(row);
      };
    });
  }

  function openEditScoreModal(row) {
    const fields = COMPONENTS.map(function (c) {
      const value = row[c] !== null && row[c] !== undefined ? row[c] : '';
      return '<div class="field"><label for="edit-' + c + '">' + esc(CFG.components[c].full) + ' <span class="muted small">(bobot ' + CFG.weights[c] + '%)</span></label><input id="edit-' + c + '" type="number" min="0" max="100" step="1" value="' + esc(value) + '" placeholder="Belum dinilai"></div>';
    }).join('');
    openModal('Edit Nilai', esc(row.nama) + ' · Kelas ' + esc(row.kelas), '<div class="grid grid-2">' + fields + '</div><p class="small muted" style="margin-top:12px;">Kosongkan kolom yang belum dinilai. Setiap perubahan dikirim ke Spreadsheet.</p>', [
      { label: 'Batal', className: 'btn-ghost', onClick: closeModal },
      {
        label: 'Simpan perubahan', className: 'btn', onClick: function () {
          let count = 0;
          COMPONENTS.forEach(function (c) {
            const input = document.getElementById('edit-' + c);
            if (!input) return;
            const raw = input.value.trim();
            if (raw === '') return;
            const val = clampScore(raw);
            if (row[c] !== val) {
              saveComponentScore(row.nama, row.kelas, c, val, { source: 'guru' });
              count += 1;
            }
          });
          closeModal();
          renderView();
          toast(count ? count + ' nilai diperbarui dan dikirim ke Spreadsheet.' : 'Tidak ada perubahan nilai.', count ? 'ok' : 'fail');
        }
      }
    ]);
  }

  function renderTeacherSubmissions(el) {
    const entries = Object.keys(state.submissions).map(function (k) { return Object.assign({ key: k }, state.submissions[k]); }).filter(function (e) {
      return e.diskusi || e.project || e.connect || e.essays;
    });
    el.innerHTML = `
      <div class="section-head">
        <div>
          <h2>Tugas & Diskusi</h2>
          <p>Jawaban diskusi, tautan scrapbook, refleksi, dan uraian siswa.</p>
        </div>
        <button class="btn btn-ghost" type="button" data-teacher-action="export-submissions">${icon('download', 17)} Ekspor CSV</button>
      </div>
      <div class="notice" style="margin-bottom:14px;">
        ${icon('info', 18)}
        <div>Data di halaman ini tersimpan di browser yang sedang dipakai. Untuk menerima tugas dari perangkat siswa lain, gunakan Google Form atau hubungkan backend Apps Script.</div>
      </div>
      ${entries.length ? '<div class="stack">' + entries.map(function (e) {
        return '<section class="card">' +
          '<div class="spread" style="margin-bottom:12px;"><div class="row" style="gap:10px;"><span class="mini-avatar">' + esc(initials(e.nama)) + '</span><div><h3 style="font-size:1rem;">' + esc(e.nama) + '</h3><div class="small muted">Kelas ' + esc(e.kelas) + '</div></div></div></div>' +
          (e.diskusi ? '<div style="margin-bottom:12px;"><span class="badge">Diskusi</span><p style="margin-top:7px;">' + esc(e.diskusi.text) + '</p><div class="small muted">' + formatDateTime(e.diskusi.at) + '</div></div>' : '') +
          (e.project ? '<div style="margin-bottom:12px;"><span class="badge gold">Scrapbook</span><p style="margin-top:7px;"><a href="' + esc(e.project.link) + '" target="_blank" rel="noopener">' + esc(e.project.link) + '</a></p><p style="margin-top:5px;">' + esc(e.project.reflection) + '</p><div class="small muted">' + formatDateTime(e.project.at) + '</div></div>' : '') +
          (e.connect ? '<div style="margin-bottom:12px;"><span class="badge green">Connect</span><p style="margin-top:7px;">' + esc(e.connect.text) + '</p><div class="small muted">' + formatDateTime(e.connect.at) + '</div></div>' : '') +
          (e.essays ? '<div><span class="badge muted">Uraian evaluasi</span><div class="stack" style="margin-top:8px;">' + e.essays.answers.map(function (a, i) {
            return '<div><div class="small muted">' + esc(DATA.evaluation.essays[i] ? DATA.evaluation.essays[i].q : 'Soal ' + (i + 1)) + '</div><p>' + esc(a) + '</p></div>';
          }).join('') + '</div><div class="small muted" style="margin-top:6px;">' + formatDateTime(e.essays.at) + '</div></div>' : '') +
          '</section>';
      }).join('') + '</div>' : emptyState('file', 'Belum ada tugas terkumpul', 'Tugas akan muncul setelah siswa mengirim diskusi, scrapbook, refleksi, atau uraian evaluasi.')}
    `;
    wireTeacherActions(el);
  }

  function renderTeacherGuide(el) {
    el.innerHTML = `
      <div class="section-head">
        <div>
          <h2>Panduan Kelas Digital</h2>
          <p>Pengaturan akun, kode kelas, dan koneksi nilai ke Spreadsheet.</p>
        </div>
      </div>
      <div class="grid grid-2">
        <section class="card">
          <span class="eyebrow">Akun dan akses</span>
          <h3 style="margin:8px 0 12px;">Membagikan kelas</h3>
          <div class="stack">
            <div class="kv"><dt>Alamat LMS</dt><dd><code>${esc(location.origin + location.pathname.replace(/[^/]*$/, ''))}</code></dd></div>
            <div class="kv"><dt>Kode kelas siswa</dt><dd><code>${esc(CFG.studentCode)}</code></dd></div>
            <div class="kv"><dt>Nama pengguna guru</dt><dd><code>${esc(CFG.teacher.username)}</code></dd></div>
          </div>
          <p style="margin-top:12px;">Ubah kode kelas, akun guru, bobot nilai, dan tautan materi di berkas <code>lms/config.js</code>. Ganti kata sandi bawaan sebelum dipakai di kelas.</p>
        </section>
        <section class="card">
          <span class="eyebrow">Koneksi nilai</span>
          <h3 style="margin:8px 0 12px;">Cara memuat nilai dari Spreadsheet</h3>
          <ol class="steps">
            <li>Buka Google Spreadsheet tempat nilai game dan LMS masuk.</li>
            <li>Pilih <strong>File</strong>, lalu <strong>Share</strong>, lalu <strong>Publish to web</strong>.</li>
            <li>Pilih sheet nilai dan format <strong>Comma-separated values (CSV)</strong>.</li>
            <li>Salin tautan CSV, lalu tempel di <code>scoreCsvUrl</code> pada <code>lms/config.js</code>.</li>
            <li>Muat ulang halaman LMS, lalu tekan <strong>Muat dari Spreadsheet</strong>.</li>
          </ol>
        </section>
      </div>

      <div class="grid grid-2" style="margin-top:16px;">
        <section class="card">
          <span class="eyebrow">Kode aktivitas</span>
          <h3 style="margin:8px 0 12px;">Arti nilai di Spreadsheet</h3>
          <div class="table-wrap" style="box-shadow:none;">
            <table style="min-width:0;">
              <thead><tr><th>Kode</th><th>Komponen</th><th class="num">Bobot</th></tr></thead>
              <tbody>
                ${COMPONENTS.map(function (c) {
                  return '<tr><td><code>' + esc(ACTIVITY_MAP[c].code) + '</code></td><td>' + esc(CFG.components[c].full) + '</td><td class="num">' + CFG.weights[c] + '%</td></tr>';
                }).join('')}
              </tbody>
            </table>
          </div>
          <p style="margin-top:12px;">Nilai game memakai kode <code>drag</code>, <code>urut</code>, dan <code>kelompok</code>. Nilai LMS memakai awalan <code>lms-</code> agar mudah dibedakan.</p>
        </section>
        <section class="card card-alert">
          <span class="eyebrow">Catatan penting</span>
          <h3 style="margin:8px 0 12px;">Tentang login</h3>
          <p>Login siswa dan guru pada versi ini berjalan di sisi halaman, bukan akun server. Artinya, kode kelas hanya membatasi siapa yang boleh masuk, tetapi bukan sistem keamanan penuh.</p>
          <p style="margin-top:10px;">Untuk akun siswa yang lebih ketat, data siswa dapat dipindahkan ke backend Apps Script dengan autentikasi dan token sesi. Hubungi pengembang jika fasilitas itu dibutuhkan.</p>
          <div class="notice" style="margin-top:14px;">${icon('lock', 18)}<div>Jangan gunakan kata sandi yang sama dengan akun penting lain.</div></div>
        </section>
      </div>

      <section class="card" style="margin-top:16px;">
        <span class="eyebrow">Alur nilai</span>
        <h3 style="margin:8px 0 12px;">Dari siswa ke Spreadsheet</h3>
        <div class="grid grid-3">
          <div class="card card-quiet"><span class="tile violet">${icon('user', 20)}</span><h3 style="margin:9px 0 5px;font-size:.98rem;">1. Siswa mengerjakan</h3><p>Kuis dan evaluasi dinilai otomatis. Diskusi dan project dikirim sebagai tugas untuk dinilai guru.</p></div>
          <div class="card card-quiet"><span class="tile sky">${icon('cloud', 20)}</span><h3 style="margin:9px 0 5px;font-size:.98rem;">2. Nilai dikirim</h3><p>Setiap nilai dikirim ke Apps Script dengan kode aktivitas <code>lms-...</code>. Jika koneksi putus, nilai masuk antrean dan dikirim ulang.</p></div>
          <div class="card card-quiet"><span class="tile green">${icon('chart', 20)}</span><h3 style="margin:9px 0 5px;font-size:.98rem;">3. Guru memeriksa</h3><p>Guru membuka Spreadsheet atau memuat CSV di LMS untuk melihat dan melengkapi nilai diskusi serta project.</p></div>
        </div>
      </section>
    `;
    wireTeacherActions(el);
  }

  function wireTeacherActions(el) {
    el.querySelectorAll('[data-teacher-go]').forEach(function (btn) {
      btn.onclick = function () { navigate(btn.dataset.teacherGo); };
    });
    el.querySelectorAll('[data-teacher-action]').forEach(function (btn) {
      btn.onclick = function () {
        const action = btn.dataset.teacherAction;
        if (action === 'load-csv') loadCsv();
        else if (action === 'open-sheet') openSpreadsheet();
        else if (action === 'export-scores') exportScores();
        else if (action === 'export-submissions') exportSubmissions();
      };
    });
  }

  function openSpreadsheet() {
    if (!CFG.spreadsheetUrl) {
      toast('Tautan Spreadsheet belum diatur di config.js.', 'fail');
      return;
    }
    window.open(CFG.spreadsheetUrl, '_blank', 'noopener');
  }

  /* ---------- CSV ---------- */
  function parseCsv(text) {
    const rows = [];
    let row = [];
    let field = '';
    let inQuotes = false;
    const src = String(text || '').replace(/^\uFEFF/, '');
    for (let i = 0; i < src.length; i++) {
      const c = src[i];
      if (inQuotes) {
        if (c === '"') {
          if (src[i + 1] === '"') { field += '"'; i += 1; }
          else inQuotes = false;
        } else {
          field += c;
        }
      } else if (c === '"') {
        inQuotes = true;
      } else if (c === ',') {
        row.push(field); field = '';
      } else if (c === '\n') {
        row.push(field); rows.push(row); row = []; field = '';
      } else if (c !== '\r') {
        field += c;
      }
    }
    if (field.length || row.length) { row.push(field); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (v) { return String(v).trim() !== ''; }); });
  }

  function normalizeHeader(value) {
    return String(value || '').toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function findColumn(headers, names) {
    for (let i = 0; i < names.length; i++) {
      const idx = headers.indexOf(names[i]);
      if (idx >= 0) return idx;
    }
    return -1;
  }

  function rowsFromCsv(text) {
    const table = parseCsv(text);
    if (table.length < 2) return [];
    const headers = table[0].map(normalizeHeader);
    const idx = {
      nama: findColumn(headers, ['nama', 'nama siswa', 'name', 'student']),
      kelas: findColumn(headers, ['kelas', 'class', 'rombel']),
      aktivitas: findColumn(headers, ['aktivitas', 'activity', 'jenis aktivitas', 'jenis']),
      skor: findColumn(headers, ['skor', 'score', 'nilai']),
      waktu: findColumn(headers, ['waktu', 'time', 'timestamp', 'tanggal']),
      levelNama: findColumn(headers, ['nama level', 'levelnama', 'level'])
    };
    if (idx.nama < 0 || idx.aktivitas < 0 || idx.skor < 0) return [];
    return table.slice(1).map(function (r) {
      return {
        nama: String(r[idx.nama] || '').trim(),
        kelas: idx.kelas >= 0 ? String(r[idx.kelas] || '').trim() : '-',
        aktivitas: String(r[idx.aktivitas] || '').trim(),
        skor: Number(String(r[idx.skor] || '').replace(/[^0-9.,-]/g, '').replace(',', '.')) || 0,
        waktu: idx.waktu >= 0 ? String(r[idx.waktu] || '').trim() : '',
        levelNama: idx.levelNama >= 0 ? String(r[idx.levelNama] || '').trim() : ''
      };
    }).filter(function (r) { return r.nama; });
  }

  async function fetchCsvRows() {
    const res = await fetch(CFG.scoreCsvUrl, { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const text = await res.text();
    const rows = rowsFromCsv(text);
    if (!rows.length) throw new Error('CSV tidak memiliki kolom yang dikenali');
    return rows;
  }

  async function loadCsv() {
    if (!CFG.scoreCsvUrl) {
      toast('Tautan CSV belum diatur. Baca Panduan untuk cara mengaktifkannya.', 'fail');
      return;
    }
    toast('Memuat nilai dari Spreadsheet...', 'ok');
    try {
      state.csv = await fetchCsvRows();
      renderView();
      toast(state.csv.length + ' baris nilai dimuat dari Spreadsheet.', 'ok');
    } catch (e) {
      toast('Gagal memuat CSV. Periksa tautan dan izin publish.', 'fail');
    }
  }

  function activityToComponent(activity) {
    const v = String(activity || '').toLowerCase();
    if (v.indexOf('diskusi') >= 0) return 'diskusi';
    if (v.indexOf('kuis') >= 0) return 'kuis';
    if (v.indexOf('project') >= 0 || v.indexOf('proyek') >= 0 || v.indexOf('scrapbook') >= 0) return 'project';
    if (v.indexOf('evaluasi') >= 0) return 'evaluasi';
    return null;
  }

  function downloadCsv(filename, rows) {
    const csv = rows.map(function (row) {
      return row.map(function (cell) {
        const s = String(cell === null || cell === undefined ? '' : cell);
        return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      }).join(',');
    }).join('\r\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function exportScores() {
    const rows = buildRows();
    if (!rows.length) { toast('Belum ada nilai untuk diekspor.', 'fail'); return; }
    const out = [['Nama', 'Kelas', 'Diskusi', 'Kuis', 'Project', 'Evaluasi', 'Nilai Akhir']];
    rows.forEach(function (r) {
      out.push([r.nama, r.kelas, r.diskusi, r.kuis, r.project, r.evaluasi, r.grade === null ? '' : r.grade]);
    });
    downloadCsv('rekap-nilai-lms-' + new Date().toISOString().slice(0, 10) + '.csv', out);
    toast('Rekap nilai diekspor.', 'ok');
  }

  function exportSubmissions() {
    const entries = Object.keys(state.submissions).map(function (k) { return Object.assign({ key: k }, state.submissions[k]); });
    const out = [['Nama', 'Kelas', 'Jenis', 'Isi', 'Tanggal']];
    entries.forEach(function (e) {
      if (e.diskusi) out.push([e.nama, e.kelas, 'Diskusi', e.diskusi.text, e.diskusi.at]);
      if (e.project) out.push([e.nama, e.kelas, 'Scrapbook', e.project.link + ' | ' + e.project.reflection, e.project.at]);
      if (e.connect) out.push([e.nama, e.kelas, 'Connect', e.connect.text, e.connect.at]);
      if (e.essays) {
        const answers = e.essays.answers.map(function (a, i) {
          return (DATA.evaluation.essays[i] ? DATA.evaluation.essays[i].q : 'Soal ' + (i + 1)) + ': ' + a;
        }).join(' || ');
        out.push([e.nama, e.kelas, 'Uraian Evaluasi', answers, e.essays.at]);
      }
    });
    if (out.length < 2) { toast('Belum ada tugas untuk diekspor.', 'fail'); return; }
    downloadCsv('tugas-diskusi-lms-' + new Date().toISOString().slice(0, 10) + '.csv', out);
    toast('Tugas dan diskusi diekspor.', 'ok');
  }

  /* ---------- Modal dan toast ---------- */
  function openModal(title, subtitle, body, actions) {
    const root = document.getElementById('modalRoot');
    root.innerHTML = `
      <div class="modal-back" role="dialog" aria-modal="true" aria-label="${esc(title)}">
        <div class="modal-card">
          <div class="modal-head">
            <div><h3>${esc(title)}</h3>${subtitle ? '<p>' + subtitle + '</p>' : ''}</div>
            <button class="icon-btn" type="button" data-modal-close aria-label="Tutup">${icon('close', 18)}</button>
          </div>
          <div id="modalBody">${body}</div>
          <div class="modal-actions" id="modalActions"></div>
        </div>
      </div>
    `;
    const back = root.querySelector('.modal-back');
    back.addEventListener('click', function (e) { if (e.target === back) closeModal(); });
    root.querySelector('[data-modal-close]').onclick = closeModal;
    const actionRoot = document.getElementById('modalActions');
    (actions || []).forEach(function (a) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn ' + (a.className || 'btn-ghost');
      btn.textContent = a.label;
      btn.onclick = a.onClick;
      actionRoot.appendChild(btn);
    });
    if (!actions || !actions.length) actionRoot.style.display = 'none';
    return back;
  }

  function closeModal() {
    const root = document.getElementById('modalRoot');
    if (root) root.innerHTML = '';
  }

  function toast(message, type) {
    const root = document.getElementById('toastRoot');
    if (!root) return;
    const el = document.createElement('div');
    el.className = 'toast ' + (type === 'fail' ? 'fail' : 'ok');
    el.innerHTML = icon(type === 'fail' ? 'alert' : 'check', 17) + '<span>' + esc(message) + '</span>';
    root.appendChild(el);
    setTimeout(function () {
      el.classList.add('out');
      setTimeout(function () { el.remove(); }, 220);
    }, 3400);
  }

  /* ---------- Init ---------- */
  function init() {
    if (state.session && state.session.role && state.session.name) {
      const hash = String(location.hash || '').replace('#', '');
      const nav = state.session.role === 'guru' ? TEACHER_NAV : STUDENT_NAV;
      state.view = nav.some(function (n) { return n.id === hash; }) ? hash : (state.session.role === 'guru' ? 'overview' : 'home');
      renderShell();
    } else {
      state.session = null;
      renderLogin();
    }
    window.addEventListener('online', function () { flushPending(); });
    setTimeout(function () { flushPending(); }, 1200);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeModal();
        closeDrawer();
      }
    });
  }

  init();
})();
