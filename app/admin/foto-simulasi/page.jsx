import Link from "next/link";
import Foto from "../../../components/Foto";
import PilihUntuk from "../../../components/PilihUntuk";
import { FormFotoSimulasi, TombolHapus } from "../../../components/FormAdmin";
import { dbSesi } from "../../../lib/supabase/sesi";
import { hapusRuangan } from "../actions";

export const dynamic = "force-dynamic";

export default async function FotoSimulasi() {
  const sb = await dbSesi();
  const { data, error } = await sb.from("ruangan").select("id, nama, jenis, foto_url, untuk, tanda(id)").order("id");
  const daftar = data || [];
  const pakai = (r) => r.untuk ?? "keduanya";
  const nSim = daftar.filter((r) => pakai(r) !== "display").length;
  return (
    <main className="mx-auto max-w-5xl px-5 py-10">
      <h1 className="font-display text-3xl font-bold">Foto simulasi</h1>
      <p className="mt-2 max-w-2xl text-sm text-redam">Atur foto yang muncul sebagai <b>ruangan contoh</b> di halaman Simulasi. Tiap foto punya tag <b>Dipakai di</b>: <i>Simulasi saja</i> tidak muncul di Ruang display, <i>Display saja</i> tidak ikut jadi ruangan contoh. Tombol “atau pakai ruangan contoh” memilih satu foto secara acak dari yang bertag simulasi ({nSim} foto saat ini).</p>
      {error && <p className="mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-800">Foto gagal dimuat. Muat ulang halaman.</p>}
      <div className="mt-6"><FormFotoSimulasi /></div>
      <h2 className="mt-10 font-display text-xl font-bold">Semua foto ruangan</h2>
      {daftar.length === 0 ? <p className="panel mt-3 p-8 text-center text-redam">Belum ada foto. Tambahkan lewat formulir di atas.</p> : (
        <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {daftar.map((r) => (
            <li key={r.id} className="panel flex flex-col overflow-hidden">
              <Foto src={r.foto_url} alt={r.nama} className="aspect-[8/5] w-full" />
              <div className="flex flex-1 flex-col gap-3 p-4">
                <div>
                  <p className="font-semibold">{r.nama}</p>
                  <p className="text-sm text-redam">{r.jenis === "outdoor" ? "Outdoor" : "Indoor"}{r.tanda?.length ? ` · ${r.tanda.length} tanda (+)` : ""}</p>
                </div>
                <PilihUntuk id={r.id} nilai={pakai(r)} />
                <div className="mt-auto flex items-center justify-between gap-2">
                  {pakai(r) !== "simulasi" ? <Link href="/admin/ruangan" className="text-sm font-medium text-brand hover:underline">Atur tanda (+)</Link> : <span />}
                  <TombolHapus aksi={hapusRuangan} id={r.id} nama={r.nama} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
