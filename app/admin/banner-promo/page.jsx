import { FormBanner } from "../../../components/FormAdmin";
import { ambilToko } from "../../../lib/toko-server";

export const dynamic = "force-dynamic";

export default async function BannerPromoAdmin() {
  const { promo } = await ambilToko(); // nilai efektif (database atau bawaan) sebagai isian awal
  return <main className="mx-auto flex max-w-5xl justify-center px-5 py-12"><FormBanner awal={promo} /></main>;
}
