// ============================================
// SCRIPT UTAMA
// File ini yang membaca menu-data.js dan config.js,
// menampilkan menu ke halaman, dan mengatur fitur
// "klik menu -> pilih jumlah -> masuk keranjang -> pesan via WhatsApp".
// Biasanya tidak perlu diedit.
// ============================================

let cart = []; // isinya: { nama, harga, qty, foto }
let itemSedangDilihat = null;
let qtyModal = 1;

function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

// ============================================
// BADGE PLATFORM ONLINE FOOD
// Bacanya dari config.platformLinks. Kalau link-nya kosong "",
// badge-nya otomatis tidak ditampilkan.
// ============================================
function renderBadgePlatform() {
  const wrap = document.getElementById("platform-badges");
  if (!wrap || !config.platformLinks) return;

  const iconBag = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>';

  const daftarPlatform = [
    { key: "gofood", label: "Pesan di GoFood" },
    { key: "grabfood", label: "Pesan di GrabFood" },
    { key: "shopeefood", label: "Pesan di ShopeeFood" },
  ];

  daftarPlatform.forEach(function (p) {
    const link = config.platformLinks[p.key];
    if (!link) return; // lewati kalau link belum diisi
    const a = document.createElement("a");
    a.href = link;
    a.target = "_blank";
    a.rel = "noopener";
    a.className = "platform-badge " + p.key;
    a.innerHTML = iconBag + p.label;
    wrap.appendChild(a);
  });
}

document.addEventListener("DOMContentLoaded", function () {

  // ---------- 1. Isi semua tombol/link WhatsApp umum (bukan keranjang) ----------
  document.querySelectorAll(".wa-link").forEach(function (el) {
    const pesan = el.dataset.pesan || ("Halo " + config.namaUsaha + ", saya mau pesan");
    el.href = "https://wa.me/" + config.nomorWA + "?text=" + encodeURIComponent(pesan);
  });

  // ---------- 2. Isi teks alamat, nomor, jam buka, nama usaha dari config ----------
  document.querySelectorAll(".teks-alamat").forEach(function (el) { el.textContent = config.alamat; });
  document.querySelectorAll(".teks-jam-buka").forEach(function (el) { el.textContent = config.jamBuka; });
  document.querySelectorAll(".teks-nomor").forEach(function (el) { el.textContent = config.nomorTampil; });
  document.querySelectorAll(".teks-nama-usaha").forEach(function (el) { el.textContent = config.namaUsaha; });

  // ---------- 2b. Render badge platform online food (GoFood/GrabFood/ShopeeFood) ----------
  renderBadgePlatform();

  // ---------- 2c. Render testimoni pelanggan ----------
  renderTestimoni();

  // ---------- 3. Render kategori nav + daftar menu dari menu-data.js ----------
  const navContainer = document.getElementById("kategori-nav");
  const menuContainer = document.getElementById("menu-container");

  const iconFoto = '<svg class="ph-icon" viewBox="0 0 24 24" fill="none" stroke="#1F3A2E" stroke-width="1.5"><path d="M12 3c-4 0-7 3-7 7 0 3 2 5 4 6v2a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-2c2-1 4-3 4-6 0-4-3-7-7-7Z"/><path d="M9 21h6"/></svg>';

  if (navContainer && menuContainer) {
    menuData.forEach(function (kategori, index) {
      const kategoriId = "kategori-" + index;

      const navBtn = document.createElement("button");
      navBtn.type = "button";
      navBtn.className = "kategori-pill";
      navBtn.textContent = kategori.nama;
      navBtn.addEventListener("click", function () {
        document.getElementById(kategoriId).scrollIntoView({ behavior: "smooth", block: "start" });
      });
      navContainer.appendChild(navBtn);

      const section = document.createElement("div");
      section.className = "menu-category";
      section.id = kategoriId;
      section.innerHTML = '<div class="cat-title"><h3>' + kategori.nama + '</h3><div class="rule"></div></div>';

      const grid = document.createElement("div");
      grid.className = "menu-grid";

      kategori.items.forEach(function (item) {
        const hargaFormatted = formatRupiah(item.harga);
        const fotoSrc = item.foto ? "images/menu/" + item.foto : "";

        const card = document.createElement("div");
        card.className = "menu-item";
        card.style.cursor = "pointer";
        card.innerHTML =
          '<div class="menu-photo">' + iconFoto +
          (fotoSrc ? '<img src="' + fotoSrc + '" alt="Foto ' + item.nama + '" onerror="this.remove()">' : '') +
          '</div>' +
          '<div class="row"><h4>' + item.nama + '</h4><span class="price">' + hargaFormatted + '</span></div>' +
          '<p>' + item.deskripsi + '</p>' +
          '<span class="order-link">Lihat &amp; pesan →</span>';

        card.addEventListener("click", function () {
          bukaModalItem(item);
        });

        grid.appendChild(card);
      });

      section.appendChild(grid);
      menuContainer.appendChild(section);
    });
  }

  const overlay = document.getElementById("modal-overlay");
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) tutupModal();
  });

  document.getElementById("cart-bar-btn").addEventListener("click", bukaModalKeranjang);
});

