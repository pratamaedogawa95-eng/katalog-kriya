"use client";
import { useEffect, useState } from "react";
import { transparanDariUrl } from "../lib/hapus-latar";

// Gambar produk di kanvas simulasi: latar polos dihapus otomatis, bayangan mengikuti bentuk objek.
export default function ProdukSimulasi({ src, alt, className = "", style, ...rest }) {
  const [url, setUrl] = useState(null);
  useEffect(() => {
    let batal = false;
    setUrl(null);
    transparanDariUrl(src).then((u) => { if (!batal) setUrl(u); });
    return () => { batal = true; };
  }, [src]);
  // Selama diproses, tetap tampil (samar) supaya tidak ada ruang kosong yang melompat.
  return (
    <img
      src={url || src}
      alt={alt}
      draggable={false}
      style={{ ...style, filter: "drop-shadow(0 10px 12px rgba(0,0,0,.35))", opacity: url ? 1 : 0.4 }}
      className={`absolute h-auto -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none ${className}`}
      {...rest}
    />
  );
}
