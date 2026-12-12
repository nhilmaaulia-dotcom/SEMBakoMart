/* 
   SEMBakoMart - script.js
   File JavaScript utama (helper umum + dashboard)
   Tugas UAS Pemrograman Web 1
    */

/* ---------- 1. Data Awal Produk ---------- */
// Array of Object: data produk sembako awal
const DATA_AWAL_PRODUK = [
  { id: "P001", nama: "Beras Premium 5kg", kategori: "Beras", hargaBeli: 55000, hargaJual: 65000, stok: 40, satuan: "karung" },
  { id: "P002", nama: "Minyak Goreng 2L", kategori: "Minyak", hargaBeli: 30000, hargaJual: 36000, stok: 30, satuan: "botol" },
  { id: "P003", nama: "Gula Pasir 1kg", kategori: "Gula", hargaBeli: 13000, hargaJual: 16000, stok: 25, satuan: "pack" },
  { id: "P004", nama: "Telur Ayam 1kg", kategori: "Telur", hargaBeli: 25000, hargaJual: 30000, stok: 18, satuan: "kg" },
  { id: "P005", nama: "Tepung Terigu 1kg", kategori: "Tepung", hargaBeli: 11000, hargaJual: 14000, stok: 22, satuan: "pack" },
  { id: "P006", nama: "Mi Instan", kategori: "Makanan Instan", hargaBeli: 2800, hargaJual: 3500, stok: 120, satuan: "pcs" },
  { id: "P007", nama: "Garam Halus 250g", kategori: "Bumbu", hargaBeli: 3000, hargaJual: 4500, stok: 15, satuan: "pack" },
  { id: "P008", nama: "Susu Kental Manis", kategori: "Susu", hargaBeli: 8000, hargaJual: 10500, stok: 8, satuan: "kaleng" },
  { id: "P009", nama: "Kopi Sachet", kategori: "Minuman", hargaBeli: 1000, hargaJual: 1500, stok: 200, satuan: "sachet" },
  { id: "P010", nama: "Teh Celup", kategori: "Minuman", hargaBeli: 5000, hargaJual: 7000, stok: 0, satuan: "pack" },
  { id: "P011", nama: "Kecap Manis 600ml", kategori: "Bumbu", hargaBeli: 14000, hargaJual: 17000, stok: 12, satuan: "botol" },
  { id: "P012", nama: "Air Mineral 600ml", kategori: "Minuman", hargaBeli: 2000, hargaJual: 3000, stok: 60, satuan: "botol" }
];

/*  2. Helper LocalStorage  */
// Kunci penyimpanan LocalStorage
const KUNCI_PRODUK = "sembako_produk";
const KUNCI_TRANSAKSI = "sembako_transaksi";

// Ambil data produk dari LocalStorage
function ambilProduk() {
  let data = localStorage.getItem(KUNCI_PRODUK);
  if (data === null) {
    // Jika belum ada, isi dengan data awal
    simpanProduk(DATA_AWAL_PRODUK);
    
    return JSON.parse(localStorage.getItem(KUNCI_PRODUK));
  }
  return JSON.parse(data);
}

// Simpan data produk ke LocalStorage
function simpanProduk(arrProduk) {
  localStorage.setItem(KUNCI_PRODUK, JSON.stringify(arrProduk));
}

// Ambil data transaksi dari LocalStorage
function ambilTransaksi() {
  let data = localStorage.getItem(KUNCI_TRANSAKSI);
  if (data === null) {
    return [];
  }
  return JSON.parse(data);
}

// Simpan data transaksi ke LocalStorage
function simpanTransaksi(arrTransaksi) {
  localStorage.setItem(KUNCI_TRANSAKSI, JSON.stringify(arrTransaksi));
}

/*  3. Helper Format Rupiah */
function formatRupiah(angka) {
  // Ubah angka jadi format Rp 1.000
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

/*  4. Helper Format Tanggal  */
function formatTanggal(waktuISO) {
  let d = new Date(waktuISO);
  let jam = String(d.getHours()).padStart(2, "0");
  let menit = String(d.getMinutes()).padStart(2, "0");
  let tanggal = String(d.getDate()).padStart(2, "0");
  let bulan = String(d.getMonth() + 1).padStart(2, "0");
  let tahun = d.getFullYear();
  return tanggal + "/" + bulan + "/" + tahun + " " + jam + ":" + menit;
}

/* ---------- 5. Toggle Menu Mobile (Navbar) ---------- */
function setupNavbar() {
  let toggle = document.getElementById("menuToggle");
  let menu = document.getElementById("navMenu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      menu.classList.toggle("show");
    });
  }

  // Tandai halaman aktif berdasarkan nama file
  let path = window.location.pathname.split("/").pop();
  let linkAktif = document.querySelectorAll(".navbar nav a");
  linkAktif.forEach(function (link) {
    if (link.getAttribute("href") === path) {
      link.classList.add("active");
    }
  });
}