// ============================================
// MODAL DETAIL MENU (mirip tampilan saat klik 1 menu di GoFood)
// ============================================
function bukaModalItem(item) {
  itemSedangDilihat = item;
  qtyModal = 1;
  renderModalItem();
  document.getElementById("modal-overlay").classList.add("show");
}

function renderModalItem() {
  const item = itemSedangDilihat;
  const fotoSrc = item.foto ? "images/menu/" + item.foto : "";
  const iconFoto = '<svg class="ph-icon" viewBox="0 0 24 24" fill="none" stroke="#1F3A2E" stroke-width="1.5"><path d="M12 3c-4 0-7 3-7 7 0 3 2 5 4 6v2a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-2c2-1 4-3 4-6 0-4-3-7-7-7Z"/><path d="M9 21h6"/></svg>';

  const modalCard = document.getElementById("modal-card");
  modalCard.innerHTML =
    '<button class="modal-close" id="btn-tutup-modal" aria-label="Tutup">&#10005;</button>' +
    '<div class="modal-photo">' + iconFoto +
      (fotoSrc ? '<img src="' + fotoSrc + '" alt="Foto ' + item.nama + '" onerror="this.remove()">' : '') +
    '</div>' +
    '<div class="modal-body">' +
      '<h3>' + item.nama + '</h3>' +
      '<p class="modal-harga">' + formatRupiah(item.harga) + '</p>' +
      '<p class="modal-desc">' + item.deskripsi + '</p>' +
      '<div class="qty-stepper">' +
        '<button type="button" id="btn-qty-min">&minus;</button>' +
        '<span id="teks-qty">' + qtyModal + '</span>' +
        '<button type="button" id="btn-qty-plus">+</button>' +
      '</div>' +
      '<button class="btn btn-primary" id="btn-tambah-keranjang" style="width:100%; justify-content:center;">Tambah ke Pesanan</button>' +
    '</div>';

  document.getElementById("btn-tutup-modal").addEventListener("click", tutupModal);
  document.getElementById("btn-qty-min").addEventListener("click", function () {
    if (qtyModal > 1) { qtyModal--; document.getElementById("teks-qty").textContent = qtyModal; }
  });
  document.getElementById("btn-qty-plus").addEventListener("click", function () {
    qtyModal++;
    document.getElementById("teks-qty").textContent = qtyModal;
  });
  document.getElementById("btn-tambah-keranjang").addEventListener("click", function () {
    tambahKeKeranjang(item, qtyModal);
    tutupModal();
  });
}

// ============================================
// KERANJANG (disimpan sementara di memori, hilang kalau halaman di-refresh)
// ============================================
function tambahKeKeranjang(item, qty) {
  const sudahAda = cart.find(function (c) { return c.nama === item.nama; });
  if (sudahAda) {
    sudahAda.qty += qty;
  } else {
    cart.push({ nama: item.nama, harga: item.harga, qty: qty, foto: item.foto });
  }
  perbaruiCartBar();
}

