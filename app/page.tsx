import phones from "@/data/phones.json";
import type { Phone } from "@/lib/types";
import PhoneCard from "@/components/phone-card";
import Hero from "@/components/hero";

export default function Home() {
  const list = phones as Phone[];
  const latest = list.filter(p=>p.isLatest).slice(0,8);
  const famous = list.filter(p=>p.isFamous).slice(0,8);
  const under50 = list.filter(p=>p.pricePKR<=50000).sort((a,b)=>a.pricePKR-b.pricePKR).slice(0,8);
  const flagship = list.filter(p=>p.pricePKR>=200000).slice(0,8);
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 space-y-10">
      <Hero />
      <Section title="Latest Phones" phones={latest} />
      <Section title="Most Famous / Trending" phones={famous} />
      <Section title="Best Under 50k" phones={under50} />
      <Section title="Flagship Phones" phones={flagship} />
    </div>
  );
}

function Section({ title, phones }: { title: string; phones: Phone[] }) {
  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold">{title}</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {phones.map(p=><PhoneCard key={p.id} phone={p}/>)}
      </div>
    </section>
  );
}