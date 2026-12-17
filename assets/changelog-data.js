/* Changelog data for the site, mirroring what each app embeds in its Settings page. */
var CHANGELOG = {
  mac: {
    repo: 'https://github.com/FauziFerdiansyah/vpn-connect-mac/releases',
    entries: [
      { v: '1.1.0', en: ['Multiple VPN profiles: add servers in Settings > Profile, give each an optional name, and switch from the menu bar panel or Settings', 'Each profile can pick its own color theme (orange, blue, purple, red, yellow, green, gray) that the whole app follows, applied instantly whether connected or not', 'Switching profiles while connected disconnects and reconnects to the chosen profile'], id: ['Multi profil VPN: tambah server di Pengaturan > Profil, beri nama opsional, dan pindah dari panel menu bar atau Pengaturan', 'Setiap profil bisa memilih warna tema sendiri (oren, biru, ungu, merah, kuning, hijau, abu) yang diikuti seluruh aplikasi, langsung diterapkan baik saat tersambung maupun terputus', 'Pindah profil saat tersambung akan memutus lalu menyambung ke profil yang dipilih'] },
      { v: '1.0.19', en: ['Settings and the log warn when the installed OpenVPN is older than 2.7, which cannot apply the VPN DNS, and show the command to update it'], id: ['Pengaturan dan log memberi peringatan bila OpenVPN yang terpasang di bawah 2.7, yang belum bisa memasang DNS VPN, lengkap dengan perintah untuk memperbaruinya'] },
      { v: '1.0.18', en: ['Fixed VPN-only sites not opening while connected after switching between Wi-Fi and Ethernet: the VPN DNS now follows the network macOS is using', 'Disconnecting puts back the original DNS on the exact network it was taken from, so Wi-Fi no longer keeps the VPN DNS afterwards'], id: ['Situs khusus VPN kini tetap terbuka setelah pindah antara Wi-Fi dan Ethernet: DNS VPN ikut jaringan yang sedang dipakai macOS', 'Saat VPN diputus, DNS asli dikembalikan tepat ke jaringan asalnya, jadi Wi-Fi tidak lagi tertinggal memakai DNS VPN'] },
      { v: '1.0.17', en: ['Optional Touch ID or password check before the VPN connects, from Settings > Behavior'], id: ['Opsi verifikasi Touch ID atau password sebelum VPN tersambung, di Pengaturan > Perilaku'] },
      { v: '1.0.16', en: ['Settings scrolls smoothly again while the VPN is connected; the ambient drift runs at a lighter frame rate', 'The check button now only shows when it can actually run'], id: ['Pengaturan kembali gulir halus saat VPN tersambung; animasi latar berjalan lebih ringan', 'Tombol cek update kini hanya tampil saat bisa dipakai'] },
      { v: '1.0.15', en: ['Language and Protocol pickers in Settings now keep readable text on the light theme', 'The Settings backdrop animates like the main panel while the VPN is connected', 'When an update is available, only "Update now" is shown; "Check for updates" comes back after it is installed or a newer release appears'], id: ['Pilih Bahasa dan Protokol di Pengaturan kini selalu terbaca di tema terang', 'Latar Pengaturan ikut bergerak seperti panel utama saat VPN tersambung', 'Saat ada versi baru hanya "Perbarui sekarang" yang tampil; "Cek update" kembali setelah terpasang atau ada rilis lebih baru'] },
      { v: '1.0.14', en: ['Switching themes in Settings now applies smoothly right away without needing to leave the window', 'Settings section cards are now clearly visible glass panels with larger titles and icons'], id: ['Ganti tema di Pengaturan kini langsung berubah mulus tanpa perlu pindah jendela dulu', 'Kartu setiap bagian Pengaturan kini terlihat jelas sebagai panel kaca dengan judul dan ikon lebih besar'] },
      { v: '1.0.13', en: ['Settings > Network > "Share the VPN with emulators" runs a local HTTP proxy so an emulator\'s traffic can ride the tunnel', 'Downloading an update now asks for confirmation first', 'Settings > Help opens the FAQ, privacy policy, and terms in your browser'], id: ['Pengaturan > Jaringan > "Bagikan VPN ke emulator" menjalankan proxy HTTP lokal agar trafik emulator ikut tunnel', 'Mengunduh pembaruan kini meminta konfirmasi dulu', 'Pengaturan > Bantuan membuka FAQ, kebijakan privasi, dan ketentuan di browser'] },
      { v: '1.0.12', en: ['A Changelog section at the bottom of Settings opens this history as a popup'], id: ['Bagian Catatan perubahan di paling bawah Pengaturan membuka riwayat ini sebagai popup'] },
      { v: '1.0.11', en: ['Backup, update, and post-update popups share one card style', 'Settings > Network > "Restore internet" cleans up the connection after a VPN drop', 'Every Settings section now follows the language change right away', 'The main README is now in English'], id: ['Popup cadangan, pembaruan, dan selesai diperbarui memakai satu gaya kartu', 'Pengaturan > Jaringan > "Pulihkan koneksi" membersihkan koneksi setelah VPN terputus', 'Semua bagian Pengaturan kini langsung mengikuti pergantian bahasa', 'README utama sekarang bahasa Inggris'] },
      { v: '1.0.10', en: ['Choosing an .ovpn profile fills the server, port, and protocol automatically', 'OpenVPN now starts from the profile folder, so profiles that reference files next to them work', 'The app no longer asks for the Keychain password when it opens'], id: ['Memilih profil .ovpn mengisi server, port, dan protokol otomatis', 'OpenVPN kini dijalankan dari folder profil, jadi profil yang merujuk berkas di sebelahnya ikut terbaca', 'App tidak lagi meminta password Keychain saat dibuka'] },
      { v: '1.0.9', en: ['Section titles and buttons have icons; no more text symbols or trailing dots', 'The update check now reads latest.json from the release, so it no longer hits GitHub\'s rate limit', 'Backup popup matches the update popup and animates while working'], id: ['Judul bagian dan tombol punya ikon; tidak ada lagi simbol teks atau titik-titik', 'Pengecekan update kini membaca latest.json dari rilis, jadi tidak kena batas GitHub', 'Popup cadangan menyamai popup update dan beranimasi saat bekerja'] },
      { v: '1.0.7', en: ['The "Update complete" popup now appears in the middle of the screen after an update, even when the panel is closed', 'Log search: matching lines are counted; the Copy button copies only the results', 'Backup passphrase is a single field with a show button'], id: ['Popup "Berhasil diperbarui" kini muncul di tengah layar setelah update, meski panel tertutup', 'Cari di log: baris yang cocok dihitung; tombol Salin hanya menyalin hasilnya', 'Kata sandi cadangan satu kolom dengan tombol tampilkan'] },
      { v: '1.0.6', en: ['Encrypted .vpnc backups: export the whole setup to move Macs, and import it on Windows too', 'Password and TOTP seed moved out of the Keychain, so the app no longer asks for the login password'], id: ['Cadangan terenkripsi .vpnc: ekspor seluruh pengaturan untuk pindah Mac, dan impor juga di Windows', 'Password dan seed TOTP pindah dari Keychain, jadi app tidak lagi meminta password login'] },
      { v: '1.0.5', en: ['Releases are now signed with the "VPN Connect Release" certificate, with no email address in it'], id: ['Rilis kini ditandatangani sertifikat "VPN Connect Release", tanpa alamat email di dalamnya'] },
      { v: '1.0.4', en: ['After an update the app shows what changed, in the app\'s language'], id: ['Setelah update app menampilkan yang berubah, dalam bahasa aplikasi'] },
      { v: '1.0.3', en: ['In-app updates: check, download, verify, and install without leaving the app; the VPN reconnects afterwards', 'Update progress bar with percentage, verification, and install states', 'Settings scrolls smoothly at high refresh rates'], id: ['Pembaruan dari dalam app: cek, unduh, periksa, dan pasang tanpa keluar app; VPN tersambung lagi setelahnya', 'Bar progres update dengan persentase, pemeriksaan, dan status pemasangan', 'Pengaturan menggulir mulus di layar refresh tinggi'] }
    ]
  },
  win: {
    repo: 'https://github.com/FauziFerdiansyah/vpn-connect-win/releases',
    entries: [
      { v: '1.2.2', en: ['The Update, Export, Import, and close buttons in popups respond to clicks again (before, a click did nothing)'], id: ['Tombol Perbarui, Ekspor, Impor, dan tutup di popup kembali bisa diklik (sebelumnya klik tidak ada aksi apa pun)'] },
      { v: '1.2.1', en: ['Exporting and importing a .vpnc backup no longer freezes the app', 'Fixed settings looking empty every time the app reopened (after End Task, Quit, or a restart): saved settings are now read at startup, and saving is crash-safe'], id: ['Ekspor dan impor cadangan .vpnc tidak lagi membuat aplikasi tersendat', 'Memperbaiki pengaturan yang tampak kosong setiap kali app dibuka ulang (setelah End Task, Tutup app, atau restart): pengaturan tersimpan kini dibaca saat app dibuka, dan penyimpanannya aman dari penutupan paksa'] },
      { v: '1.2.0', en: ['Multiple VPN profiles: add servers in Settings > Profile, give each an optional name, and switch from the tray panel or Settings', 'Each profile can pick its own color theme (orange, blue, purple, red, yellow, green, gray) that the whole app follows, applied instantly whether connected or not', 'Switching profiles while connected disconnects and reconnects to the chosen profile'], id: ['Multi profil VPN: tambah server di Pengaturan > Profil, beri nama opsional, dan pindah dari panel tray atau Pengaturan', 'Setiap profil bisa memilih warna tema sendiri (oren, biru, ungu, merah, kuning, hijau, abu) yang diikuti seluruh aplikasi, langsung diterapkan baik saat tersambung maupun terputus', 'Pindah profil saat tersambung akan memutus lalu menyambung ke profil yang dipilih'] },
      { v: '1.1.0', en: ['Optional Windows Hello lock: connecting can ask for your face, fingerprint, or Windows PIN first', 'The app now runs on modern .NET 8, so Windows 10 or newer is required'], id: ['Kunci Windows Hello opsional: menyambung bisa meminta wajah, sidik jari, atau PIN Windows dulu', 'App kini berjalan di .NET 8 modern, jadi butuh Windows 10 atau lebih baru'] },
      { v: '1.0.16', en: ['Settings scrolls smoothly again while the VPN is connected; the ambient drift repaints at a lighter rate', 'The check button now only shows when it can actually run'], id: ['Pengaturan kembali gulir halus saat VPN tersambung; animasi latar digambar ulang lebih ringan', 'Tombol cek update kini hanya tampil saat bisa dipakai'] },
      { v: '1.0.15', en: ['The Settings backdrop animates like the tray panel while the VPN is connected', 'When an update is available, only "Update now" is shown; "Check for updates" comes back after it is installed or a newer release appears'], id: ['Latar Pengaturan ikut bergerak seperti panel tray saat VPN tersambung', 'Saat ada versi baru hanya "Perbarui sekarang" yang tampil; "Cek update" kembali setelah terpasang atau ada rilis lebih baru'] },
      { v: '1.0.14', en: ['Switching themes now refreshes the backdrop right away with a smooth transition', 'Settings section cards are more clearly visible with larger titles and icons'], id: ['Ganti tema kini langsung memperbarui latar dengan transisi mulus', 'Kartu bagian Pengaturan kini terlihat lebih jelas dengan judul dan ikon lebih besar'] },
      { v: '1.0.13', en: ['Settings > Network > "Share the VPN with emulators" runs a local HTTP proxy so an emulator\'s traffic can ride the tunnel', 'Downloading an update now asks for confirmation first', 'Settings > Help opens the FAQ, privacy policy, and terms in your browser'], id: ['Pengaturan > Jaringan > "Bagikan VPN ke emulator" menjalankan proxy HTTP lokal agar trafik emulator ikut tunnel', 'Mengunduh pembaruan kini meminta konfirmasi dulu', 'Pengaturan > Bantuan membuka FAQ, kebijakan privasi, dan ketentuan di browser'] },
      { v: '1.0.12', en: ['A Changelog section at the bottom of Settings opens this history as a popup'], id: ['Bagian Catatan perubahan di paling bawah Pengaturan membuka riwayat ini sebagai popup'] },
      { v: '1.0.11', en: ['Backup, update, and post-update popups share one card style', 'Settings > Network > "Restore internet" cleans up the connection after a VPN drop', 'The main README is now in English'], id: ['Popup cadangan, pembaruan, dan selesai diperbarui memakai satu gaya kartu', 'Pengaturan > Jaringan > "Pulihkan koneksi" membersihkan koneksi setelah VPN terputus', 'README utama sekarang bahasa Inggris'] },
      { v: '1.0.10', en: ['Choosing an .ovpn profile fills the server, port, and protocol automatically', 'Fixed the app getting stuck in "Preparing" or "Disconnecting" on some PCs'], id: ['Memilih profil .ovpn mengisi server, port, dan protokol otomatis', 'Memperbaiki app yang tertahan di "Menyiapkan" atau "Memutuskan" di sebagian PC'] },
      { v: '1.0.9', en: ['Section titles and buttons have icons; no more text symbols or trailing dots', 'The update check now reads latest.json from the release, so it no longer hits GitHub\'s rate limit', 'Backup popup matches the update popup and animates while working'], id: ['Judul bagian dan tombol punya ikon; tidak ada lagi simbol teks atau titik-titik', 'Pengecekan update kini membaca latest.json dari rilis, jadi tidak kena batas GitHub', 'Popup cadangan menyamai popup update dan beranimasi saat bekerja'] },
      { v: '1.0.7', en: ['The "Update complete" popup appears in the middle of the screen after an update', 'Log search: matching lines are counted; the Copy button copies only the results', 'Backup passphrase is a single field with a show button'], id: ['Popup "Berhasil diperbarui" muncul di tengah layar setelah update', 'Cari di log: baris yang cocok dihitung; tombol Salin hanya menyalin hasilnya', 'Kata sandi cadangan satu kolom dengan tombol tampilkan'] },
      { v: '1.0.6', en: ['Encrypted .vpnc backups: export the whole setup to move PCs, and import it on Mac too'], id: ['Cadangan terenkripsi .vpnc: ekspor seluruh pengaturan untuk pindah PC, dan impor juga di Mac'] },
      { v: '1.0.4', en: ['After an update the app shows what changed, in the app\'s language'], id: ['Setelah update app menampilkan yang berubah, dalam bahasa aplikasi'] },
      { v: '1.0.3', en: ['In-app updates: check, download, verify, and install without leaving the app', 'Update progress bar with percentage, verification, and install states'], id: ['Pembaruan dari dalam app: cek, unduh, periksa, dan pasang tanpa keluar app', 'Bar progres update dengan persentase, pemeriksaan, dan status pemasangan'] }
    ]
  },
  android: {
    repo: 'https://github.com/FauziFerdiansyah/vpn-connect-android/releases',
    entries: [
      { v: '1.21', en: ['Profiles survive a force stop: they are written safely and restored from the previous copy if a write was cut off'], id: ['Profil tetap aman saat aplikasi dihentikan paksa: disimpan dengan aman dan dipulihkan dari salinan sebelumnya bila penyimpanan terpotong'] },
      { v: '1.20', en: ['Multiple VPN profiles: add servers in Settings > Profile, give each an optional name, and switch from the main panel or Settings', 'Each profile can pick its own color theme (orange, blue, purple, red, yellow, green, gray) that the whole app follows, applied instantly whether connected or not', 'Switching profiles while connected disconnects and reconnects to the chosen profile'], id: ['Multi profil VPN: tambah server di Pengaturan > Profil, beri nama opsional, dan pindah dari panel utama atau Pengaturan', 'Setiap profil bisa memilih warna tema sendiri (oren, biru, ungu, merah, kuning, hijau, abu) yang diikuti seluruh aplikasi, langsung diterapkan baik saat tersambung maupun terputus', 'Pindah profil saat tersambung akan memutus lalu menyambung ke profil yang dipilih'] },
      { v: '1.19', en: ['Optional fingerprint or PIN check before the VPN connects'], id: ['Opsi verifikasi sidik jari atau PIN sebelum VPN tersambung'] },
      { v: '1.18', en: ['Settings scrolling is smoother while the VPN is connected'], id: ['Gulir Pengaturan lebih halus saat VPN tersambung'] },
      { v: '1.17', en: ['The Settings backdrop animates like the main screen while the VPN is connected'], id: ['Latar Pengaturan ikut bergerak seperti layar utama saat VPN tersambung'] },
      { v: '1.16', en: ['Smooth animated color transitions when switching between Light, Dark, and Auto themes', 'Settings section cards are more clearly visible with larger titles and accent icons'], id: ['Transisi warna mulus saat mengganti tema Terang, Gelap, dan Auto', 'Kartu bagian Pengaturan lebih jelas terlihat dengan judul lebih besar dan ikon aksen'] },
      { v: '1.15', en: ['Settings > Help opens the FAQ, privacy policy, and terms in your browser'], id: ['Pengaturan > Bantuan membuka FAQ, kebijakan privasi, dan ketentuan di browser'] },
      { v: '1.14', en: ['App exclusions: checked apps bypass the VPN and use the normal connection, like split tunneling', 'A Changelog section at the bottom of Settings opens this history as a popup'], id: ['Pengecualian aplikasi: aplikasi yang dicentang melewati VPN dan memakai koneksi biasa, seperti split tunneling', 'Bagian Catatan perubahan di paling bawah Pengaturan membuka riwayat ini sebagai popup'] },
      { v: '1.13', en: ['The update, "Updated", and backup popups share one card style with the Mac and Windows apps', 'Settings > Network > "Restore internet" re-validates the network and confirms the internet answers', 'The main README is now in English'], id: ['Popup pembaruan, "Berhasil diperbarui", dan cadangan memakai satu gaya seperti app Mac dan Windows', 'Pengaturan > Jaringan > "Pulihkan koneksi" menilai ulang jaringan dan memastikan internet menjawab', 'README utama sekarang bahasa Inggris'] },
      { v: '1.12', en: ['The "Update complete" popup appears once after an update and shows what changed, in the app\'s language'], id: ['Popup "Berhasil diperbarui" muncul sekali setelah pembaruan dan menampilkan yang baru, dalam bahasa aplikasi'] },
      { v: '1.11', en: ['Encrypted .vpnc backups: export and import the whole setup to move phones; opens in VPN Connect on Mac and Windows too', 'Backup popup with a single passphrase field, a show/hide button, and animation while working'], id: ['Cadangan terenkripsi .vpnc: ekspor dan impor seluruh pengaturan untuk pindah HP; bisa dibuka VPN Connect di Mac dan Windows juga', 'Popup cadangan dengan satu kolom kata sandi, tombol tampilkan, dan animasi saat bekerja'] },
      { v: '1.10', en: ['Log search: matching lines are highlighted and counted', 'The Copy button copies only the search results'], id: ['Cari di log: baris yang cocok disorot dan jumlahnya ditampilkan', 'Tombol Salin hanya menyalin hasil pencarian'] },
      { v: '1.9', en: ['In-app updates: a popup announces a new version, then one tap downloads and installs it', 'Animated turbo snail logo while the VPN is connected'], id: ['Pembaruan dari dalam aplikasi: popup memberi tahu saat ada versi baru, lalu satu ketukan untuk mengunduh dan memasang', 'Logo siput turbo beranimasi saat VPN terhubung'] }
    ]
  }
};

