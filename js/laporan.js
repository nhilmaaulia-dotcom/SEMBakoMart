/*
   SEMBakoMart - laporan.js
   Halaman Laporan: riwayat transaksi + ringkasan
   /

/* ---------- 1. Render ringkasan laporan ---------- */
function renderRingkasan() {
  let transaksi = ambilTransaksi();

  let totalTransaksi = transaksi.length;
  let totalPendapatan = 0;
  let totalItem = 0;

  // Looping: hitung total pendapatan dan total item
  for (let i = 0; i < transaksi.length; i++) {
    totalPendapatan += transaksi[i].total;
    for (let j = 0; j < transaksi[i].item.length; j++) {
      totalItem += transaksi[i].item[j].jumlah;
    }
  }

  // Rata-rata per transaksi (hindari pembagian 0)
  let rataRata = totalTransaksi > 0 ? totalPendapatan / totalTransaksi : 0;

  // DOM: tampilkan ke kartu ringkasan
  document.getElementById("ringTotalTransaksi").textContent = totalTransaksi;
  document.getElementById("ringTotalPendapatan").textContent = formatRupiah(totalPendapatan);
  document.getElementById("ringTotalItem").textContent = totalItem;
  document.getElementById("ringRataRata").textContent = formatRupiah(rataRata);
}

/*  2. Render tabel riwayat transaksi */
function renderTabelLaporan() {
  let transaksi = ambilTransaksi();
  let body = document.getElementById("bodyTabelLaporan");

  if (transaksi.length === 0) {
    body.innerHTML = '<tr><td colspan="8"><div class="empty-state"><div class="icon">Empty</div>Belum ada transaksi.</div></td></tr>';
    return;
  }

  // Urutkan dari yang terbaru
  let data = transaksi.slice().reverse();

  let html = "";
  // Looping: tampilkan setiap transaksi sebagai baris
  for (let i = 0; i < data.length; i++) {
    let t = data[i];

    // Buat ringkasan detail item
    let detail = "";
    for (let j = 0; j < t.item.length; j++) {
      let it = t.item[j];
      detail += it.nama + " (" + it.jumlah + "x" + it.satuan + ")";
      if (j < t.item.length - 1) detail += ", ";
    }

    html += "<tr>";
    html += "<td>" + (i + 1) + "</td>";
    html += "<td>" + t.id + "</td>";
    html += "<td>" + formatTanggal(t.waktu) + "</td>";
    html += "<td style='font-size:0.85rem;'>" + detail + "</td>";
    html += "<td>" + formatRupiah(t.total) + "</td>";
    html += "<td>" + formatRupiah(t.bayar) + "</td>";
    html += "<td>" + formatRupiah(t.kembalian) + "</td>";
    html += '<td><button class="btn btn-danger btn-sm" onclick="hapusTransaksi(\'' + t.id + '\')">Hapus</button></td>';
    html += "</tr>";
  }
  body.innerHTML = html;
}

/* ---------- 3. Hapus satu transaksi ---------- */
function hapusTransaksi(id) {
  let konfirmasi = confirm("Hapus transaksi " + id + "? Stok TIDAK akan dikembalikan.");
  if (!konfirmasi) return;

  let transaksi = ambilTransaksi();
  let baru = transaksi.filter(function (t) {
    return t.id !== id;
  });
  simpanTransaksi(baru);
  renderRingkasan();
  renderTabelLaporan();
  tampilkanPesan("pesanLaporan", "Transaksi dihapus.", "info");
}

/* ---------- 4. Hapus semua transaksi ---------- */
function hapusSemuaTransaksi() {
  let transaksi = ambilTransaksi();
  if (transaksi.length === 0) {
    tampilkanPesan("pesanLaporan", "Tidak ada transaksi untuk dihapus.", "info");
    return;
  }
  let konfirmasi = confirm("Hapus SEMUA riwayat transaksi? Stok TIDAK akan dikembalikan.");
  if (!konfirmasi) return;
  simpanTransaksi([]);
  renderRingkasan();
  renderTabelLaporan();
  tampilkanPesan("pesanLaporan", "Semua transaksi dihapus.", "info");
}

/* ---------- 5. Event Listener & jQuery ---------- */
document.addEventListener("DOMContentLoaded", function () {
  renderRingkasan();
  renderTabelLaporan();

  // Tombol hapus semua
  document.getElementById("btnHapusSemua").addEventListener("click", hapusSemuaTransaksi);

  // === jQuery: pencarian live + highlight baris yang cocok ===
  $("#cariLaporan").on("keyup", function () {
    let kata = $(this).val().toLowerCase();

    $("#bodyTabelLaporan tr").each(function () {
      // Ambil teks ID transaksi (kolom 1) & waktu (kolom 2)
      let teks = $(this).find("td").slice(0, 3).text().toLowerCase();
      if (teks.indexOf(kata) > -1) {
        $(this).show();
        // Highlight baris yang cocok
        $(this).css("background-color", "#d1fae5");
      } else {
        $(this).show();
        $(this).css("background-color", "");
      }
    });

    // Jika input kosong, hilangkan semua highlight
    if (kata === "") {
      $("#bodyTabelLaporan tr").css("background-color", "");
    }
  });
});
