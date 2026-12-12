/* 
   SEMBakoMart - transaksi.js
   Halaman Transaksi: keranjang, hitung total, pembayaran
    */

/* ---------- 1. Variabel global keranjang ---------- */
// Array of Object: tiap item = { id, nama, harga, jumlah, subtotal }
let keranjang = [];

// Produk yang sedang dipilih di modal
let produkPilihan = null;

/* ---------- 2. Render kartu produk untuk dipilih ---------- */
function renderGridProduk() {
  let produk = ambilProduk();
  let grid = document.getElementById("gridProduk");

  if (produk.length === 0) {
    grid.innerHTML = '<div class="empty-state"><div class="icon">Empty</div>Belum ada produk.</div>';
    return;
  }

  let html = "";
  // Looping: buat satu kartu per produk
  for (let i = 0; i < produk.length; i++) {
    let p = produk[i];
    let labelStok = "";
    if (p.stok === 0) {
      labelStok = '<div class="stok" style="color:var(--merah);">Stok habis</div>';
    } else {
      labelStok = '<div class="stok">Stok: ' + p.stok + ' ' + p.satuan + '</div>';
    }
    html += '<div class="produk-item" onclick="pilihProduk(\'' + p.id + '\')">';
    html += '<div class="nama">' + p.nama + '</div>';
    html += '<div class="harga">' + formatRupiah(p.hargaJual) + '</div>';
    html += labelStok;
    html += '</div>';
  }
  grid.innerHTML = html;
}

/* ---------- 3. Pilih produk -> buka modal jumlah ---------- */
function pilihProduk(id) {
  let produk = ambilProduk();
  let ditemukan = null;
  // Looping cari produk
  for (let i = 0; i < produk.length; i++) {
    if (produk[i].id === id) {
      ditemukan = produk[i];
      break;
    }
  }
  if (!ditemukan) return;

  // Selection: cek stok tersedia
  if (ditemukan.stok === 0) {
    tampilkanPesan("pesanTransaksi", "Stok " + ditemukan.nama + " habis.", "error");
    return;
  }

  produkPilihan = ditemukan;
  document.getElementById("judulModalJumlah").textContent = "Masukkan Jumlah Beli";
  document.getElementById("labelProdukPilih").textContent =
    ditemukan.nama + " - " + formatRupiah(ditemukan.hargaJual) + " (Stok: " + ditemukan.stok + " " + ditemukan.satuan + ")";
  document.getElementById("inputJumlahBeli").value = 1;
  document.getElementById("inputJumlahBeli").max = ditemukan.stok;
  document.getElementById("validasiJumlah").style.display = "none";
  document.getElementById("modalJumlah").classList.add("active");
}

/* ---------- 4. Tambah produk ke keranjang ---------- */
function tambahKeKeranjang() {
  let jumlah = parseInt(document.getElementById("inputJumlahBeli").value);
  let elValidasi = document.getElementById("validasiJumlah");

  // Validasi jumlah
  if (isNaN(jumlah) || jumlah <= 0) {
    elValidasi.textContent = "Jumlah harus lebih dari 0.";
    elValidasi.style.display = "block";
    return;
  }

  // Selection: cek jumlah tidak melebihi stok
  if (jumlah > produkPilihan.stok) {
    elValidasi.textContent = "Jumlah melebihi stok tersedia (" + produkPilihan.stok + " " + produkPilihan.satuan + ").";
    elValidasi.style.display = "block";
    return;
  }

  elValidasi.style.display = "none";

  // Cek apakah produk sudah ada di keranjang
  let sudahAda = false;
  for (let i = 0; i < keranjang.length; i++) {
    if (keranjang[i].id === produkPilihan.id) {
      // Selection: cek total jumlah tidak melebihi stok
      let totalJumlah = keranjang[i].jumlah + jumlah;
      if (totalJumlah > produkPilihan.stok) {
        elValidasi.textContent = "Total di keranjang + jumlah baru melebihi stok (" + produkPilihan.stok + ").";
        elValidasi.style.display = "block";
        return;
      }
      keranjang[i].jumlah = totalJumlah;
      keranjang[i].subtotal = keranjang[i].jumlah * keranjang[i].harga;
      sudahAda = true;
      break;
    }
  }

  // Jika belum ada di keranjang, buat objek baru
  if (!sudahAda) {
    let item = {
      id: produkPilihan.id,
      nama: produkPilihan.nama,
      harga: produkPilihan.hargaJual,
      satuan: produkPilihan.satuan,
      jumlah: jumlah,
      subtotal: jumlah * produkPilihan.hargaJual
    };
    keranjang.push(item);
  }

  document.getElementById("modalJumlah").classList.remove("active");
  renderKeranjang();
  tampilkanPesan("pesanTransaksi", produkPilihan.nama + " ditambahkan ke keranjang.", "sukses");
}

