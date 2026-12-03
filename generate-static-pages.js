const fs = require('fs');
const phones = JSON.parse(fs.readFileSync('data/phones.json', 'utf8'));

const pagesDir = 'app/phone';

const generatePage = (phone) => {
  const slug = phone.slug;
  const content = `
import phones from "@/data/phones.json";
import type { Phone } from "@/lib/types";
import { formatPKR } from "@/lib/utils";
import { notFound } from "next/navigation";

export default function PhonePage() {
  const phone = (phones as Phone[]).find(p=>p.slug==="${slug}");
  if (!phone) notFound();
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8">
        <img src={phone.imageUrl} alt={phone.name} className="w-full rounded-2xl" />
        <div>
          <h1 className="text-3xl font-bold">{phone.name}</h1>
          <p className="text-slate-500">{phone.brand}</p>
          <p className="mt-4 text-3xl font-bold text-blue-600">{formatPKR(phone.pricePKR)}</p>
          {phone.oldPrice && <p className="text-sm line-through text-slate-400">{formatPKR(phone.oldPrice)}</p>}
          <table className="mt-6 w-full text-sm">
            <tbody>
              {[["Display",phone.display],["Processor",phone.processor],["RAM",phone.ramOptions.join(", ")+" GB"],["Storage",phone.storageOptions.join(", ")+" GB"],["Camera",phone.camera],["Battery",phone.battery],["OS",phone.os]].map(([k,v])=>(
                <tr key={k} className="border-b"><td className="py-2 font-medium">{k}</td><td className="py-2">{v}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-sm">EMI: {formatPKR(Math.round(phone.pricePKR/12))}/month (12 months)</p>
        </div>
      </div>
    </div>
  );
}
  `;
  return content;
};

const pages = phones.map(generatePage);

pages.forEach((content, index) => {
  const slug = phones[index].slug;
  const filePath = `${pagesDir}/${slug}/page.tsx`;
  fs.mkdirSync(`app/phone/${slug}`, { recursive: true });
  fs.writeFileSync(filePath, content);
  console.log(`Generated: ${slug}`);
});

console.log('Static page generation complete');