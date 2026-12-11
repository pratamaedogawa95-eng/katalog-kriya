// Ikon garis sederhana untuk panel admin (gaya garis 1.8, mengikuti warna teks sekitarnya).
const IKON = {
  dashboard: ['<rect x="3" y="3" width="7" height="9" rx="1"/>', '<rect x="14" y="3" width="7" height="5" rx="1"/>', '<rect x="14" y="12" width="7" height="9" rx="1"/>', '<rect x="3" y="16" width="7" height="5" rx="1"/>'],
  produk: ["M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z", "M12 22V12", "m3.3 7 8.7 5 8.7-5", "m7.5 4.27 9 5.15"],
  stok: ["m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z", "m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65", "m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"],
  kategori: ["M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z", "M7.5 7.5h.01"],
  ruangan: ['<rect x="3" y="3" width="18" height="18" rx="2"/>', '<circle cx="9" cy="9" r="2"/>', "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"],
  ulasan: ["M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"],
  pengaturan: ["M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"],
  akun: ["M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", '<circle cx="12" cy="7" r="4"/>'],
  log: ['<rect x="8" y="2" width="8" height="4" rx="1"/>', "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2", "M9 12h6M9 16h6"],
  kunci: ["m21 2-9.6 9.6", '<circle cx="7.5" cy="15.5" r="5.5"/>', "m15.5 7.5 3 3L22 7l-3-3"],
  keluar: ["M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", "m16 17 5-5-5-5", "M21 12H9"],
  toko: ["m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7", "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8", "M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4", "M2 7h20"],
  banner: ["m3 11 18-5v12L3 14v-3z", "M11.6 16.8a3 3 0 1 1-5.8-1.6"],
  kamera: ["M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z", '<circle cx="12" cy="13" r="3"/>'],
  tambah: ["M5 12h14M12 5v14"],
  peringatan: ["m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3", "M12 9v4", "M12 17h.01"],
};

export default function Ikon({ n, className = "size-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {(IKON[n] || []).map((d, i) => (d.startsWith("<") ? <g key={i} dangerouslySetInnerHTML={{ __html: d }} /> : <path key={i} d={d} />))}
    </svg>
  );
}