/* ---------- 5. Render tabel keranjang ---------- */
function renderKeranjang() {
  let body = document.getElementById("bodyKeranjang");

  if (keranjang.length === 0) {
    body.innerHTML = '<tr><td colspan="5"><div class="empty-state"><div class="icon">Empty</div>Keranjang masih kosong.</div></td></tr>';
    hitungTotal();
    return;
  }

  let html = "";
  // Looping: tampilkan setiap item keranjang
  for (let i = 0; i < keranjang.length; i++) {
    let item = keranjang[i];
    html += "<tr>";
    html += "<td>" + item.nama + "</td>";
    html += "<td>" + formatRupiah(item.harga) + "</td>";
    html += "<td>" + item.jumlah + "</td>";
    html += "<td>" + formatRupiah(item.subtotal) + "</td>";
    html += '<td><button class="btn btn-danger btn-sm" onclick="hapusItemKeranjang(' + i + ')">Hapus</button></td>';
    html += "</tr>";
  }
  body.innerHTML = html;

  hitungTotal();
}

/* ---------- 6. Hapus item dari keranjang ---------- */
function hapusItemKeranjang(index) {
  keranjang.splice(index, 1);
  renderKeranjang();
}

/* ---------- 7. Kosongkan keranjang ---------- */
function kosongkanKeranjang() {
  if (keranjang.length === 0) return;
  let konfirmasi = confirm("Kosongkan keranjang?");
  if (!konfirmasi) return;
  keranjang = [];
  document.getElementById("inputBayar").value = "";
  renderKeranjang();
}

/* ---------- 8. Hitung total belanja ---------- */
function hitungTotal() {
  let totalItem = 0;
  let totalBelanja = 0;
  // Looping jumlahkan
  for (let i = 0; i < keranjang.length; i++) {
    totalItem += keranjang[i].jumlah;
    totalBelanja += keranjang[i].subtotal;
  }

  // DOM: tampilkan
  document.getElementById("totalItem").textContent = totalItem;
  document.getElementById("totalBelanja").textContent = formatRupiah(totalBelanja);

  // Hitung kembalian
  let bayar = parseInt(document.getElementById("inputBayar").value) || 0;
  document.getElementById("uangDibayar").textContent = formatRupiah(bayar);

  // Selection: kembalian dihitung jika uang cukup
  let kembalian = bayar - totalBelanja;
  if (kembalian < 0) {
    document.getElementById("uangKembalian").textContent = "(kurang Rp " + formatRupiah(Math.abs(kembalian)).replace("Rp ", "") + ")";
    document.getElementById("uangKembalian").style.color = "#fecaca";
  } else {
    document.getElementById("uangKembalian").textContent = formatRupiah(kembalian);
    document.getElementById("uangKembalian").style.color = "#fff";
  }
}

