"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, Moon, Sun, Menu } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [q, setQ] = useState("");
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur dark:bg-slate-900/80">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Link href="/" className="text-xl font-bold bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">PhonePrice.pk</Link>
        <div className="hidden md:flex flex-1 items-center rounded-full border px-4 py-2">
          <Search className="h-4 w-4 text-slate-400" />
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search phones..." className="ml-2 w-full bg-transparent outline-none" />
        </div>
        <button onClick={()=>setTheme(theme==="dark"?"light":"dark")} className="rounded-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800">
          {theme==="dark"?<Sun className="h-5 w-5"/>:<Moon className="h-5 w-5"/>}
        </button>
        <Link href="/compare" className="rounded-full bg-blue-600 px-4 py-2 text-sm text-white">Compare</Link>
      </div>
    </header>
  );
}