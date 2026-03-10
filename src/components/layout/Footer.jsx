import { Github } from "lucide-react";

const footerColumns = [
  { title: "Links", items: ["Home", "Shop", "Services", "Price", "FAQs"] },
  { title: "Categories", items: ["Men", "Women", "Children", "Winter"] },
  { title: "Shop", items: ["Outlet", "Hot", "Customers", "Reviews"] },
];

export default function Footer() {
  return (
    <footer className="px-4 pb-4 sm:px-6 lg:px-8">
      <div className="container-shell border-t border-[#1F1F1F] bg-black px-12 py-16 text-white">
        <div className="grid grid-cols-3 gap-12">
          {footerColumns.map((column) => (
            <div key={column.title} className="items-start text-left">
              <h3 className="text-left text-sm font-semibold uppercase tracking-widest text-white">
                {column.title}
              </h3>
              <ul className="mt-5 space-y-3 text-left text-sm text-[#888888]">
                {column.items.map((item) => (
                  <li key={item} className="transition hover:text-white">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 flex items-center justify-between border-t border-[#1F1F1F] pt-6 text-sm text-white/65">
          <p>Copyright 2026 Elza. All rights reserved.</p>
          <a href="https://github.com/prawesh-12" className="inline-flex items-center text-white transition hover:text-white/75">
            <Github size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
