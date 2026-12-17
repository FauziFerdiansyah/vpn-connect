/* Site i18n (English ALWAYS default on fresh visit, Indonesian toggle),
   Dark / Light theme switcher with instant sync to WebGL & halftone canvas,
   and mobile navigation. */
(function () {
  'use strict';

  var T = {
    en: {
      'page-title': 'VPN Connect — OpenVPN for macOS, Windows & Android',
      'page-description': 'VPN Connect carries one OpenVPN SCRV1 + TOTP profile across macOS, Windows, and Android: sleep-safe reconnects, live traffic graph, emulator relay, encrypted .vpnc backups, and verified in-app updates.',
      'nav-platforms': 'Download',
      'nav-features': 'Capabilities',
      'nav-changelog': 'Changelog',
      'nav-faq': 'FAQ',
      'nav-privacy': 'Privacy',
      'nav-terms': 'Terms',

      'hero-eyebrow': 'For macOS, Windows, and Android',
      'hero-title': 'One OpenVPN profile.<br><em>Every device</em> you work on.',
      'hero-sub': 'Native macOS, Windows, and Android clients built around the same profile, the same encrypted .vpnc backups, and a supervisor that reconnects cleanly after sleep, Wi-Fi switches, and dropped tunnels.',
      'cta-mac': 'Download for macOS',
      'cta-win': 'Download for Windows',
      'cta-android': 'Download for Android',
      'cta-all': 'All platforms',
      'alt-also': 'Also available for:',
      'spec-store-k': 'Credentials',
      'spec-store-v': 'OS-protected, local only',
      'spec-backup-k': 'Portable backup',
      'spec-backup-v': 'AES-256 encrypted .vpnc',
      'spec-tel-k': 'Telemetry',
      'spec-lock-k': 'Connect lock',
      'spec-lock-v': 'Touch ID · Hello · fingerprint',
      'spec-tel-v': 'Zero analytics or accounts',
      'stage-title': 'Connected · macOS',
      'stage-sub': 'SCRV1 + TOTP · 60s live graph',

      'plat-kicker': 'Download',
      'plat-title': 'Three native apps, one format.',
      'plat-sub': 'Pick your machine. No server subscriptions, no Electron wrappers, and your credentials never touch a third-party server.',
      'mac-desc': 'Menu bar app with live traffic graph, background updates, emulator HTTP relay, and one-click network recovery.',
      'mac-req': 'Apple Silicon + Intel · Self-signed DMG · needs OpenVPN 2.7+ (brew install openvpn)',
      'win-desc': 'System tray app for Windows 10 and 11. The installer bundles OpenVPN and runs through the interactive service.',
      'win-req': 'Windows 10 / 11 · OpenVPN included · Windows 8.1 stays on v1.0.x',
      'android-desc': 'On-device VpnService client with per-app split tunneling (exclusions), live graph, and in-app APK update popups.',
      'android-req': 'Android 12+ · arm64 · Sideload APK',
      'dl-dmg': 'Download .dmg',
      'dl-exe': 'Download .exe',
      'dl-apk': 'Download .apk',

      'feat-kicker': 'Capabilities',
      'feat-title': 'Engineered for the messy parts of daily VPN use.',
      'feat-sub': 'Most clients stop at launching OpenVPN. VPN Connect handles what breaks after hour three.',
      'cap-note-html': '<strong>Privacy architecture:</strong> passwords and TOTP seeds reach OpenVPN over a local management socket and are never written to auth files or logs. Optional on-device lock (Touch ID, Windows Hello, fingerprint) can require verification before connecting.',
      'f1-t': 'Reconnects that survive sleep and Wi-Fi hops',
      'f1-p': 'Network fingerprint monitoring detects interface or IP changes, waits politely while offline, and restarts OpenVPN with exponential backoff so sessions do not die silently.',
      'f2-t': 'Live traffic graph at 1 bar per second',
      'f2-p': 'Download above the baseline, upload below, using the exact same square-root scaling across macOS, Windows, and Android. Confirm traffic is flowing at a glance.',
      'atc-dl': 'Download',
      'atc-ul': 'Upload',
      'atc-60s': 'Last 60 seconds',
      'atc-peak-label': 'peak',
      'f3-t': 'Encrypted .vpnc backups across every OS',
      'f3-p': 'Moving to a new laptop or phone takes one file. Export your server, profile, account, TOTP seed, and preferences locked with your own passphrase and import it on any platform.',
      'f4-t': 'Emulator relay on desktop, app exclusions on Android',
      'f4-p': 'Bridged or Hyper-V emulators bypass host routing. Toggle "Share the VPN with emulators" on Mac or Windows to expose a local HTTP proxy on port 8866. On Android, exclude chosen apps from the tunnel like WARP.',
      'f5-t': 'Verified updates with explicit confirmation',
      'f5-p': 'Reads latest.json directly from GitHub releases, asks you to confirm before downloading, checks the SHA-256 hash (plus signature on macOS), and pops up what changed after install.',
      'f6-t': 'One-click "Restore internet" after a bad drop',
      'f6-p': 'If a dropped tunnel ever leaves stale routes or dead DNS behind, Settings > Network cleans leftover processes, removes VPN routes, renews DHCP adapters, and verifies connectivity.',
      'f7-t': 'Connects without typing an OTP, ever',
      'f7-p': 'The app computes the 6-digit TOTP itself from your stored seed and answers OpenVPN\'s challenge over the local management socket. One switch and you are in; no authenticator app, no clipboard, no code to mistype.',
      'f8-t': 'Several VPN accounts, one app, a color for each',
      'f8-p': 'Have more than one VPN? Add each as a profile with an optional name, then switch from the panel in one click; a connected session reconnects to the new profile by itself. Every profile picks its own theme color, and the whole app follows it instantly. With a single VPN nothing changes.',
      'q-profiles': 'Can I use more than one VPN account?',
      'a-profiles': 'Yes, from macOS 1.1.0, Windows 1.2.0, and Android 1.20. Open Settings > Profile and tap Add profile; each one keeps its own server, .ovpn file, username, password, TOTP seed, optional name, and theme color. Once you have two or more, a profile picker appears in the panel. One tunnel runs at a time, so switching while connected disconnects and reconnects to the chosen profile. Your existing setup becomes the first profile automatically.',

      'cl-kicker': 'Changelog',
      'cl-title': 'Every release, per platform.',
      'cl-sub': 'The exact history embedded offline at the bottom of each app\'s Settings screen.',

      'faq-kicker': 'FAQ',
      'faq-title': 'Straight answers.',
      'faq-sub': 'Emulator networking, UDP vs TCP, credentials, and recovery.',
      'faq-all': 'Read all FAQ entries',
      'q-emulator': 'Does the VPN cover an Android emulator on my PC or Mac?',
      'a-emulator': 'NAT emulators (Android Studio, LDPlayer NAT) already route through your host VPN. Bridged or Hyper-V emulators (MuMu, WSA, BlueStacks 5 Hyper-V) bypass host routing—for those, turn on Settings > Network > "Share the VPN with emulators" on Mac or Windows and point the emulator HTTP proxy to the shown address on port 8866. Turn it off again when finished.',
      'q-proto': 'UDP or TCP, which should I pick?',
      'a-proto': '<p>Match the protocol to your profile and server. If the remote line in your <code>.ovpn</code> says <code>proto udp</code>, pick UDP; if it says tcp, pick TCP. UDP is usually faster; TCP survives networks that block UDP. Importing a profile fills server, port, and protocol automatically.</p>',
      'q-secrets': 'Where do my password and TOTP seed live?',
      'a-secrets': 'Strictly on your device, in OS-protected storage (local encrypted store / Keychain on macOS, DPAPI on Windows, private app storage on Android). They are passed to OpenVPN over its local management socket and never written to a file, a log, or sent anywhere.',
      'q-restore': 'What if the internet stops working after disconnecting?',
      'a-restore': 'Open Settings > Network > Restore internet. On desktop it stops any leftover app-owned OpenVPN process, clears VPN routes, renews DHCP adapters, flushes DNS, and checks connectivity. On Android it re-validates the network.',

      'foot-cta-t': 'Ready to switch?',
      'foot-cta-p': 'Free, open source, bilingual English and Indonesian. Download the build for your device.',
      'foot-brand-p': 'OpenVPN SCRV1 + TOTP client for macOS, Windows, and Android. Zero telemetry, zero subscriptions.',
      'foot-status': 'macOS 1.1.0 · Windows 1.2.2 · Android 1.21',
      'foot-get': 'Download',
      'foot-mac': 'macOS (.dmg)',
      'foot-win': 'Windows (.exe)',
      'foot-android': 'Android (.apk)',
      'foot-site': 'Documentation',
      'foot-src': 'Source code',
      'foot-copy': 'Built by Fauzi Ferdiansyah. Free & open source.',
      'wordband-hint': 'Move cursor or click through the dots'
    },
    id: {
      'page-title': 'VPN Connect — OpenVPN untuk macOS, Windows & Android',
      'page-description': 'VPN Connect membawa satu profil OpenVPN SCRV1 + TOTP ke macOS, Windows, dan Android: sambung ulang tangguh, grafik trafik langsung, relay emulator, cadangan .vpnc terenkripsi, dan update dalam app.',
      'nav-platforms': 'Unduh',
      'nav-features': 'Kemampuan',
      'nav-changelog': 'Catatan perubahan',
      'nav-faq': 'FAQ',
      'nav-privacy': 'Privasi',
      'nav-terms': 'Ketentuan',

      'hero-eyebrow': 'Untuk macOS, Windows, dan Android',
      'hero-title': 'Satu profil OpenVPN.<br><em>Semua perangkat</em> kerjamu.',
      'hero-sub': 'Klien native untuk macOS, Windows, dan Android dengan format profil yang sama, cadangan .vpnc terenkripsi yang saling tukar, dan supervisor yang otomatis menyambung ulang setelah sleep atau pindah Wi-Fi.',
      'cta-mac': 'Unduh untuk macOS',
      'cta-win': 'Unduh untuk Windows',
      'cta-android': 'Unduh untuk Android',
      'cta-all': 'Semua platform',
      'alt-also': 'Tersedia juga untuk:',
      'spec-store-k': 'Kredensial',
      'spec-store-v': 'Dilindungi OS, lokal saja',
      'spec-backup-k': 'Cadangan portabel',
      'spec-backup-v': '.vpnc terenkripsi AES-256',
      'spec-tel-k': 'Telemetri',
      'spec-lock-k': 'Kunci sambungan',
      'spec-lock-v': 'Touch ID · Hello · sidik jari',
      'spec-tel-v': 'Tanpa analitik atau akun',
      'stage-title': 'Terhubung · macOS',
      'stage-sub': 'SCRV1 + TOTP · grafik 60 dtk',

      'plat-kicker': 'Unduh',
      'plat-title': 'Tiga app native, satu format.',
      'plat-sub': 'Pilih perangkatmu. Tanpa langganan server, tanpa wrapper berat, dan kredensialmu tidak pernah menyentuh server pihak ketiga.',
      'mac-desc': 'App menu bar dengan grafik lalu lintas langsung, update di latar belakang, relay HTTP emulator, dan pemulihan jaringan sekali klik.',
      'mac-req': 'Apple Silicon + Intel · DMG bertanda tangan sendiri · perlu OpenVPN 2.7+ (brew install openvpn)',
      'win-desc': 'App system tray untuk Windows 10 dan 11. Installer sudah menyertakan OpenVPN dan berjalan lewat interactive service.',
      'win-req': 'Windows 10 / 11 · OpenVPN sudah termasuk · Windows 8.1 tetap di v1.0.x',
      'android-desc': 'Klien VpnService langsung di HP dengan pengecualian per-aplikasi (split tunneling), grafik langsung, dan popup update APK.',
      'android-req': 'Android 12+ · arm64 · APK sideload',
      'dl-dmg': 'Unduh .dmg',
      'dl-exe': 'Unduh .exe',
      'dl-apk': 'Unduh .apk',

      'feat-kicker': 'Kemampuan',
      'feat-title': 'Dirancang untuk bagian rumit pemakaian VPN harian.',
      'feat-sub': 'Kebanyakan klien berhenti di sekadar menjalankan OpenVPN. VPN Connect menangani hal-hal yang sering putus di jam ketiga.',
      'cap-note-html': '<strong>Arsitektur privasi:</strong> password dan seed TOTP dikirim ke OpenVPN lewat socket manajemen lokal, tidak pernah ditulis ke file auth atau log. Kunci opsional di perangkat (Touch ID, Windows Hello, sidik jari) bisa meminta verifikasi sebelum menyambung.',
      'f1-t': 'Sambung ulang tahan sleep dan pindah Wi-Fi',
      'f1-p': 'Pemantau sidik jaringan mendeteksi perubahan adaptor atau IP, menunggu sopan saat offline, dan memulai ulang OpenVPN dengan backoff agar sesi tidak mati diam-diam.',
      'f2-t': 'Grafik lalu lintas langsung 1 bar per detik',
      'f2-p': 'Unduhan di atas garis tengah, unggahan di bawahnya, dengan skala akar kuadrat yang persis sama di macOS, Windows, dan Android. Pastikan trafik mengalir dalam sekilas.',
      'atc-dl': 'Unduh',
      'atc-ul': 'Unggah',
      'atc-60s': '60 detik terakhir',
      'atc-peak-label': 'puncak',
      'f3-t': 'Cadangan .vpnc terenkripsi lintas OS',
      'f3-p': 'Pindah laptop atau HP cukup satu berkas. Ekspor server, profil, akun, seed TOTP, dan preferensi terkunci kata sandi pilihanmu lalu impor di platform mana saja.',
      'f4-t': 'Relay emulator di desktop, pengecualian app di Android',
      'f4-p': 'Emulator mode bridged atau Hyper-V melewati routing host. Aktifkan "Bagikan VPN ke emulator" di Mac atau Windows untuk membuka proxy HTTP lokal di port 8866. Di Android, kecualikan aplikasi pilihan seperti di WARP.',
      'f5-t': 'Update terverifikasi dengan konfirmasi dulu',
      'f5-p': 'Membaca latest.json langsung dari rilis GitHub, meminta konfirmasi sebelum mengunduh, mengecek hash SHA-256 (plus tanda tangan di macOS), lalu menampilkan popup catatan perubahan.',
      'f6-t': 'Tombol "Pulihkan koneksi" sekali klik',
      'f6-p': 'Jika putusnya tunnel meninggalkan rute nyangkut atau DNS macet, Pengaturan > Jaringan menghentikan proses tertinggal, menghapus rute VPN, memperbarui DHCP, dan mengecek internet.',
      'f7-t': 'Konek tanpa pernah ketik kode OTP',
      'f7-p': 'App menghitung sendiri TOTP 6 digit dari seed yang tersimpan, lalu menjawab tantangan OpenVPN lewat management socket lokal. Geser satu switch langsung masuk; tanpa aplikasi authenticator, tanpa clipboard, tanpa salah ketik kode.',
      'f8-t': 'Banyak akun VPN, satu app, warna untuk masing-masing',
      'f8-p': 'Punya lebih dari satu VPN? Tambahkan masing-masing sebagai profil dengan nama opsional, lalu pindah dari panel dengan satu klik; sesi yang sedang tersambung otomatis menyambung ulang ke profil baru. Setiap profil memilih warna temanya sendiri dan seluruh app langsung mengikutinya. Kalau VPN-mu cuma satu, tidak ada yang berubah.',
      'q-profiles': 'Bisakah memakai lebih dari satu akun VPN?',
      'a-profiles': 'Bisa, mulai macOS 1.1.0, Windows 1.2.0, dan Android 1.20. Buka Pengaturan > Profil lalu ketuk Tambah profil; tiap profil menyimpan server, berkas .ovpn, nama pengguna, kata sandi, seed TOTP, nama opsional, dan warna temanya sendiri. Begitu ada dua profil atau lebih, pemilih profil muncul di panel. Hanya satu tunnel yang berjalan dalam satu waktu, jadi pindah profil saat tersambung akan memutus lalu menyambung ke profil yang dipilih. Pengaturan lama otomatis menjadi profil pertama.',

      'cl-kicker': 'Catatan perubahan',
      'cl-title': 'Setiap rilis, per platform.',
      'cl-sub': 'Riwayat yang persis sama dengan yang tertanam offline di paling bawah halaman Pengaturan tiap app.',

      'faq-kicker': 'FAQ',
      'faq-title': 'Jawaban lugas.',
      'faq-sub': 'Jaringan emulator, UDP vs TCP, kredensial, dan pemulihan.',
      'faq-all': 'Baca semua pertanyaan FAQ',
      'q-emulator': 'Apakah VPN menjangkau emulator Android di PC atau Mac saya?',
      'a-emulator': 'Emulator NAT (Android Studio, LDPlayer NAT) sudah otomatis lewat VPN host. Emulator bridged atau Hyper-V (MuMu, WSA, BlueStacks 5 Hyper-V) melewati routing host—untuk itu, nyalakan Pengaturan > Jaringan > "Bagikan VPN ke emulator" di Mac atau Windows lalu arahkan proxy HTTP emulator ke alamat yang tampil di port 8866. Matikan lagi setelah selesai.',
      'q-proto': 'UDP atau TCP, mana yang harus dipilih?',
      'a-proto': '<p>Samakan protokol dengan profil dan server kamu. Kalau baris remote di <code>.ovpn</code> tertulis <code>proto udp</code>, pilih UDP; kalau tcp, pilih TCP. UDP biasanya lebih cepat; TCP lebih tembus di jaringan ketat. Mengimpor profil otomatis mengisi server, port, dan protokol.</p>',
      'q-secrets': 'Di mana password dan seed TOTP saya disimpan?',
      'a-secrets': 'Hanya di perangkatmu, di penyimpanan terlindungi OS (penyimpanan terenkripsi lokal / Keychain di macOS, DPAPI di Windows, penyimpanan privat app di Android). Keduanya dikirim ke OpenVPN lewat socket manajemen lokal, tidak pernah ditulis ke file, log, atau dikirim ke mana pun.',
      'q-restore': 'Bagaimana kalau internet mati setelah VPN diputus?',
      'a-restore': 'Buka Pengaturan > Jaringan > Pulihkan koneksi. Di desktop tombol ini menghentikan proses OpenVPN milik app yang tertinggal, menghapus rute VPN, memperbarui adaptor DHCP, membersihkan DNS, dan mengecek internet. Di Android menilai ulang jaringan.',

      'foot-cta-t': 'Siap pindah?',
      'foot-cta-p': 'Gratis, open source, dua bahasa Inggris dan Indonesia. Unduh versi untuk perangkatmu.',
      'foot-brand-p': 'Klien OpenVPN SCRV1 + TOTP untuk macOS, Windows, dan Android. Tanpa telemetri, tanpa langganan.',
      'foot-status': 'macOS 1.1.0 · Windows 1.2.2 · Android 1.21',
      'foot-get': 'Unduh',
      'foot-mac': 'macOS (.dmg)',
      'foot-win': 'Windows (.exe)',
      'foot-android': 'Android (.apk)',
      'foot-site': 'Dokumentasi',
      'foot-src': 'Kode sumber',
      'foot-copy': 'Dibuat oleh Fauzi Ferdiansyah. Gratis & open source.',
      'wordband-hint': 'Gerakkan kursor atau klik titik-titiknya'
    }
  };

  /* ---------- Language: always start clean in English unless user explicitly picked ID ---------- */
  var lang = 'en';
  try {
    var savedLang = localStorage.getItem('vc-lang-v2');
    if (savedLang === 'id' || savedLang === 'en') lang = savedLang;
  } catch (e) {}

  window.siteLang = function () { return lang; };

  function applyLang(l, persist) {
    lang = l === 'id' ? 'id' : 'en';
    if (persist) {
      try { localStorage.setItem('vc-lang-v2', lang); } catch (e) {}
    }
    document.documentElement.lang = lang;
    var dict = T[lang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-html');
      if (dict[k]) el.innerHTML = dict[k];
    });
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    if (document.body.getAttribute('data-page') === 'home') {
      if (dict['page-title']) document.title = dict['page-title'];
      var desc = document.querySelector('meta[name="description"]');
      if (desc && dict['page-description']) desc.setAttribute('content', dict['page-description']);
    }
    if (typeof renderChangelog === 'function') {
      var pressed = document.querySelector('[data-cl][aria-pressed="true"]');
      if (pressed) renderChangelog(pressed.getAttribute('data-cl'));
    }
  }

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang'), true); });
  });

  /* ---------- Theme: Dark / Light toggle synced across CSS, WebGL & halftone canvas ---------- */
  var theme = document.documentElement.getAttribute('data-theme') || 'dark';
  function applyTheme(t, persist) {
    theme = t === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    if (persist) {
      try { localStorage.setItem('vc-theme', theme); } catch (e) {}
    }
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'light' ? '#fdfaf5' : '#09090b');
    var btn = document.getElementById('theme-toggle');
    if (btn) btn.setAttribute('aria-label', theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
    window.dispatchEvent(new CustomEvent('vc-theme', { detail: { theme: theme } }));
  }

  var themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      applyTheme(theme === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* ---------- Mobile drawer ---------- */
  var burger = document.getElementById('burger');
  var links = document.getElementById('navlinks');
  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  applyTheme(theme, false);
  // Only rewrite DOM if user explicitly chose Indonesian; English HTML is already native
  if (lang === 'id') {
    applyLang('id', false);
  } else {
    // Still sync dynamic primary CTA label for detected OS
    var prim = document.querySelector('[data-primary-label]');
    if (prim && T.en[prim.getAttribute('data-i18n')]) prim.textContent = T.en[prim.getAttribute('data-i18n')];
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === 'en' ? 'true' : 'false');
    });
  }
})();
