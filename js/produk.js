/* 
   SEMBakoMart - produk.js
   Halaman Produk: CRUD produk + pencarian jQuery
    */

/* ---------- Variabel global untuk mode edit ---------- */
let modeEdit = false;
let idSedangEdit = "";

/* 1. Buat ID produk baru otomatis  */
function buatIdBaru(produk) {
  // Cari angka terbesar dari ID P001, P002, ...
  let nomorMax = 0;
  for (let i = 0; i < produk.length; i++) {
    let angka = parseInt(produk[i].id.substring(1)); // buang huruf 'P'
    if (angka > nomorMax) nomorMax = angka;
  }
  let baru = nomorMax + 1;
  // Format jadi P001, P012, dst
  return "P" + String(baru).padStart(3, "0");
}

/*  2. Tentukan badge status stok  */
function badgeStok(stok) {
  // Selection: tentukan status berdasarkan jumlah stok
  if (stok === 0) {
    return '<span class="badge badge-habis">Habis</span>';
  } else if (stok <= 10) {
    return '<span class="badge badge-menipis">Menipis</span>';
  } else {
    return '<span class="badge badge-aman">Aman</span>';
  }
}

/*  3. Render tabel produk (looping)  */
function renderTabelProduk() {
  let produk = ambilProduk();
  let body = document.getElementById("bodyTabelProduk");

  if (produk.length === 0) {
    body.innerHTML = '<tr><td colspan="9"><div class="empty-state"><div class="icon">Empty</div>Belum ada produk.</div></td></tr>';
    return;
  }

  let html = "";
  // Looping: tampilkan setiap produk sebagai baris tabel
  for (let i = 0; i < produk.length; i++) {
    let p = produk[i];
    html += "<tr>";
    html += "<td>" + p.id + "</td>";
    html += "<td>" + p.nama + "</td>";
    html += "<td>" + p.kategori + "</td>";
    html += "<td>" + formatRupiah(p.hargaBeli) + "</td>";
    html += "<td>" + formatRupiah(p.hargaJual) + "</td>";
    html += "<td>" + p.stok + "</td>";
    html += "<td>" + p.satuan + "</td>";
    html += "<td>" + badgeStok(p.stok) + "</td>";
    html += '<td>';
    html += '<button class="btn btn-warning btn-sm" onclick="editProduk(\'' + p.id + '\')">Edit</button> ';
    html += '<button class="btn btn-danger btn-sm" onclick="hapusProduk(\'' + p.id + '\')">Hapus</button>';
    html += '</td>';
    html += "</tr>";
  }
  body.innerHTML = html;
}

/*  4. Buka modal tambah produk  */
function bukaModalTambah() {
  modeEdit = false;
  idSedangEdit = "";
  document.getElementById("judulModal").textContent = "Tambah Produk";
  document.getElementById("formProduk").reset();
  document.getElementById("produkId").value = "";
  document.getElementById("validasiForm").style.display = "none";
  document.getElementById("modalProduk").classList.add("active");
}

/* 5. Tutup modal  */
function tutupModal() {
  document.getElementById("modalProduk").classList.remove("active");
}

/*  6. Edit produk  */
function editProduk(id) {
  let produk = ambilProduk();
  let ditemukan = null;
  // Looping cari produk berdasarkan id
  for (let i = 0; i < produk.length; i++) {
    if (produk[i].id === id) {
      ditemukan = produk[i];
      break;
    }
  }
  if (!ditemukan) return;

  modeEdit = true;
  idSedangEdit = id;
  document.getElementById("judulModal").textContent = "Edit Produk - " + ditemukan.id;
  document.getElementById("produkId").value = ditemukan.id;
  document.getElementById("namaProduk").value = ditemukan.nama;
  document.getElementById("kategoriProduk").value = ditemukan.kategori;
  document.getElementById("satuanProduk").value = ditemukan.satuan;
  document.getElementById("hargaBeli").value = ditemukan.hargaBeli;
  document.getElementById("hargaJual").value = ditemukan.hargaJual;
  document.getElementById("stokProduk").value = ditemukan.stok;
  document.getElementById("validasiForm").style.display = "none";
  document.getElementById("modalProduk").classList.add("active");
}

/*  7. Hapus produk  */
function hapusProduk(id) {
  let konfirmasi = confirm("Yakin ingin menghapus produk dengan ID " + id + "?");
  if (!konfirmasi) return;

  let produk = ambilProduk();
  // Filter produk yang bukan id ini
  let baru = produk.filter(function (p) {
    return p.id !== id;
  });
  simpanProduk(baru);
  renderTabelProduk();
  tampilkanPesan("pesanProduk", "Produk berhasil dihapus.", "sukses");
}

