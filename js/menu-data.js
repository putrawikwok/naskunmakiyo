// ============================================
// DAFTAR MENU
// Ini satu-satunya file yang perlu diedit untuk urusan menu.
//
// STRUKTURNYA:
// menuData = [ kategori1, kategori2, ... ]
// setiap kategori punya:
//   nama  -> nama kategori (tampil sebagai judul di halaman)
//   items -> daftar menu di kategori itu
//
// setiap item punya:
//   nama       -> nama menu
//   harga      -> angka saja, tanpa titik/Rp (contoh: 15000)
//   deskripsi  -> kalimat singkat tentang menu itu
//   foto       -> nama file foto di folder images/menu/ (kosongkan "" kalau belum ada foto)
//
// CARA TAMBAH MENU BARU:
//   Copy salah satu blok { nama: ..., harga: ..., deskripsi: ..., foto: ... },
//   lalu paste di bawahnya (di dalam kategori yang sama), dan ganti isinya.
//
// CARA HAPUS MENU:
//   Hapus satu blok { ... } miliknya, termasuk tanda koma setelahnya.
//
// CARA TAMBAH KATEGORI BARU:
//   Copy satu blok { nama: "Nama Kategori", items: [ ... ] },
//   paste di bawah kategori terakhir, ganti nama kategori dan isi items-nya.
// ============================================

const menuData = [
  {
    nama: "Paket Nasi Kuning",
    items: [
      { nama: "Paket Nasi Kuning 1", harga: 20000, deskripsi: "Nasi Kuning, Bawang Goreng, Irisan Dadar, Tempe Orek, Mie Goreng, Perkedel, Timun, Sambal, Kerupuk", foto: "naskun-paket1.jpeg" },
      { nama: "Paket Nasi Kuning 2", harga: 23000, deskripsi: "Nasi Kuning, Bawang Goreng, Irisan Dadar Telor, Mie Goreng, Tempe Orek, Telor Balado, Timun, Sambal, Kerupuk", foto: "naskun-paket2.jpeg" },
      { nama: "Paket Nasi Kuning 3", harga: 25000, deskripsi: "Nasi Kuning, Bawang Goreng, Irisan Dadar Telor, Mie Goreng, Tempe Orek, Telor Balado, Perkedel, Sambal, Timun, Kerupuk", foto: "naskun-paket3.jpeg" },
      { nama: "Nasi Kuning + Ayam Bakar Bumbu Kecap", harga: 35000, deskripsi: "Ayam Bakar Bumbu Kecap, Nasi Kuning, Bawang Goreng, Lalapan, Sambal", foto: "naskun-ayam-bakar-kecap.jpg" },
      { nama: "Nasi Kuning + Ayam Bakar Bumbu Rujak", harga: 35000, deskripsi: "Ayam Bakar Bumbu Rujak, Nasi Kuning, Bawang Goreng, Lalapan, Sambal", foto: "naskun-ayambakarrujak.jpeg" },
      { nama: "Nasi Kuning + Ayam Goreng Original", harga: 35000, deskripsi: "Ayam Goreng Bumbu Original, Nasi Kuning, Bawang Goreng, Lalapan, Sambal", foto: "naskun-ayam-goreng-ori.jpg" },
      { nama: "Nasi Kuning Ayam Penyet/Geprek", harga: 35000, deskripsi: "Ayam Penyet/Geprek , Nasi Kuning, Bawang Goreng, Lalapan, Sambal", foto: "naskun-ayam-penyet.jpg" },
    ]
  },
  {
    nama: "Paket Ayam Nasi Putih",
    items: [
      { nama: "Nasi Putih + Ayam Bakar Kecap", harga: 34000, deskripsi: "Ayam Bakar Kecap, Nasi Putih, Sambal, Lalapan", foto: "nasput-ayam-bakar-kecap.jpg" },
      { nama: "Nasi Putih + Ayam Bakar Rujak", harga: 34000, deskripsi: "Ayam Bakar Rujak, Nasi Putih, Sambal, Lalapan", foto: "nasput-ayam-bakar-rujak.jpg" },
      { nama: "Nasi Putih + Ayam Goreng Original", harga: 34000, deskripsi: "Ayam Goreng, Taburan Serundewng, Nasi Putih, Sambal, Lalapan", foto: "nasput-ayam-goreng-ori.jpg" },
      { nama: "Nasi Putih + Ayam Penyet/Geprek", harga: 34000, deskripsi: "Ayam Penyet/Geprek, Nasi Putih, Sambal, Lalapan", foto: "nasput-ayam-penyet.jpg" },
    ]
  },
  {
    nama: "Aneka Ayam",
    items: [
      { nama: "Ayam Bakar Bumbu Kecap", harga: 28000, deskripsi: "Ayam Bakar, Bumbu Kecap, Lalapan, Sambal", foto: "ayam-bakar-kecap-new.jpg" },
      { nama: "Ayam Bakar Bumbu Rujak", harga: 28000, deskripsi: "Ayam bakar, bumbu rujak, lalapan, sambal", foto: "ayam-bakar-rujak-new.jpg" },
      { nama: "Ayam Goreng Original", harga: 28000, deskripsi: "Ayam Di Goreng Dengan Penuh Jiwa Raga Di Padu Dengan Taburan Serundeng Bersama Lalapan Segar Serta Sambal", foto: "ayam-goreng-ori-new.jpg" },
      { nama: "Ayam Goreng Penyet/Geprek", harga: 28000, deskripsi: "Ayam Yang Di Penyet/Geprek Dengan Penuh Ketulusan Di Dampingin Lalapan Segar Serta Sambal", foto: "" },
    ]
  },
  {
    // CONTOH KATEGORI - isinya masih placeholder, silakan diedit sesuai menu asli
    nama: "Aneka Nasi",
    items: [
      { nama: "Nasi Putih", harga: 10000, deskripsi: "Nasi putih hangat porsi biasa.", foto: "" },
      { nama: "Nasi Kuning", harga: 9000, deskripsi: "Nasi kuning gurih dengan taburan bawang goreng.", foto: "" },
    ]
  },
  {
    // CONTOH KATEGORI - isinya masih placeholder, silakan diedit sesuai menu asli
    nama: "Aneka Lauk",
    items: [
      { nama: "Tempe Orek", harga: 5000, deskripsi: "Tempe orek manis pedas, lauk pelengkap.", foto: "" },
      { nama: "Telur Balado", harga: 6000, deskripsi: "Telur dengan sambal balado.", foto: "" },
    ]
  },
  {
    // CONTOH KATEGORI - isinya masih placeholder, silakan diedit sesuai menu asli
    nama: "Aneka Minuman",
    items: [
      { nama: "Es Teh Manis", harga: 5000, deskripsi: "Teh manis dingin segar.", foto: "" },
      { nama: "Es Jeruk", harga: 6000, deskripsi: "Jeruk peras segar dengan es.", foto: "" },
    ]
  },
];