/* ---------- 6. Notifikasi Sementara ---------- */
function tampilkanPesan(elemenId, pesan, tipe) {
  let el = document.getElementById(elemenId);
  if (!el) return;
  el.className = "alert alert-" + tipe;
  el.textContent = pesan;
  el.style.display = "block";
  // Hilangkan setelah 3 detik
  setTimeout(function () {
    el.style.display = "none";
  }, 3000);
}

/*  7. Render Dashboard (index.html) */
function renderDashboard() {
  // Cek apakah halaman dashboard (ada elemen statTotalProduk)
  let produk = ambilProduk();
  let transaksi = ambilTransaksi();

  // Looping untuk menghitung total stok
  let totalStok = 0;
  let produkMenipis = 0;
  for (let i = 0; i < produk.length; i++) {
    totalStok += produk[i].stok;
    // Selection: stok menipis jika <= 10 dan > 0
    if (produk[i].stok <= 10 && produk[i].stok > 0) {
      produkMenipis++;
    }
  }

  // Looping untuk menghitung total pendapatan
  let totalPendapatan = 0;
  for (let i = 0; i < transaksi.length; i++) {
    totalPendapatan += transaksi[i].total;
  }

  // DOM: tampilkan ke kartu statistik
  let elTotalProduk = document.getElementById("statTotalProduk");
  let elTotalStok = document.getElementById("statTotalStok");
  let elTotalTransaksi = document.getElementById("statTotalTransaksi");
  let elTotalPendapatan = document.getElementById("statTotalPendapatan");
  let elProdukMenipis = document.getElementById("statProdukMenipis");
  let elStokHabis = document.getElementById("statStokHabis");

  if (elTotalProduk) elTotalProduk.textContent = produk.length;
  if (elTotalStok) elTotalStok.textContent = totalStok + " unit";
  if (elTotalTransaksi) elTotalTransaksi.textContent = transaksi.length;
  if (elTotalPendapatan) elTotalPendapatan.textContent = formatRupiah(totalPendapatan);
  if (elProdukMenipis) elProdukMenipis.textContent = produkMenipis;

  // Stok habis
  let stokHabis = 0;
  for (let i = 0; i < produk.length; i++) {
    if (produk[i].stok === 0) stokHabis++;
  }
  if (elStokHabis) elStokHabis.textContent = stokHabis;

  // Tampilkan 5 transaksi terakhir di dashboard
  let elTransaksiTerakhir = document.getElementById("transaksiTerakhir");
  if (elTransaksiTerakhir) {
    if (transaksi.length === 0) {
      elTransaksiTerakhir.innerHTML = '<div class="empty-state"><div class="icon">Empty</div>Belum ada transaksi.</div>';
      return;
    }

    // Urutkan dari terbaru
    let terbaru = transaksi.slice().reverse().slice(0, 5);
    let html = '<div class="table-wrap"><table>';
    html += "<thead><tr><th>No</th><th>Waktu</th><th>Total Item</th><th>Total Bayar</th></tr></thead><tbody>";
    for (let i = 0; i < terbaru.length; i++) {
      let t = terbaru[i];
      html += "<tr>";
      html += "<td>" + (i + 1) + "</td>";
      html += "<td>" + formatTanggal(t.waktu) + "</td>";
      html += "<td>" + t.item.length + " item</td>";
      html += "<td>" + formatRupiah(t.total) + "</td>";
      html += "</tr>";
    }
    html += "</tbody></table></div>";
    elTransaksiTerakhir.innerHTML = html;
  }

  // Tampilkan produk dengan stok menipis
  let elProdukMenipisList = document.getElementById("produkMenipisList");
  if (elProdukMenipisList) {
    let menipis = produk.filter(function (p) {
      return p.stok <= 10;
    });
    if (menipis.length === 0) {
      elProdukMenipisList.innerHTML = '<div class="empty-state"><div class="icon">OK</div>Semua stok aman.</div>';
      return;
    }
    let html = '<div class="table-wrap"><table>';
    html += "<thead><tr><th>ID</th><th>Nama Produk</th><th>Stok</th><th>Status</th></tr></thead><tbody>";
    for (let i = 0; i < menipis.length; i++) {
      let p = menipis[i];
      let badge = "";
      if (p.stok === 0) badge = '<span class="badge badge-habis">Habis</span>';
      else badge = '<span class="badge badge-menipis">Menipis</span>';
      html += "<tr>";
      html += "<td>" + p.id + "</td>";
      html += "<td>" + p.nama + "</td>";
      html += "<td>" + p.stok + " " + p.satuan + "</td>";
      html += "<td>" + badge + "</td>";
      html += "</tr>";
    }
    html += "</tbody></table></div>";
    elProdukMenipisList.innerHTML = html;
  }
}

/* ---------- 8. Jalankan saat halaman siap ---------- */
document.addEventListener("DOMContentLoaded", function () {
  setupNavbar();
  renderDashboard();
});
