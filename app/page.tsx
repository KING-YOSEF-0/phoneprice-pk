"use client";
import { useState, useEffect, useMemo } from "react";
import phonesData from "@/data/phones.json";
import type { Phone } from "@/lib/types";
import PhoneCard from "@/components/phone-card";
import Hero from "@/components/hero";
import { Search } from "lucide-react";

const allPhones = phonesData as Phone[];
const brands = [...new Set(allPhones.map(p => p.brand))].sort();

export default function Home() {
  const [q, setQ] = useState("");
  const [brand, setBrand] = useState("All");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(500000);
  const [ram, setRam] = useState(0);
  const [storage, setStorage] = useState(0);
  const [sort, setSort] = useState<"latest"|"priceAsc"|"priceDesc"|"popular">("latest");
  const [page, setPage] = useState(1);

  const PAGE_SIZE = 24;

  const filtered = useMemo(() => {
    let result = allPhones.filter(p => {
      const matchQ = p.name.toLowerCase().includes(q.toLowerCase()) || p.brand.toLowerCase().includes(q.toLowerCase());
      const matchBrand = brand === "All" || p.brand === brand;
      const matchPrice = p.pricePKR >= minPrice && p.pricePKR <= maxPrice;
      const matchRam = ram === 0 || p.ramOptions.includes(ram);
      const matchStorage = storage === 0 || p.storageOptions.includes(storage);
      return matchQ && matchBrand && matchPrice && matchRam && matchStorage;
    });
    if (sort === "latest") result.sort((a,b) => new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime());
    else if (sort === "priceAsc") result.sort((a,b) => a.pricePKR - b.pricePKR);
    else if (sort === "priceDesc") result.sort((a,b) => b.pricePKR - a.pricePKR);
    else result.sort((a,b) => (b.rating||0) - (a.rating||0) || new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime());
    return result;
  }, [q, brand, minPrice, maxPrice, ram, storage, sort]);

  const latest = useMemo(() => allPhones.filter(p=>p.isLatest).slice(0,8), []);
  const famous = useMemo(() => allPhones.filter(p=>p.isFamous).slice(0,8), []);
  const under50 = useMemo(() => allPhones.filter(p=>p.pricePKR<=50000).sort((a,b)=>a.pricePKR-b.pricePKR).slice(0,8), []);
  const flagship = useMemo(() => allPhones.filter(p=>p.pricePKR>=200000).slice(0,8), []);

  useEffect(() => setPage(1), [q, brand, minPrice, maxPrice, ram, storage, sort]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const currentPageItems = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 space-y-10 min-h-screen">
      <Hero />

      {/* Search Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-center gap-2">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            value={q}
            onChange={e=>setQ(e.target.value)}
            placeholder="Search phones by name or brand..."
            className="w-full bg-transparent outline-none text-sm"
          />
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex gap-3 flex-wrap mb-2">
        <button
          onClick={()=>setBrand("All")}
          className={`px-3 py-1.5 rounded-full text-sm border ${brand==="All"?"bg-blue-600 text-white border-blue-600":"border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"}`}
        >All Brands</button>
        {brands.map(b => (
          <button key={b} onClick={()=>setBrand(b)} className={`px-3 py-1.5 rounded-full text-sm border ${brand===b?"bg-blue-600 text-white border-blue-600":"border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"}`}>{b}</button>
        ))}
        <button onClick={()=>{setMinPrice(0);setMaxPrice(50000);}} className="px-3 py-1.5 rounded-full text-sm border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">Under 50k</button>
        <button onClick={()=>{setMinPrice(50000);setMaxPrice(100000);}} className="px-3 py-1.5 rounded-full text-sm border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">50k-100k</button>
        <button onClick={()=>setRam(8)} className="px-3 py-1.5 rounded-full text-sm border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">8GB+ RAM</button>
        <button onClick={()=>setStorage(256)} className="px-3 py-1.5 rounded-full text-sm border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">256GB+</button>
      </div>

      {/* Sort & Price Range */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center justify-between mb-2 text-xs font-medium text-slate-500 uppercase">
            <span>Price Range</span>
          </div>
          <div className="flex items-center gap-2">
            <input type="number" value={minPrice} onChange={e=>setMinPrice(parseInt(e.target.value)||0)} className="w-16 p-1 text-sm border rounded" />
            <span className="text-xs text-slate-400">-</span>
            <input type="number" value={maxPrice} onChange={e=>setMaxPrice(parseInt(e.target.value)||500000)} className="w-16 p-1 text-sm border rounded" />
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center justify-between mb-2 text-xs font-medium text-slate-500 uppercase">
            <span>Sort By</span>
          </div>
          <select value={sort} onChange={e=>setSort(e.target.value as any)} className="w-full bg-transparent text-sm outline-none">
            <option value="latest">Latest</option>
            <option value="priceAsc">Price Low to High</option>
            <option value="priceDesc">Price High to Low</option>
            <option value="popular">Most Popular</option>
          </select>
        </div>
      </div>

      {/* RAM / Storage chips */}
      <div className="flex gap-3 mb-6">
        {[4,6,8,12].map(r => (
          <button key={r} onClick={()=>setRam(r)} className={`px-3 py-1.5 rounded-full text-sm border ${ram===r?"bg-blue-600 text-white border-blue-600":"border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"}`}>{r}GB</button>
        ))}
        {[64,128,256,512].map(s => (
          <button key={s} onClick={()=>setStorage(s)} className={`px-3 py-1.5 rounded-full text-sm border ${storage===s?"bg-violet-600 text-white border-violet-600":"border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"}`}>{s}GB</button>
        ))}
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">All Phones ({filtered.length})</h2>
      </div>

      {/* Phone Grid */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {currentPageItems.map(p=><PhoneCard key={p.id} phone={p} />)}
      </div>

      {/* Pagination */}
      {filtered.length > PAGE_SIZE && (
        <div className="flex items-center justify-center gap-2 mt-8">
          <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1} className={`px-4 py-2 rounded-lg border ${page===1?"text-slate-400 border-slate-200 dark:border-slate-700 dark:text-slate-600":"bg-blue-600 text-white border-blue-600"}`}>Prev</button>
          <span className="px-2 text-sm text-slate-500 dark:text-slate-400">Page {page} of {totalPages}</span>
          <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page>=totalPages} className={`px-4 py-2 rounded-lg border ${page>=totalPages?"text-slate-400 border-slate-200 dark:border-slate-700 dark:text-slate-600":"bg-blue-600 text-white border-blue-600"}`}>Next</button>
        </div>
      )}

      {/* Featured Sections */}
      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-bold">Featured</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {latest.map(p=><PhoneCard key={p.id} phone={p} />)}
        </div>
      </section>
      <section className="mt-8">
        <h2 className="mb-4 text-2xl font-bold">Most Famous / Trending</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {famous.map(p=>(<PhoneCard key={p.id} phone={p} />))}
        </div>
      </section>
      <section className="mt-8">
        <h2 className="mb-4 text-2xl font-bold">Best Under 50k</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {under50.map(p=>(<PhoneCard key={p.id} phone={p} />))}
        </div>
      </section>
      <section className="mt-8 mb-12">
        <h2 className="mb-4 text-2xl font-bold">Flagship Phones</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {flagship.map(p=>(<PhoneCard key={p.id} phone={p} />))}
        </div>
      </section>
    </div>
  );
}