/* ---------- 9. Proses pembayaran ---------- */
function prosesPembayaran() {
  // Validasi keranjang tidak kosong
  if (keranjang.length === 0) {
    tampilkanPesan("pesanTransaksi", "Keranjang masih kosong.", "error");
    return;
  }

  let totalBelanja = 0;
  for (let i = 0; i < keranjang.length; i++) {
    totalBelanja += keranjang[i].subtotal;
  }

  let bayar = parseInt(document.getElementById("inputBayar").value);

  // Validasi pembayaran
  if (isNaN(bayar) || bayar <= 0) {
    tampilkanPesan("pesanTransaksi", "Masukkan nominal uang pembayaran.", "error");
    return;
  }

  // Selection: validasi uang tidak kurang dari total
  if (bayar < totalBelanja) {
    tampilkanPesan("pesanTransaksi", "Uang pembayaran kurang dari total belanja.", "error");
    return;
  }

  // === Simpan transaksi ke LocalStorage ===
  let transaksi = ambilTransaksi();

  // Object transaksi baru
  let transaksiBaru = {
    id: "TRX" + Date.now(),
    waktu: new Date().toISOString(),
    item: keranjang,
    total: totalBelanja,
    bayar: bayar,
    kembalian: bayar - totalBelanja
  };
  transaksi.push(transaksiBaru);
  simpanTransaksi(transaksi);

  // === Kurangi stok produk ===
  let produk = ambilProduk();
  for (let i = 0; i < produk.length; i++) {
    for (let j = 0; j < keranjang.length; j++) {
      if (produk[i].id === keranjang[j].id) {
        produk[i].stok = produk[i].stok - keranjang[j].jumlah;
        break;
      }
    }
  }
  simpanProduk(produk);

  let kembalian = bayar - totalBelanja;
  tampilkanPesan("pesanTransaksi", "Transaksi berhasil! Kembalian: " + formatRupiah(kembalian) + ". Stok diperbarui.", "sukses");

  // Reset keranjang & form
  keranjang = [];
  document.getElementById("inputBayar").value = "";
  renderKeranjang();
  renderGridProduk();
}

/* ---------- 10. Event Listener ---------- */
document.addEventListener("DOMContentLoaded", function () {
  renderGridProduk();
  renderKeranjang();

  // Tombol-tombol
  document.getElementById("btnKosongkan").addEventListener("click", kosongkanKeranjang);
  document.getElementById("btnProses").addEventListener("click", prosesPembayaran);
  document.getElementById("btnTambahKeKeranjang").addEventListener("click", tambahKeKeranjang);
  document.getElementById("btnTutupModalJumlah").addEventListener("click", function () {
    document.getElementById("modalJumlah").classList.remove("active");
  });

  // EventListener input bayar: hitung kembalian otomatis
  document.getElementById("inputBayar").addEventListener("input", hitungTotal);

  // Tutup modal jika klik luar
  document.getElementById("modalJumlah").addEventListener("click", function (e) {
    if (e.target === this) {
      this.classList.remove("active");
    }
  });

  // EventListener pencarian produk di transaksi
  document.getElementById("cariProdukTransaksi").addEventListener("input", function () {
    let kata = this.value.toLowerCase();
    let produk = ambilProduk();
    let grid = document.getElementById("gridProduk");
    let html = "";
    for (let i = 0; i < produk.length; i++) {
      let p = produk[i];
      // Selection: filter berdasarkan nama
      if (p.nama.toLowerCase().indexOf(kata) > -1) {
        let labelStok = p.stok === 0
          ? '<div class="stok" style="color:var(--merah);">Stok habis</div>'
          : '<div class="stok">Stok: ' + p.stok + ' ' + p.satuan + '</div>';
        html += '<div class="produk-item" onclick="pilihProduk(\'' + p.id + '\')">';
        html += '<div class="nama">' + p.nama + '</div>';
        html += '<div class="harga">' + formatRupiah(p.hargaJual) + '</div>';
        html += labelStok;
        html += '</div>';
      }
    }
    grid.innerHTML = html || '<div class="empty-state"><div class="icon">?</div>Produk tidak ditemukan.</div>';
  });
});
