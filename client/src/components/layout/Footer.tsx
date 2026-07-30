import { Link } from "react-router-dom";

const footerColumns = [
  {
    title: "Who We Are",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Contact Us", to: "/contact" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Terms & Conditions", to: "/terms-and-conditions" },
      { label: "Privacy Policy", to: "/privacy-policy" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Products", to: "/products" },
      { label: "Services", to: "/services" },
      { label: "Gallery", to: "/gallery" },
      { label: "Blogs", to: "/blogs" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-lg font-bold mb-3">YOURBRAND</h3>
          <p className="text-sm text-gray-300">
            Quality fashion essentials, curated for everyday style.
          </p>
        </div>

        {footerColumns.map((col) => (
          <div key={col.title}>
            <h4 className="font-semibold mb-3">{col.title}</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              {col.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-brand-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10 text-center text-xs text-gray-400 py-4">
        © {new Date().getFullYear()} YOURBRAND. All Rights Reserved.
      </div>
    </footer>
  );
}