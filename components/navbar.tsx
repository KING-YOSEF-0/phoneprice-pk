"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [q, setQ] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const debounce = setTimeout(async () => {
      if (q.length < 2) { setResults([]); return; }
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
        const data = await res.json();
        setResults(data.slice(0, 8));
      } finally {
        setLoading(false);
      }
    }, 300);
    return () => clearTimeout(debounce);
  }, [q]);

  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur dark:bg-slate-900/80">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Link href="/" className="text-xl font-bold bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">PhonePrice.sa</Link>
        <div className="hidden md:flex flex-1 items-center rounded-full border px-4 py-2 relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-2" />
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search phones..." className="ml-2 w-full bg-transparent outline-none pr-10" />
          {loading && <Search className="h-4 w-4 text-slate-400 absolute right-3 top-2 animate-spin" />}
        </div>
        <div className="md:hidden">
          <button onClick={()=>setTheme(theme==="dark"?"light":"dark")} className="rounded-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800">
            {theme==="dark"?<Sun className="h-5 w-5"/>:<Moon className="h-5 w-5"/>}
          </button>
          <Link href="/compare" className="rounded-full bg-blue-600 px-3 py-1.5 text-xs text-white ml-2">Compare</Link>
        </div>
        <button onClick={()=>setTheme(theme==="dark"?"light":"dark")} className="hidden md:flex rounded-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800">
          {theme==="dark"?<Sun className="h-5 w-5"/>:<Moon className="h-5 w-5"/>}
        </button>
        <Link href="/compare" className="hidden md:flex rounded-full bg-blue-600 px-4 py-2 text-sm text-white">Compare</Link>
      </div>
      {q.length>=2 && (
        <div className="mx-auto max-w-7xl absolute left-0 right-0 mt-0 z-40 bg-white border-t dark:bg-slate-900">
          <div className="max-w-7xl px-4 py-2 overflow-y-auto max-h-64">
            {results.length === 0 && !loading ? (
              <div className="px-4 py-2 text-sm text-slate-500">No results found</div>
            ) : results.map(r => (
              <Link key={r.id} href={`/phone/${r.slug}`} className="block px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm text-blue-600 dark:text-blue-400">
                {r.name} <span className="text-slate-400 text-xs ml-2">{r.brand}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}