/* Changelog mirrors GitHub Releases live so it never needs a manual edit; the embedded data above is the
   offline/rate-limit fallback. */
var clLive = {};
var clEsc = function (t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };

function fetchChangelog(platform) {
  var data = CHANGELOG[platform];
  if (!data || clLive[platform] || !window.fetch) return;
  var repo = (data.repo.match(/github\.com\/([^/]+\/[^/]+)/) || [])[1];
  if (!repo) return;
  clLive[platform] = 'pending';
  fetch('https://api.github.com/repos/' + repo + '/releases?per_page=8', { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (rs) {
      if (!rs || !rs.length) { clLive[platform] = null; return; }
      var known = {};
      data.entries.forEach(function (e) { known[e.v] = 1; });
      // Embedded entries already carry clean per-language lines; live notes only fill in releases not listed yet.
      // Only bullet lines count, and "English / Indonesia" bullets are split per language.
      var fresh = rs.map(function (rel) {
        var v = (rel.tag_name || '').replace(/^v/, '');
        var bullets = (rel.body || '').split(/\r?\n/)
          .filter(function (l) { return /^\s*[-*]\s+/.test(l); })
          .map(function (l) { return clEsc(l.replace(/^\s*[-*]\s+/, '').trim()); })
          .filter(Boolean);
        var pairs = bullets.map(function (l) { return l.split(' / '); });
        return {
          v: v,
          en: pairs.map(function (x) { return x[0]; }),
          id: pairs.map(function (x) { return x[x.length - 1]; }),
        };
      }).filter(function (e) { return e.v && e.en.length && !known[e.v]; });
      clLive[platform] = 'live';
      if (!fresh.length) return;
      data.entries = fresh.concat(data.entries);
      var pressed = document.querySelector('[data-cl][aria-pressed="true"]');
      if (pressed && pressed.getAttribute('data-cl') === platform) renderChangelog(platform);
    })
    .catch(function () { clLive[platform] = null; });
}

/* Renders one platform's entries into #cl-list, in the site language. Older releases stay folded until asked for. */
var CL_VISIBLE = 3;
var clExpanded = {};
function renderChangelog(platform) {
  var data = CHANGELOG[platform];
  var host = document.getElementById('cl-list');
  if (!data || !host) return;
  var lang = window.siteLang ? window.siteLang() : 'en';
  var open = !!clExpanded[platform];
  var shown = open ? data.entries : data.entries.slice(0, CL_VISIBLE);
  var html = '';
  shown.forEach(function (e) {
    var lines = lang === 'id' ? e.id : e.en;
    html += '<article class="cl-entry"><div class="cl-top"><span class="cl-ver">v' + e.v + '</span><a class="cl-link" href="' + data.repo + '/tag/v' + e.v + '" rel="noopener">' + (lang === 'id' ? 'lihat rilis' : 'view release') + ' ↗</a></div><ul>';
    lines.forEach(function (l) { html += '<li>' + l + '</li>'; });
    html += '</ul></article>';
  });
  var hidden = data.entries.length - CL_VISIBLE;
  if (hidden > 0) {
    var label = open
      ? (lang === 'id' ? 'Sembunyikan rilis lama' : 'Hide older releases')
      : (lang === 'id' ? 'Tampilkan ' + hidden + ' rilis lama' : 'Show ' + hidden + ' older releases');
    html += '<button type="button" class="cl-more" aria-expanded="' + open + '">' + label + '</button>';
  }
  host.innerHTML = html;
  fetchChangelog(platform);
  var more = host.querySelector('.cl-more');
  if (more) more.addEventListener('click', function () {
    clExpanded[platform] = !open;
    renderChangelog(platform);
    if (open) host.scrollIntoView({ block: 'start' });
    if (window.AOS && AOS.refresh) AOS.refresh();
    window.dispatchEvent(new Event('resize'));
  });
}
