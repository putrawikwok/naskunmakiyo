// ============================================
// DAFTAR TESTIMONI
// Sama seperti menu-data.js, ini satu-satunya file yang perlu
// diedit untuk urusan testimoni pelanggan.
//
// STRUKTURNYA - setiap testimoni punya:
//   nama    -> nama pelanggan (boleh nama panggilan/inisial kalau mau)
//   acara   -> acara/keperluan waktu pesan (contoh: "Syukuran Keluarga", "Arisan RT")
//   teks    -> kutipan testimoninya
//   foto    -> foto acara/makanan waktu itu. Bisa diisi dengan 2 cara:
//                1) SATU foto saja:      foto: "acara-sri.jpg"
//                2) LEBIH DARI SATU foto: foto: ["acara-sri-1.jpg", "acara-sri-2.jpg"]
//              Kalau lebih dari 1 foto, otomatis muncul tombol geser kiri/kanan.
//              Kosongkan foto: "" kalau belum ada foto sama sekali.
//   rating  -> angka 1-5 (jumlah bintang)
//
// CARA TAMBAH TESTIMONI BARU:
//   Copy salah satu blok { nama: ..., acara: ..., teks: ..., foto: ..., rating: ... },
//   paste di bawahnya, lalu ganti isinya.
//
// CARA HAPUS TESTIMONI:
//   Hapus satu bloknya, termasuk tanda koma setelahnya.
// ============================================

const testimoniData = [
  // CONTOH - silakan ganti dengan testimoni asli dari pelanggan
  {
    nama: "Mama Omen",
    acara: "MPLS SMPN 19 DEPOK",
    teks: "Nasi kuningnya enak, porsinya ngenyangin cocok buat sarapan anak-anak",
    foto: ["mpls-smpn19.jpeg", "naskun-mpls.jpeg"], // contoh kalau ada 2 foto: ["syukuran-sri-1.jpg", "syukuran-sri-2.jpg"]
    rating: 5,
  },
  {
    nama: "Bu Ettin",
    acara: "Rapat  SMAN 12 DEPOK",
    teks: "Pesan buat 100 orang, semua kebagian dan nggak ada sisa. Rasanya konsisten enak dari dulu.",
    foto: ["testimoni-rapat-1.jpg", "testimoni-rapat-2.png"],
    rating: 5,
  },
  {
    nama: "Mba Dewi",
    acara: "Arisan Keluarga",
    teks: "Bumbu rujaknya juara, pedas manisnya pas. Pengantarannya juga tepat waktu.",
    foto: "testimoni-bumbu-rujak.jpg",
    rating: 5,
  },
];
