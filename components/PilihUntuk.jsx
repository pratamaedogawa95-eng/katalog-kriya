"use client";
import { useRef } from "react";
import { ubahUntukRuangan } from "../app/admin/actions";

export const LABEL_UNTUK = { simulasi: "Simulasi saja", keduanya: "Display & simulasi", display: "Display saja" };

// Tag penggunaan foto: langsung tersimpan begitu pilihannya diganti.
export default function PilihUntuk({ id, nilai }) {
  const f = useRef(null);
  return (
    <form ref={f} action={ubahUntukRuangan}>
      <input type="hidden" name="id" value={id} />
      <select name="untuk" defaultValue={nilai} onChange={() => f.current?.requestSubmit()} aria-label="Foto ini dipakai di" className="input">
        {Object.entries(LABEL_UNTUK).map(([k, n]) => <option key={k} value={k}>{n}</option>)}
      </select>
    </form>
  );
}
