// JavaScript mengatur perilaku: apa yang terjadi saat tombol ditekan.

// Variabel ini menyimpan jumlah produksi saat ini.
let jumlah = 0;

// EKSPERIMEN 7:
// Ubah target 40 menjadi 10. Bar akan penuh lebih cepat.
const target = 40;

// Ambil elemen dari index.html berdasarkan id-nya.
const elemenJumlah = document.getElementById("jumlah");
const elemenStatus = document.getElementById("status");
const elemenBar = document.getElementById("bar");
const tombolTambah = document.getElementById("tambah");
const tombolReset = document.getElementById("reset");

function tampilkan() {
  elemenJumlah.textContent = jumlah;

  const persen = Math.min((jumlah / target) * 100, 100);
  elemenBar.style.width = persen + "%";

  if (jumlah >= target) {
    elemenStatus.textContent = "Target tercapai. Kerja bagus!";
  } else {
    elemenStatus.textContent =
      "Target hari ini: " + target + " loyang. Kurang " + (target - jumlah) + " lagi.";
  }
}

tombolTambah.addEventListener("click", function () {
  // EKSPERIMEN 8:
  // Hapus baris jumlah++ ini. Tombol masih bisa ditekan,
  // tetapi angka tidak akan bertambah.
  jumlah++;

  tampilkan();
});

tombolReset.addEventListener("click", function () {
  jumlah = 0;
  tampilkan();
});

// Tampilkan keadaan awal saat aplikasi dibuka.
tampilkan();