/*  8. Validasi & simpan produk  */
function simpanProdukForm(event) {
  event.preventDefault();

  // Ambil nilai dari form
  let nama = document.getElementById("namaProduk").value.trim();
  let kategori = document.getElementById("kategoriProduk").value;
  let satuan = document.getElementById("satuanProduk").value.trim();
  let hargaBeli = parseInt(document.getElementById("hargaBeli").value);
  let hargaJual = parseInt(document.getElementById("hargaJual").value);
  let stok = parseInt(document.getElementById("stokProduk").value);

  let elValidasi = document.getElementById("validasiForm");

  // === Validasi Form ===
  if (nama === "" || kategori === "" || satuan === "") {
    elValidasi.textContent = "Semua field wajib diisi.";
    elValidasi.style.display = "block";
    return;
  }

  // Selection: validasi harga jual harus lebih besar dari harga beli
  if (hargaJual <= hargaBeli) {
    elValidasi.textContent = "Harga jual harus lebih besar dari harga beli.";
    elValidasi.style.display = "block";
    return;
  }

  // Validasi angka tidak boleh negatif
  if (hargaBeli < 0 || hargaJual < 0 || stok < 0) {
    elValidasi.textContent = "Harga dan stok tidak boleh negatif.";
    elValidasi.style.display = "block";
    return;
  }

  elValidasi.style.display = "none";

  let produk = ambilProduk();

  if (modeEdit) {
    // === Mode Edit: ubah data yang ada ===
    for (let i = 0; i < produk.length; i++) {
      if (produk[i].id === idSedangEdit) {
        produk[i].nama = nama;
        produk[i].kategori = kategori;
        produk[i].satuan = satuan;
        produk[i].hargaBeli = hargaBeli;
        produk[i].hargaJual = hargaJual;
        produk[i].stok = stok;
        break;
      }
    }
    tampilkanPesan("pesanProduk", "Produk berhasil diperbarui.", "sukses");
  } else {
    // === Mode Tambah: buat objek produk baru ===
    let produkBaru = {
      id: buatIdBaru(produk),
      nama: nama,
      kategori: kategori,
      hargaBeli: hargaBeli,
      hargaJual: hargaJual,
      stok: stok,
      satuan: satuan
    };
    produk.push(produkBaru);
    tampilkanPesan("pesanProduk", "Produk baru berhasil ditambahkan.", "sukses");
  }

  simpanProduk(produk);
  renderTabelProduk();
  tutupModal();
}

/* ---------- 9. Reset ke data awal ---------- */
function resetDataAwal() {
  let konfirmasi = confirm("Reset semua data produk ke data awal? Data yang sudah diubah akan hilang.");
  if (!konfirmasi) return;
  localStorage.removeItem(KUNCI_PRODUK);
  ambilProduk(); // akan mengisi ulang data awal
  renderTabelProduk();
  tampilkanPesan("pesanProduk", "Data produk berhasil direset.", "info");
}

/* ---------- 10. Event Listener & jQuery ---------- */
document.addEventListener("DOMContentLoaded", function () {
  renderTabelProduk();

  // Event Listener tombol
  document.getElementById("btnTambahProduk").addEventListener("click", bukaModalTambah);
  document.getElementById("btnTutupModal").addEventListener("click", tutupModal);
  document.getElementById("btnResetData").addEventListener("click", resetDataAwal);
  document.getElementById("formProduk").addEventListener("submit", simpanProdukForm);

  // Tutup modal jika klik di luar kotak modal
  document.getElementById("modalProduk").addEventListener("click", function (e) {
    if (e.target === this) tutupModal();
  });

  // === jQuery: pencarian live pada tabel produk ===
  // Saat user mengetik di #inputCari, baris tabel yang tidak cocok disembunyikan
  $("#inputCari").on("keyup", function () {
    let kataKunci = $(this).val().toLowerCase();
    // Looping dengan jQuery: cek setiap baris <tr> di tbody
    $("#bodyTabelProduk tr").each(function () {
      // Ambil teks dari sel nama (index 1) dan kategori (index 2)
      let teksBaris = $(this).find("td").slice(0, 3).text().toLowerCase();
      if (teksBaris.indexOf(kataKunci) > -1) {
        $(this).show();
      } else {
        $(this).hide();
      }
    });
  });
});