function perbaruiCartBar() {
  const totalItem = cart.reduce(function (jumlah, c) { return jumlah + c.qty; }, 0);
  const totalHarga = cart.reduce(function (jumlah, c) { return jumlah + c.qty * c.harga; }, 0);

  const bar = document.getElementById("cart-bar");
  const fabWa = document.querySelector(".fab-wa");

  if (totalItem === 0) {
    bar.classList.remove("show");
    if (fabWa) fabWa.style.display = "";
    return;
  }
  bar.classList.add("show");
  if (fabWa) fabWa.style.display = "none";
  document.getElementById("cart-bar-text").textContent = totalItem + " item";
  document.getElementById("cart-bar-total").textContent = formatRupiah(totalHarga);
}

// ============================================
// MODAL RINGKASAN PESANAN (mirip "Pembelianmu" di GoFood)
// ============================================
function bukaModalKeranjang() {
  renderModalKeranjang();
  document.getElementById("modal-overlay").classList.add("show");
}

function renderModalKeranjang() {
  const modalCard = document.getElementById("modal-card");

  if (cart.length === 0) {
    modalCard.innerHTML =
      '<button class="modal-close" id="btn-tutup-modal" aria-label="Tutup">&#10005;</button>' +
      '<p class="cart-empty-msg">Belum ada pesanan. Yuk pilih menu dulu.</p>';
    document.getElementById("btn-tutup-modal").addEventListener("click", tutupModal);
    return;
  }

  let daftarHtml = "";
  cart.forEach(function (c, i) {
    daftarHtml +=
      '<div class="cart-row">' +
        '<div>' +
          '<div class="cart-row-name">' + c.nama + '</div>' +
          '<div class="cart-row-sub">' + formatRupiah(c.harga) + ' / porsi</div>' +
        '</div>' +
        '<div class="cart-row-qty">' +
          '<button type="button" data-aksi="min" data-index="' + i + '">&minus;</button>' +
          '<span>' + c.qty + '</span>' +
          '<button type="button" data-aksi="plus" data-index="' + i + '">+</button>' +
        '</div>' +
      '</div>';
  });

  const totalHarga = cart.reduce(function (jumlah, c) { return jumlah + c.qty * c.harga; }, 0);

  modalCard.innerHTML =
    '<button class="modal-close" id="btn-tutup-modal" aria-label="Tutup">&#10005;</button>' +
    '<div class="modal-body" style="padding-top:44px;"><h3>Pesananmu</h3></div>' +
    '<div class="cart-list">' + daftarHtml + '</div>' +
    '<div class="cart-total-row"><span>Total</span><span>' + formatRupiah(totalHarga) + '</span></div>' +
    '<div class="cart-modal-footer">' +
      '<button class="btn btn-primary" id="btn-checkout-wa" style="width:100%; justify-content:center;">Pesan via WhatsApp</button>' +
    '</div>';

  document.getElementById("btn-tutup-modal").addEventListener("click", tutupModal);

  modalCard.querySelectorAll("[data-aksi]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const i = parseInt(btn.dataset.index, 10);
      if (btn.dataset.aksi === "plus") {
        cart[i].qty++;
      } else {
        cart[i].qty--;
        if (cart[i].qty <= 0) cart.splice(i, 1);
      }
      perbaruiCartBar();
      renderModalKeranjang();
    });
  });

  document.getElementById("btn-checkout-wa").addEventListener("click", kirimPesananWA);
}

function kirimPesananWA() {
  let teks = "Halo " + config.namaUsaha + ", saya mau pesan:\n";
  cart.forEach(function (c) {
    teks += "- " + c.nama + " x" + c.qty + " (" + formatRupiah(c.harga * c.qty) + ")\n";
  });
  const totalHarga = cart.reduce(function (jumlah, c) { return jumlah + c.qty * c.harga; }, 0);
  teks += "Total: " + formatRupiah(totalHarga);

  const linkWA = "https://wa.me/" + config.nomorWA + "?text=" + encodeURIComponent(teks);
  window.open(linkWA, "_blank");
}

