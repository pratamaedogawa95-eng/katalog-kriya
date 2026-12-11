import AdminShell from "../../components/AdminShell";
import { ambilToko } from "../../lib/toko-server";

export const metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }) {
  const toko = await ambilToko();
  return <AdminShell nama={toko.nama}>{children}</AdminShell>;
}
