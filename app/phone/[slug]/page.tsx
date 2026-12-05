import phones from "@/data/phones.json";
import type { Phone } from "@/lib/types";
import { formatPKR } from "@/lib/utils";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return phones.map((phone: Phone) => ({ slug: phone.slug }));
}

export default async function PhonePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const phone = (phones as Phone[]).find(p=>p.slug===slug);
  if (!phone) notFound();
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 min-h-screen">
      <nav className="mb-6 text-sm">
        <a href="/" className="text-blue-600 hover:underline">Home</a>
        <span className="text-slate-400 mx-1">&gt;</span>
        <a href="#" className="text-slate-600 hover:underline">{phone.brand}</a>
        <span className="text-slate-400 mx-1">&gt;</span>
        <span className="text-slate-600">{phone.name}</span>
      </nav>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="h-[500px] bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden relative">
          <img src={phone.imageUrl} alt={phone.name} className="w-full h-full object-cover" />
          {phone.isLatest && <span className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded text-sm font-semibold">Latest</span>}
          {phone.isFamous && <span className="absolute top-4 left-4 translate-x-[120px] bg-violet-600 text-white px-3 py-1 rounded text-sm font-semibold">Trending</span>}
        </div>
        <div>
          <div className="flex items-baseline gap-2 mb-1">
            <h1 className="text-3xl md:text-4xl font-bold">{phone.name}</h1>
            <span className="text-slate-400">{phone.brand}</span>
          </div>
          <div className="flex items-baseline gap-2 mb-4">
            <p className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400">{formatPKR(phone.pricePKR)}</p>
            {phone.oldPrice && <p className="text-lg line-through text-slate-400">{formatPKR(phone.oldPrice)}</p>}
            {phone.oldPrice && <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-bold">Save {Math.round((1 - phone.pricePKR / phone.oldPrice) * 100)}%</span>}
          </div>
          <p className="mt-4 text-lg font-bold text-slate-800 dark:text-slate-100 mb-6">Full Specifications</p>
          <table className="w-full mb-8">
            <tbody>
              {[["Display",phone.display],["Processor",phone.processor],["RAM Options",phone.ramOptions.join(", ")+" GB"],["Storage Options",phone.storageOptions.join(", ")+" GB"],["Camera",phone.camera],["Battery",phone.battery],["OS",phone.os],["Release Date",phone.releaseDate]].map(([k,v])=>(
                <tr key={k} className="border-b last:border-0">
                  <td className="py-3 font-medium text-slate-600 dark:text-slate-300">{k}</td>
                  <td className="py-3 text-right text-slate-800 dark:text-slate-100">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center gap-1 text-sm font-bold text-slate-800 dark:text-slate-100">
              <span className="flex h-3 w-3 items-center justify-center rounded-full bg-amber-100 text-amber-600 border border-amber-200">
                <span className="text-[10px]">★</span>
              </span>
              <span className="text-amber-600">{phone.rating}</span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">EMI: {formatPKR(Math.round(phone.pricePKR/12))}/month for 12 months</p>
          </div>
          <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-lg font-bold text-white hover:bg-blue-700 transition">
            Buy Now
          </button>
          <button className="flex w-full items-center justify-center gap-2 rounded-xl border px-6 py-4 text-lg font-bold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition">
            Add to Compare
          </button>
        </div>
      </div>
      <section className="mt-12">
        <h2 className="mb-6 text-2xl font-bold">Similar Phones</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
          {(phones as Phone[]).filter(p=>p.brand===phone.brand && p.id!==phone.id).slice(0,5).map(p=>
            <div key={p.id} className="group cursor-pointer rounded-xl border bg-white p-3 hover:border-blue-300 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-blue-600 transition">
              <div className="h-28 flex items-center justify-center bg-slate-50 dark:bg-slate-800 rounded-lg mb-2 overflow-hidden">
                <img src={p.imageUrl} alt={p.name} className="object-contain max-h-full max-w-full" />
              </div>
              <div className="flex items-baseline gap-1">
                <h4 className="text-sm font-bold line-clamp-1">{p.name}</h4>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">{p.brand}</p>
              <p className="mt-1 text-sm font-bold text-blue-600 dark:text-blue-400">{formatPKR(p.pricePKR)}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}