// ============================================
// TUTUP MODAL
// ============================================
function tutupModal() {
  document.getElementById("modal-overlay").classList.remove("show");
}

// ============================================
// TESTIMONI PELANGGAN
// Bacanya dari testimoni-data.js. Field "foto" boleh berisi
// 1 nama file (teks) atau beberapa nama file (array) -> otomatis
// jadi galeri kecil dengan tombol geser kiri/kanan.
// ============================================
function renderTestimoni() {
  const container = document.getElementById("testimoni-container");
  if (!container || typeof testimoniData === "undefined") return;

  const iconFoto = '<svg class="ph-icon" viewBox="0 0 24 24" fill="none" stroke="#1F3A2E" stroke-width="1.5"><path d="M12 3c-4 0-7 3-7 7 0 3 2 5 4 6v2a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-2c2-1 4-3 4-6 0-4-3-7-7-7Z"/><path d="M9 21h6"/></svg>';

  testimoniData.forEach(function (t) {
    // "foto" boleh string satu foto, atau array banyak foto -> diseragamkan jadi array
    const daftarFoto = Array.isArray(t.foto) ? t.foto.filter(Boolean) : (t.foto ? [t.foto] : []);
    let indexFotoAktif = 0;

    const bintang = "★".repeat(t.rating || 5) + "☆".repeat(5 - (t.rating || 5));

    const card = document.createElement("div");
    card.className = "testimoni-card";

    // --- kotak foto ---
    const photoBox = document.createElement("div");
    photoBox.className = "testimoni-photo";
    photoBox.innerHTML = iconFoto; // ikon fallback, ketutup foto kalau foto berhasil dimuat

    const imgEl = document.createElement("img");
    imgEl.alt = "Foto testimoni " + t.nama;
    imgEl.addEventListener("error", function () { imgEl.remove(); });
    photoBox.appendChild(imgEl);

    function tampilkanFoto(indexBaru) {
      indexFotoAktif = indexBaru;
      if (daftarFoto.length === 0) return;
      imgEl.src = "images/testimoni/" + daftarFoto[indexFotoAktif];
      photoBox.querySelectorAll(".foto-dot").forEach(function (dot, i) {
        dot.classList.toggle("active", i === indexFotoAktif);
      });
    }

    if (daftarFoto.length > 0) tampilkanFoto(0);

    // kalau foto lebih dari 1 -> tambahkan tombol geser & titik indikator
    if (daftarFoto.length > 1) {
      const btnPrev = document.createElement("button");
      btnPrev.type = "button";
      btnPrev.className = "foto-nav foto-prev";
      btnPrev.innerHTML = "&#8249;";
      btnPrev.setAttribute("aria-label", "Foto sebelumnya");
      btnPrev.addEventListener("click", function (e) {
        e.stopPropagation(); // supaya klik tombol geser tidak ikut membuka modal detail
        tampilkanFoto((indexFotoAktif - 1 + daftarFoto.length) % daftarFoto.length);
      });

      const btnNext = document.createElement("button");
      btnNext.type = "button";
      btnNext.className = "foto-nav foto-next";
      btnNext.innerHTML = "&#8250;";
      btnNext.setAttribute("aria-label", "Foto berikutnya");
      btnNext.addEventListener("click", function (e) {
        e.stopPropagation();
        tampilkanFoto((indexFotoAktif + 1) % daftarFoto.length);
      });

      const dotsWrap = document.createElement("div");
      dotsWrap.className = "foto-dots";
      daftarFoto.forEach(function (_, i) {
        const dot = document.createElement("span");
        dot.className = "foto-dot" + (i === 0 ? " active" : "");
        dotsWrap.appendChild(dot);
      });

      photoBox.appendChild(btnPrev);
      photoBox.appendChild(btnNext);
      photoBox.appendChild(dotsWrap);
    }

    // --- isi teks testimoni ---
    const body = document.createElement("div");
    body.className = "testimoni-body";
    body.innerHTML =
      '<div class="testimoni-stars">' + bintang + '</div>' +
      '<p class="testimoni-quote">&ldquo;' + t.teks + '&rdquo;</p>' +
      '<p class="testimoni-who"><span>' + t.nama + '</span> — ' + t.acara + '</p>' +
      '<span class="order-link">Lihat lengkap →</span>';

    card.appendChild(photoBox);
    card.appendChild(body);

    // klik kartu (di luar tombol geser foto) -> buka modal detail testimoni
    card.addEventListener("click", function () {
      bukaModalTestimoni(t, daftarFoto);
    });

    container.appendChild(card);
  });
}

