"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Star, Heart } from "lucide-react";
import type { Phone } from "@/lib/types";

export default function PhoneCard({ phone }: { phone: Phone }) {
  const formatPKR = (n: number) => "Rs. " + n.toLocaleString("en-PK");
  const [fav, setFav] = useState<boolean>(false);

  useEffect(() => {
    const list: number[] = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFav(list.includes(phone.id));
  }, [phone.id]);

  function toggle(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    const list: number[] = JSON.parse(localStorage.getItem("favorites") || "[]");
    const next = list.includes(phone.id) ? list.filter(id => id !== phone.id) : [...list, phone.id];
    localStorage.setItem("favorites", JSON.stringify(next));
    setFav(next.includes(phone.id));
    window.dispatchEvent(new Event("favorites-changed"));
  }

  return (
    <div className="group rounded-2xl border bg-white p-4 shadow-sm card-hover dark:border-slate-700 dark:bg-slate-900">
      <Link href={`/phone/${phone.slug}`} className="block">
        <div className="relative mb-2 flex h-40 items-center justify-center bg-slate-50 dark:bg-slate-800 rounded-xl overflow-hidden">
          <Image src={phone.imageUrl} alt={phone.name} width={200} height={250} className="object-contain max-h-full max-w-full" />
          {phone.oldPrice && (
            <span className="absolute top-2 left-2 rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-bold text-white">
              -{Math.round((1 - phone.pricePKR / phone.oldPrice) * 100)}%
            </span>
          )}
        </div>
        <h3 className="mt-2 line-clamp-1 font-semibold">{phone.name}</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">{phone.brand}</p>
        <div className="mt-1 flex items-baseline gap-2">
          <p className="text-lg font-bold text-blue-600 dark:text-blue-400">{formatPKR(phone.pricePKR)}</p>
          {phone.oldPrice && <p className="text-xs line-through text-slate-400">{formatPKR(phone.oldPrice)}</p>}
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs dark:bg-slate-800">{Math.max(...phone.ramOptions)}GB RAM</span>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs dark:bg-slate-800">{Math.max(...phone.storageOptions)}GB</span>
        </div>
        <div className="mt-1 flex items-center gap-1 text-xs">
          <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
          <span className="text-amber-500">{phone.rating}</span>
          <span className="text-slate-400">({phone.releaseDate.slice(0, 7)})</span>
        </div>
      </Link>
      <button
        onClick={toggle}
        aria-label="Add to favorites"
        className="mt-2 flex w-full items-center justify-center gap-1 rounded-full border py-1.5 text-xs hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
      >
        <Heart className={`h-3.5 w-3.5 ${fav ? "fill-red-500 text-red-500" : "text-slate-400"}`} />
        {fav ? "Saved" : "Save"}
      </button>
    </div>
  );
}