/* Site i18n (English default, Indonesian toggle) + nav behavior. */
(function () {
  'use strict';

  var T = {
    en: {
      'page-title': 'VPN Connect — OpenVPN for macOS, Windows & Android',
      'page-description': 'VPN Connect carries one OpenVPN profile across macOS, Windows, and Android: reconnects that survive sleep and network hops, a live traffic graph, encrypted backups, in-app updates, and bilingual English/Indonesian UI.',
      'nav-platforms': 'Download',
      'nav-features': 'Features',
      'nav-changelog': 'Changelog',
      'nav-faq': 'FAQ',
      'nav-privacy': 'Privacy',
      'nav-terms': 'Terms',
      'hero-kicker': 'Free, open source, three platforms',
      'hero-title': 'One OpenVPN profile.<br><span class="grad">Every device you own.</span>',
      'hero-sub': 'VPN Connect carries your VPN setup across macOS, Windows, and Android, with reconnects that survive sleep and network hops, a live traffic graph, and encrypted backups that move with you.',
      'dl-mac': 'Mac', 'dl-win': 'Windows', 'dl-android': 'Android',
      'hero-note': 'Signed, hashed, and updated in-app. Your credentials never leave your device.',
      'wordband-hint': 'Run your cursor through the dots',
      'plat-kicker': 'Download',
      'plat-title': 'Pick your platform.',
      'plat-sub': 'Same profile format, same encrypted backups, same look. Install the app for your device and it walks you through the rest.',
      'ver-mac': 'v1.0.13 · menu bar app · Apple Silicon + Intel',
      'ver-win': 'v1.0.13 · Windows 8.1, 10, 11 · installer includes OpenVPN',
      'ver-android': 'v1.15 · Android 12+ · arm64 · sideload APK',
      'plat-mac': 'Lives in the menu bar with a connect switch and live graph. Updates itself in the background and restores the network if a drop ever leaves you offline.',
      'plat-win': 'A tray app for Windows 8.1 through 11. The installer bundles OpenVPN, so there is nothing else to set up. One UAC prompt per update.',
      'plat-android': 'Runs on the phone itself, with per-app exclusions that let chosen apps bypass the tunnel. Updates land as a popup in Settings.',
      'dl-dmg': 'Download .dmg', 'dl-exe': 'Download .exe', 'dl-apk': 'Download .apk',
      'feat-kicker': 'Features',
      'feat-title': 'Built to stay connected.',
      'feat-sub': 'The parts that make a VPN livable day to day, not just the tunnel itself.',
      'f1-t': 'Reconnects that survive real life',
      'f1-p': 'Network changes, laptop sleep, a dropped tunnel: the supervisor restarts OpenVPN with backoff and parks it politely while there is no network at all.',
      'f2-t': 'Live traffic graph',
      'f2-p': 'One bar per second, download above the line and upload below, on every platform. See the tunnel working at a glance.',
      'f3-t': 'Encrypted .vpnc backups',
      'f3-p': 'Export the whole setup locked with your own passphrase, and import it on a new Mac, PC, or phone. One format across all three apps.',
      'f4-t': 'App exclusions on Android',
      'f4-p': 'Split tunneling, the way WARP does it: check the apps that should bypass the VPN and they use the normal connection.',
      'f5-t': 'Verified in-app updates',
      'f5-p': 'Updates are checked against the release hash and, on macOS, the app signature. A popup shows what changed after each install.',
      'f6-t': 'English and Indonesian',
      'f6-p': 'Every string in the apps is bilingual, and so is this site. Pick your language in Settings or with the toggle above.',
      'cl-kicker': 'Changelog',
      'cl-title': 'What changed, per platform.',
      'cl-sub': 'The same history each app shows at the bottom of its Settings page.',
      'faq-kicker': 'FAQ',
      'faq-title': 'Questions, answered.',
      'faq-sub': 'The full list lives on the',
      'faq-link': 'FAQ page',
      'q-emulator': 'Does the VPN cover an Android emulator on my PC?',
      'a-emulator': 'It depends on the emulator\'s networking. Emulators that NAT through the host, like the Android Studio emulator, go through the tunnel. Emulators that run on a virtual switch, like Hyper-V based ones (MuMu, WSA, BlueStacks 5 Hyper-V), bypass the host routing table entirely, so no desktop VPN can cover them. For those, install the Android app inside the emulator instead.',
      'q-proto': 'UDP or TCP, which should I pick?',
      'a-proto': '<p>Match the protocol to your profile and server. If the remote line in your .ovpn says <code>proto udp</code>, pick UDP; if it says tcp, pick TCP. UDP is usually faster; TCP gets through stricter networks. When you import a profile, the app fills this in for you.</p>',
      'q-secrets': 'Where do my password and TOTP seed live?',
      'a-secrets': 'On your device only, in OS-protected storage (Keychain on macOS, DPAPI on Windows, private app storage on Android). They are sent to OpenVPN over its management socket, never written to a file, a log, or this website.',
      'foot-get': 'Get the app',
      'foot-mac': 'macOS (.dmg)', 'foot-win': 'Windows (.exe)', 'foot-android': 'Android (.apk)',
      'foot-site': 'Site', 'foot-src': 'Source',
      'foot-repo-mac': 'vpn-connect-mac', 'foot-repo-win': 'vpn-connect-win', 'foot-repo-android': 'vpn-connect-android',
      'foot-copy': 'Built by Fauzi Ferdiansyah. Free and open source. Your VPN credentials never leave your device.'
    },
    id: {
      'page-title': 'VPN Connect — OpenVPN untuk macOS, Windows & Android',
      'page-description': 'VPN Connect membawa satu profil OpenVPN ke macOS, Windows, dan Android: sambung ulang yang bertahan saat sleep dan pindah jaringan, grafik lalu lintas langsung, cadangan terenkripsi, pembaruan dari dalam app, dan UI dua bahasa.',
      'nav-platforms': 'Unduh',
      'nav-features': 'Fitur',
      'nav-changelog': 'Catatan perubahan',
      'nav-faq': 'FAQ',
      'nav-privacy': 'Privasi',
      'nav-terms': 'Ketentuan',
      'hero-kicker': 'Gratis, open source, tiga platform',
      'hero-title': 'Satu profil OpenVPN.<br><span class="grad">Semua perangkatmu.</span>',
      'hero-sub': 'VPN Connect membawa pengaturan VPN kamu ke macOS, Windows, dan Android, dengan sambung ulang yang bertahan saat sleep dan pindah jaringan, grafik lalu lintas langsung, dan cadangan terenkripsi yang ikut pindah.',
      'dl-mac': 'Mac', 'dl-win': 'Windows', 'dl-android': 'Android',
      'hero-note': 'Ditandatangani, di-hash, dan diperbarui dari dalam app. Kredensial kamu tidak pernah keluar dari perangkat.',
      'wordband-hint': 'Gerakkan kursor lewati titik-titiknya',
      'plat-kicker': 'Unduh',
      'plat-title': 'Pilih platform kamu.',
      'plat-sub': 'Format profil yang sama, cadangan terenkripsi yang sama, tampilan yang sama. Pasang app untuk perangkatmu dan sisanya dipandu.',
      'ver-mac': 'v1.0.13 · app menu bar · Apple Silicon + Intel',
      'ver-win': 'v1.0.13 · Windows 8.1, 10, 11 · installer sudah termasuk OpenVPN',
      'ver-android': 'v1.15 · Android 12+ · arm64 · APK sideload',
      'plat-mac': 'Hidup di menu bar dengan saklar koneksi dan grafik langsung. Memperbarui dirinya di latar belakang dan memulihkan jaringan kalau VPN terputus membuat internet mati.',
      'plat-win': 'App tray untuk Windows 8.1 sampai 11. Installer-nya sudah membawa OpenVPN, jadi tidak ada yang perlu disiapkan lagi. Satu prompt UAC per update.',
      'plat-android': 'Berjalan di HP langsung, dengan pengecualian per-aplikasi yang membiarkan app pilihan melewati tunnel. Update muncul sebagai popup di Pengaturan.',
      'dl-dmg': 'Unduh .dmg', 'dl-exe': 'Unduh .exe', 'dl-apk': 'Unduh .apk',
      'feat-kicker': 'Fitur',
      'feat-title': 'Dibuat untuk tetap tersambung.',
      'feat-sub': 'Bagian-bagian yang membuat VPN nyaman dipakai tiap hari, bukan cuma tunnel-nya.',
      'f1-t': 'Sambung ulang yang tahan kondisi nyata',
      'f1-p': 'Pindah jaringan, laptop sleep, tunnel terputus: supervisor menjalankan ulang OpenVPN dengan backoff dan memarkirnya dengan sopan saat tidak ada jaringan sama sekali.',
      'f2-t': 'Grafik lalu lintas langsung',
      'f2-p': 'Satu bar per detik, unduhan di atas garis dan unggahan di bawahnya, di semua platform. Lihat tunnel bekerja sekilas saja.',
      'f3-t': 'Cadangan .vpnc terenkripsi',
      'f3-p': 'Ekspor seluruh pengaturan terkunci kata sandi buatanmu, lalu impor di Mac, PC, atau HP baru. Satu format di ketiga app.',
      'f4-t': 'Pengecualian aplikasi di Android',
      'f4-p': 'Split tunneling seperti di WARP: centang aplikasi yang harus melewati VPN dan mereka memakai koneksi biasa.',
      'f5-t': 'Pembaruan dari dalam app yang terverifikasi',
      'f5-p': 'Update dicek terhadap hash rilis dan, di macOS, tanda tangan app. Popup menampilkan yang berubah setelah tiap pemasangan.',
      'f6-t': 'Inggris dan Indonesia',
      'f6-p': 'Semua teks di app dua bahasa, dan situs ini juga. Pilih bahasa di Pengaturan atau lewat tombol di atas.',
      'cl-kicker': 'Catatan perubahan',
      'cl-title': 'Yang berubah, per platform.',
      'cl-sub': 'Riwayat yang sama dengan yang ditampilkan tiap app di paling bawah halaman Pengaturan.',
      'faq-kicker': 'FAQ',
      'faq-title': 'Pertanyaan, terjawab.',
      'faq-sub': 'Daftar lengkapnya ada di',
      'faq-link': 'halaman FAQ',
      'q-emulator': 'Apakah VPN menjangkau emulator Android di PC saya?',
      'a-emulator': 'Tergantung jaringan emulatornya. Emulator yang NAT lewat host, seperti emulator Android Studio, ikut masuk tunnel. Emulator yang berjalan di virtual switch, seperti yang berbasis Hyper-V (MuMu, WSA, BlueStacks 5 Hyper-V), melewati tabel routing host sepenuhnya, jadi VPN desktop mana pun tidak bisa menjangkaunya. Untuk yang itu, pasang app Android di dalam emulatornya.',
      'q-proto': 'UDP atau TCP, mana yang harus dipilih?',
      'a-proto': '<p>Samakan protokol dengan profil dan server kamu. Kalau baris remote di .ovpn tertulis <code>proto udp</code>, pilih UDP; kalau tcp, pilih TCP. UDP biasanya lebih cepat; TCP lebih tembus di jaringan ketat. Saat profil diimpor, app mengisinya otomatis.</p>',
      'q-secrets': 'Di mana password dan seed TOTP saya disimpan?',
      'a-secrets': 'Hanya di perangkatmu, di penyimpanan yang dilindungi OS (Keychain di macOS, DPAPI di Windows, penyimpanan privat app di Android). Keduanya dikirim ke OpenVPN lewat socket manajemen, tidak pernah ditulis ke berkas, log, atau situs ini.',
      'foot-get': 'Unduh app',
      'foot-mac': 'macOS (.dmg)', 'foot-win': 'Windows (.exe)', 'foot-android': 'Android (.apk)',
      'foot-site': 'Situs', 'foot-src': 'Kode sumber',
      'foot-repo-mac': 'vpn-connect-mac', 'foot-repo-win': 'vpn-connect-win', 'foot-repo-android': 'vpn-connect-android',
      'foot-copy': 'Dibuat oleh Fauzi Ferdiansyah. Gratis dan open source. Kredensial VPN kamu tidak pernah keluar dari perangkat.'
    }
  };

  var lang = 'en';
  try { lang = localStorage.getItem('vc-lang') || 'en'; } catch (e) {}
  if (lang !== 'en' && lang !== 'id') lang = 'en';

  window.siteLang = function () { return lang; };

  function apply(l) {
    lang = l;
    try { localStorage.setItem('vc-lang', l); } catch (e) {}
    document.documentElement.lang = l === 'id' ? 'id' : 'en';
    var dict = T[l];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-html');
      if (dict[k]) el.innerHTML = dict[k];
    });
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === l ? 'true' : 'false');
    });
    if (dict['page-title']) document.title = dict['page-title'];
    var desc = document.querySelector('meta[name="description"]');
    if (desc && dict['page-description']) desc.setAttribute('content', dict['page-description']);
    if (typeof renderChangelog === 'function') {
      var pressed = document.querySelector('[data-cl][aria-pressed="true"]');
      if (pressed) renderChangelog(pressed.getAttribute('data-cl'));
    }
  }

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { apply(b.getAttribute('data-lang')); });
  });

  var burger = document.getElementById('burger'), links = document.getElementById('navlinks');
  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); });
    });
  }

  apply(lang);
})();
