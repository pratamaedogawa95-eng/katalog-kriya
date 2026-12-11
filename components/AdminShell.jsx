"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Ikon from "./IkonAdmin";
import TombolTema from "./TombolTema";
import { keluar } from "../app/admin/actions";

// Tata letak panel admin: bilah atas + menu samping + isi halaman. Warna dan gaya tetap memakai tema toko.
const MENU = [
  { judul: "Toko", item: [
    { href: "/admin", nama: "Dashboard & Produk", ikon: "dashboard", cocok: (p) => p === "/admin" || p.startsWith("/admin/produk") || p.startsWith("/admin/impor") },
    { href: "/admin/kategori", nama: "Kategori", ikon: "kategori" },
    { href: "/admin/ruangan", nama: "Ruangan & tanda", ikon: "ruangan" },
    { href: "/admin/foto-simulasi", nama: "Foto simulasi", ikon: "kamera" },
    { href: "/admin/ulasan", nama: "Ulasan", ikon: "ulasan" },
  ] },
  { judul: "Pengaturan", item: [
    { href: "/admin/pengaturan", nama: "Pengaturan toko", ikon: "pengaturan" },
    { href: "/admin/banner-promo", nama: "Banner promo", ikon: "banner" },
  ] },
  { judul: "Akses & audit", item: [
    { href: "/admin/akun", nama: "Akun", ikon: "akun" },
    { href: "/admin/log", nama: "Log aktivitas", ikon: "log" },
    { href: "/admin/password", nama: "Ganti password", ikon: "kunci" },
  ] },
];

const dasar = "flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium whitespace-nowrap transition-colors";

export default function AdminShell({ nama, children }) {
  const path = usePathname() || "";
  if (path.startsWith("/admin/login")) return children; // halaman masuk tanpa menu

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-garis bg-kertas/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-lg bg-teak font-display text-sm font-bold text-kuningan">K&amp;K</span>
            <span className="font-display text-lg font-bold">{nama}</span>
            <span className="rounded-md bg-brand/10 px-2 py-0.5 text-xs font-semibold text-brand">Admin</span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/" className="btn-garis px-3 py-1.5"><Ikon n="toko" className="size-4" /><span className="hidden sm:inline">Lihat toko</span></Link>
            <TombolTema />
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <nav aria-label="Menu admin" className="panel flex gap-1 overflow-x-auto p-3 lg:sticky lg:top-24 lg:flex-col lg:self-start lg:overflow-visible">
          {MENU.map((g) => (
            <div key={g.judul} className="contents lg:mt-3 lg:block lg:first:mt-0">
              <p className="hidden px-3 pb-1.5 pt-1 text-xs font-semibold uppercase tracking-wider text-redam lg:block">{g.judul}</p>
              <ul className="contents lg:block lg:space-y-1">
                {g.item.map((m) => {
                  const aktif = m.cocok ? m.cocok(path) : path.startsWith(m.href);
                  return (
                    <li key={m.href} className="contents lg:block">
                      <Link href={m.href} aria-current={aktif ? "page" : undefined} className={`${dasar} ${aktif ? "bg-brand/10 font-semibold text-brand" : "text-tinta hover:bg-stone-100"}`}>
                        <Ikon n={m.ikon} className="size-5 shrink-0" />{m.nama}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <form action={keluar} className="contents lg:mt-1 lg:block">
            <button className={`${dasar} w-full cursor-pointer text-tinta hover:bg-stone-100`}><Ikon n="keluar" className="size-5 shrink-0" />Keluar</button>
          </form>
        </nav>
        {/* Halaman admin sudah membawa <main> sendiri; lebar & jarak luarnya diatur ulang oleh tata letak ini. */}
        <div className="min-w-0 [&>main]:mx-0 [&>main]:max-w-none [&>main]:px-0 [&>main]:py-2">{children}</div>
      </div>
    </>
  );
}
