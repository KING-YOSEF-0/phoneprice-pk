import Link from "next/link";
import Image from "next/image";
import type { Phone } from "@/lib/types";
import { formatPKR } from "@/lib/utils";

export default function PhoneCard({ phone }: { phone: Phone }) {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:bg-slate-900">
      <Link href={`/phone/${phone.slug}`}>
        <Image src={phone.imageUrl} alt={phone.name} width={200} height={250} className="mx-auto h-40 w-auto object-contain" />
        <h3 className="mt-2 font-semibold line-clamp-1">{phone.name}</h3>
        <p className="text-xs text-slate-500">{phone.brand}</p>
        <p className="mt-1 text-lg font-bold text-blue-600">{formatPKR(phone.pricePKR)}</p>
        <div className="mt-2 flex gap-1 flex-wrap">
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs dark:bg-slate-800">{phone.ramOptions[phone.ramOptions.length-1]}GB</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs dark:bg-slate-800">{phone.storageOptions[phone.storageOptions.length-1]}GB</span>
        </div>
        <div className="mt-1 text-xs text-amber-500">★ {phone.rating}</div>
      </Link>
    </div>
  );
}