// ============================================
// MODAL DETAIL TESTIMONI (lihat foto lebih besar + kutipan lengkap)
// ============================================
let testimoniSedangDilihat = null;
let fotoTestimoniSedangDilihat = [];
let indexModalFotoTestimoni = 0;

function bukaModalTestimoni(t, daftarFoto) {
  testimoniSedangDilihat = t;
  fotoTestimoniSedangDilihat = daftarFoto;
  indexModalFotoTestimoni = 0;
  renderModalTestimoni();
  document.getElementById("modal-overlay").classList.add("show");
}

function renderModalTestimoni() {
  const t = testimoniSedangDilihat;
  const daftarFoto = fotoTestimoniSedangDilihat;
  const iconFoto = '<svg class="ph-icon" viewBox="0 0 24 24" fill="none" stroke="#1F3A2E" stroke-width="1.5"><path d="M12 3c-4 0-7 3-7 7 0 3 2 5 4 6v2a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-2c2-1 4-3 4-6 0-4-3-7-7-7Z"/><path d="M9 21h6"/></svg>';
  const bintang = "★".repeat(t.rating || 5) + "☆".repeat(5 - (t.rating || 5));

  let fotoHtml = iconFoto;
  if (daftarFoto.length > 0) {
    fotoHtml += '<img src="images/testimoni/' + daftarFoto[indexModalFotoTestimoni] + '" alt="Foto testimoni ' + t.nama + '" onerror="this.remove()">';
  }
  if (daftarFoto.length > 1) {
    fotoHtml += '<button type="button" class="foto-nav foto-prev" id="modal-testi-prev">&#8249;</button>';
    fotoHtml += '<button type="button" class="foto-nav foto-next" id="modal-testi-next">&#8250;</button>';
    fotoHtml += '<div class="foto-dots">' + daftarFoto.map(function (_, i) {
      return '<span class="foto-dot' + (i === indexModalFotoTestimoni ? ' active' : '') + '"></span>';
    }).join('') + '</div>';
  }

  const modalCard = document.getElementById("modal-card");
  modalCard.innerHTML =
    '<button class="modal-close" id="btn-tutup-modal" aria-label="Tutup">&#10005;</button>' +
    '<div class="modal-photo">' + fotoHtml + '</div>' +
    '<div class="modal-body">' +
      '<div class="testimoni-stars" style="margin-bottom:12px;">' + bintang + '</div>' +
      '<p class="testimoni-quote" style="margin-bottom:16px;">&ldquo;' + t.teks + '&rdquo;</p>' +
      '<p class="testimoni-who" style="font-size:0.95rem;"><span>' + t.nama + '</span> — ' + t.acara + '</p>' +
    '</div>';

  document.getElementById("btn-tutup-modal").addEventListener("click", tutupModal);

  if (daftarFoto.length > 1) {
    document.getElementById("modal-testi-prev").addEventListener("click", function () {
      indexModalFotoTestimoni = (indexModalFotoTestimoni - 1 + daftarFoto.length) % daftarFoto.length;
      renderModalTestimoni();
    });
    document.getElementById("modal-testi-next").addEventListener("click", function () {
      indexModalFotoTestimoni = (indexModalFotoTestimoni + 1) % daftarFoto.length;
      renderModalTestimoni();
    });
  }
}
