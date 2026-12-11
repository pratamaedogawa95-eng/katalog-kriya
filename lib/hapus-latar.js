// Menghapus latar polos (putih/krem/abu seragam) dari foto produk, seluruhnya di browser.
// Cara kerja: warna latar diperkirakan dari tepi foto, lalu "banjir" warna dari tepi ke dalam
// dan semua piksel yang mirip latar dijadikan transparan. Hasil dipangkas rapat ke objeknya.

const TOLERANSI = 42; // jarak warna RGB maksimum yang dianggap latar

const jarak = (d, i, r, g, b) => Math.hypot(d[i] - r, d[i + 1] - g, d[i + 2] - b);

// Murni (tanpa DOM) supaya mudah diuji. Mengembalikan { data, w, h } baru, atau null bila tidak perlu/tidak aman.
export function hapusLatarPiksel(src, w, h, tol = TOLERANSI) {
  const d = new Uint8ClampedArray(src);
  const N = w * h;

  // 1. Sudah transparan? Biarkan apa adanya.
  let tepiTransparan = 0, tepiTotal = 0;
  const cekTepi = (x, y) => { tepiTotal++; if (d[(y * w + x) * 4 + 3] < 200) tepiTransparan++; };
  for (let x = 0; x < w; x++) { cekTepi(x, 0); cekTepi(x, h - 1); }
  for (let y = 0; y < h; y++) { cekTepi(0, y); cekTepi(w - 1, y); }
  if (tepiTransparan / tepiTotal > 0.5) return null;

  // 2. Perkirakan warna latar dari rata-rata piksel tepi.
  let r = 0, g = 0, b = 0;
  const tepi = [];
  for (let x = 0; x < w; x++) { tepi.push(x, (h - 1) * w + x); }
  for (let y = 1; y < h - 1; y++) { tepi.push(y * w, y * w + w - 1); }
  for (const p of tepi) { r += d[p * 4]; g += d[p * 4 + 1]; b += d[p * 4 + 2]; }
  r /= tepi.length; g /= tepi.length; b /= tepi.length;

  // 3. Latar harus cukup seragam; kalau tidak (mis. foto di ruangan), jangan diutak-atik.
  const mirip = tepi.filter((p) => jarak(d, p * 4, r, g, b) < tol).length;
  if (mirip / tepi.length < 0.75) return null;

  // 4. Banjir dari tepi.
  const buang = new Uint8Array(N);
  const antre = new Int32Array(N);
  let kepala = 0, ekor = 0;
  const coba = (p) => {
    if (buang[p] || jarak(d, p * 4, r, g, b) >= tol) return;
    buang[p] = 1; antre[ekor++] = p;
  };
  for (const p of tepi) coba(p);
  while (kepala < ekor) {
    const p = antre[kepala++], x = p % w, y = (p / w) | 0;
    if (x > 0) coba(p - 1);
    if (x < w - 1) coba(p + 1);
    if (y > 0) coba(p - w);
    if (y < h - 1) coba(p + w);
  }
  if (ekor / N > 0.97) return null; // hampir semuanya terhapus: kemungkinan salah deteksi

  // 5. Haluskan tepi objek yang bersebelahan dengan latar, lalu terapkan transparansi.
  for (let p = 0; p < N; p++) {
    const i = p * 4;
    if (buang[p]) { d[i + 3] = 0; continue; }
    const x = p % w, y = (p / w) | 0;
    const sebelah = (x > 0 && buang[p - 1]) || (x < w - 1 && buang[p + 1]) || (y > 0 && buang[p - w]) || (y < h - 1 && buang[p + w]);
    if (sebelah) {
      const j = jarak(d, i, r, g, b);
      d[i + 3] = Math.round(255 * Math.min(1, Math.max(0.35, j / (tol * 2.2))));
    }
  }

  // 6. Pangkas ke kotak terkecil yang memuat objek.
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (d[(y * w + x) * 4 + 3] > 0) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  if (x1 < 0) return null;
  const nw = x1 - x0 + 1, nh = y1 - y0 + 1;
  const out = new Uint8ClampedArray(nw * nh * 4);
  for (let y = 0; y < nh; y++) {
    const dari = ((y + y0) * w + x0) * 4;
    out.set(d.subarray(dari, dari + nw * 4), y * nw * 4);
  }
  return { data: out, w: nw, h: nh };
}

const cache = new Map();

// Sisi browser: muat gambar, olah di canvas, kembalikan URL gambar transparan (atau URL asli bila gagal/tidak perlu).
export function transparanDariUrl(url, maks = 640) {
  if (!url) return Promise.resolve(url);
  if (cache.has(url)) return cache.get(url);
  const p = new Promise((selesai) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const skala = Math.min(1, maks / Math.max(img.naturalWidth, img.naturalHeight));
        const w = Math.max(1, Math.round(img.naturalWidth * skala)), h = Math.max(1, Math.round(img.naturalHeight * skala));
        const c = document.createElement("canvas"); c.width = w; c.height = h;
        const ctx = c.getContext("2d", { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, w, h);
        const hasil = hapusLatarPiksel(ctx.getImageData(0, 0, w, h).data, w, h);
        if (!hasil) return selesai(url);
        c.width = hasil.w; c.height = hasil.h;
        ctx.putImageData(new ImageData(hasil.data, hasil.w, hasil.h), 0, 0);
        selesai(c.toDataURL("image/png"));
      } catch { selesai(url); } // mis. canvas "tainted" karena CORS
    };
    img.onerror = () => selesai(url);
    img.src = url;
  });
  cache.set(url, p);
  return p;
}
