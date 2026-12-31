/* English / Indonesian. The page itself is written in English; this file swaps every
   text for its Indonesian version. Changed a text in index.html? Change it here too:
   the left side must match the English text exactly.
   A link ending in ?lang=id opens the page in Indonesian. */
(() => {
  const INDONESIAN = {
    // Header
    "Skip to content": "Langsung ke isi",
    "Main": "Utama",
    "Projects": "Proyek",
    "About": "Tentang",
    "Contact": "Kontak",
    "Dark mode": "Mode gelap",

    // Hero
    "Hi, I'm Yanti!": "Hai, saya Yanti!",
    "I build web apps,": "Saya bikin web,",
    "and I test them": "lalu mengujinya",
    "like a": "seperti",
    "Fullstack developer with a QA background.": "Fullstack developer dengan latar belakang QA.",
    "View projects": "Lihat proyek",
    "Contact me": "Hubungi saya",
    "Yanti Nurhayati in a graduation gown, holding the cap": "Yanti Nurhayati memakai toga dan memegang topi wisuda",
    "From my test suites": "Dari pengujian saya",
    "Running": "Berjalan",
    "4 passed": "4 lolos",
    "one purchase, six users": "1 pembelian, 6 pengguna",
    "30 checkouts, 10 in stock": "30 transaksi, stok 10",
    "20 customers, one court": "20 orang, 1 lapangan",
    "25 bookings at once": "25 pasien bersamaan",

    // Projects
    "Selected projects": "Proyek pilihan",
    "Personal projects, built with AI assistance. Every demo has one-click accounts and sample data that resets daily. The first visit can take up to a minute while the server wakes up.":
      "Proyek pribadi, dibuat dengan bantuan AI. Setiap demo punya akun sekali klik dan data contoh yang direset setiap hari. Kunjungan pertama bisa butuh waktu sampai satu menit karena servernya baru menyala.",
    "Challenge": "Tantangan",
    "Solution": "Solusi",
    "How I tested it": "Cara saya mengujinya",
    "Live demo": "Coba demo",
    "View code": "Lihat kode",
    "Purchasing for a small manufacturer, from request and approval to payment and the journal.":
      "Pembelian untuk pabrik kecil, dari permintaan dan persetujuan sampai pembayaran dan jurnal.",
    "Several people can act on the same document at once": "Beberapa orang bisa memproses dokumen yang sama secara bersamaan",
    "Lock the rows first, in a fixed order, so each action happens once":
      "Kunci barisnya dulu dengan urutan tetap, supaya setiap aksi hanya terjadi sekali",
    "60 unit tests on approvals, invoice matching and journals": "60 unit test untuk persetujuan, pencocokan faktur, dan jurnal",
    "41 API tests on a real PostgreSQL, 5 of them for concurrency": "41 tes API di PostgreSQL asli, 5 di antaranya untuk akses bersamaan",
    "One purchase followed through six users' browsers with Playwright": "Satu pembelian diikuti lewat browser enam pengguna dengan Playwright",
    "An online clinic queue. Patients watch their place in line move in real time.":
      "Antrean klinik online. Pasien bisa melihat posisi antreannya bergerak secara langsung.",
    "25 patients booking at the same moment": "25 pasien mendaftar di saat yang sama",
    "Removed the lock to prove the concurrency tests can fail": "Pengunci dilepas untuk membuktikan tes akses bersamaan memang bisa gagal",
    "Book a sports court by the hour, with payments and revenue for the admin.":
      "Sewa lapangan olahraga per jam, lengkap dengan pembayaran dan pendapatan untuk admin.",
    "20 customers booking one court at once, no double booking": "20 pelanggan memesan satu lapangan bersamaan, tanpa pesanan ganda",
    "Sign-in, booking, cancelling and roles with Playwright": "Login, pemesanan, pembatalan, dan hak akses dengan Playwright",
    "A cashier and stock app for small shops, with daily revenue for the owner.":
      "Aplikasi kasir dan stok untuk toko kecil, dengan pendapatan harian untuk pemilik.",
    "30 checkouts at once for 10 items: exactly 10 succeed": "30 transaksi bersamaan untuk 10 barang: tepat 10 yang berhasil",
    "Scan, payment, change and receipt with Playwright": "Scan, pembayaran, kembalian, dan struk dengan Playwright",
    "A bug tracker for QA and developers, with a strict workflow and full history.":
      "Pelacak bug untuk QA dan developer, dengan alur kerja yang ketat dan riwayat lengkap.",
    "14 API requests with 28 checks in Postman": "14 request API dengan 28 pengecekan di Postman",
    "Report, resolve and close a bug with Playwright": "Lapor, selesaikan, dan tutup bug dengan Playwright",
    "More projects (11)": "Proyek lainnya (11)",
    "JavaScript, public API": "JavaScript, API publik",
    "Mini ERP finance dashboard with payables, invoices that need action and spending per month":
      "Dashboard keuangan Mini ERP berisi utang, faktur yang perlu ditindak, dan pengeluaran per bulan",
    "KlinikAntri doctor's room with the current patient and the next patients in line":
      "Ruang dokter KlinikAntri dengan pasien saat ini dan pasien berikutnya",
    "SewaLapang schedule of every court and hour, with two hours selected":
      "Jadwal SewaLapang untuk setiap lapangan dan jam, dengan dua jam dipilih",
    "StokKasir cashier screen with products, stock and a cart being paid in cash":
      "Layar kasir StokKasir berisi produk, stok, dan keranjang yang dibayar tunai",
    "BugTrack bug report with steps to reproduce, expected and actual result, and its workflow":
      "Laporan bug di BugTrack berisi langkah, hasil yang diharapkan, hasil sebenarnya, dan alur kerjanya",

    // About
    "About me": "Tentang saya",
    "I'm a": "Saya",
    "who builds web applications with": "yang membuat aplikasi web dengan",
    "ASP.NET, Golang and TypeScript": "ASP.NET, Golang, dan TypeScript",
    ", from the database to the screens people use.": ", dari database sampai tampilan yang dipakai pengguna.",
    "I started in development, then spent a year as a": "Saya memulai karier sebagai developer, lalu setahun menjadi",
    "and technical writer. In QA I created test plans, wrote and ran test cases, and did manual and regression testing. I bring both sides to my work: I write the feature, then I think about how it could break.":
      "dan technical writer. Sebagai QA, saya membuat rencana tes, menulis dan menjalankan test case, serta melakukan pengujian manual dan regresi. Keduanya saya bawa ke pekerjaan: saya menulis fiturnya, lalu memikirkan apa yang bisa membuatnya rusak.",
    "I hold a D3 degree in Informatics Management and start my bachelor's in Information Systems in March 2027. I'm comfortable working on my own and in a team.":
      "Saya lulusan D3 Manajemen Informatika dan mulai kuliah S1 Sistem Informasi pada Maret 2027. Saya terbiasa bekerja mandiri maupun dalam tim.",
    "Background": "Latar belakang",
    "Work": "Kerja",
    "Skills": "Keahlian",
    "Education": "Pendidikan",
    "Organizations": "Organisasi",
    "Fullstack Developer (also supports QA)": "Fullstack Developer (juga membantu QA)",
    "PUB Scholarship": "Beasiswa PUB",
    "Junior Web Developer (internship)": "Junior Web Developer (magang)",
    "Test plans, regression, UAT, Postman, Playwright, JMeter": "Rencana tes, regresi, UAT, Postman, Playwright, JMeter",
    "S1 Information Systems": "S1 Sistem Informasi",
    "Starts March 2027": "Mulai Maret 2027",
    "D3 Informatics Management, GPA 3.84": "D3 Manajemen Informatika, IPK 3,84",
    "Software Engineering": "Rekayasa Perangkat Lunak",
    "Member": "Anggota",
    "Coordinator": "Koordinator",
    "Informatics Management Student Association": "Himpunan Mahasiswa Manajemen Informatika",
    "English Training Division": "Divisi Pelatihan Bahasa Inggris",
    "Mosque Youth Association": "Ikatan Remaja Masjid",

    // Contact and garden
    "Have a project or a role in mind?": "Punya proyek atau lowongan yang cocok?",
    "Email me": "Kirim email",
    "My sunflower garden": "Taman bunga matahari saya",
    "Tap the garden to water the sunflowers, and catch the bugs you find.":
      "Ketuk taman untuk menyiram bunga matahari, dan tangkap kumbang yang kamu temukan.",
    "Water the garden": "Siram taman",
  };
  const MONTHS = { January: "Januari", February: "Februari", March: "Maret", May: "Mei", June: "Juni", July: "Juli", August: "Agustus", October: "Oktober", December: "Desember", Present: "Sekarang" };

  function translate(english) {
    if (Object.hasOwn(INDONESIAN, english)) return INDONESIAN[english];
    if (/\d{4} - /.test(english)) return english.replace(/[A-Z][a-z]+/g, (word) => MONTHS[word] || word);
    return english.replace(/^of (.+) \(new tab\)$/, "$1 (tab baru)").replace("(new tab)", "(tab baru)");
  }

  // Remember every English text and label once, so switching back is exact
  const items = [];
  const button = document.querySelector(".lang-toggle");
  const own = ".lang-toggle, .score, .garden-field, script"; // these write their own text
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const text = node.data.trim();
    if (!text || node.parentElement.closest(own)) continue;
    const [before, after] = [node.data.match(/^\s*/)[0], node.data.match(/\s*$/)[0]];
    const id = before + translate(text.replace(/\s+/g, " ")) + after;
    items.push({ en: node.data, id, set: (v) => (node.data = v) });
  }
  ["alt", "aria-label"].forEach((name) => {
    document.querySelectorAll(`[${name}]`).forEach((el) => {
      if (el.closest(own)) return;
      const en = el.getAttribute(name);
      items.push({ en, id: translate(en), set: (v) => el.setAttribute(name, v) });
    });
  });

  function show(lang) {
    document.documentElement.lang = lang;
    items.forEach((item) => item.set(item[lang]));
    const other = lang === "en" ? "id" : "en";
    button.lang = other;
    button.setAttribute("aria-label", other === "id" ? "ID, ganti ke bahasa Indonesia" : "EN, switch to English");
    dispatchEvent(new Event("langchange"));
  }

  const url = new URL(location.href);
  let start = url.searchParams.get("lang");
  try {
    start ||= localStorage.getItem("lang");
  } catch {}
  show(start === "id" ? "id" : "en");

  button.addEventListener("click", () => {
    const lang = document.documentElement.lang === "en" ? "id" : "en";
    show(lang);
    try {
      localStorage.setItem("lang", lang);
    } catch {} // Private mode: the choice just lasts for this visit
    // The button wins over ?lang= in the address, also after a reload
    if (url.searchParams.has("lang")) {
      url.searchParams.delete("lang");
      history.replaceState(null, "", url);
    }
  });
})();
