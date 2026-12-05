export default function Footer() {
  const brands = [
    "Samsung", "Apple", "Xiaomi", "Vivo", "Oppo", "Realme",
    "Infinix", "Tecno", "OnePlus", "Google Pixel", "Huawei",
  ];
  return (
    <footer className="border-t py-12 bg-slate-50 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div>
            <h3 className="text-lg font-bold mb-4">Brands</h3>
            <ul className="space-y-2">
              {brands.map(b => (
                <li key={b} className="text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">Latest Phones</li>
              <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">Best Under 50k</li>
              <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">Flagship Phones</li>
              <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">Most Popular</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>About Us</li>
              <li>Contact</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Disclaimer</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Prices shown are indicative and may vary by region and retailer. Please verify with local stores before purchase.
            </p>
          </div>
        </div>
        <div className="border-t pt-8 text-center text-sm text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} PhonePrice.sa — Saudi Arabia's Trusted Phone Price Comparison Site.
        </div>
      </div>
    </footer>
  );
}