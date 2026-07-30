import { Link, NavLink } from "react-router-dom";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "Services", to: "/services" },
  { label: "Gallery", to: "/gallery" },
  { label: "Blogs", to: "/blogs" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="text-xl font-bold tracking-wide">
          YOURBRAND
        </Link>

        <nav className="hidden md:flex gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `hover:text-brand-accent transition-colors ${
                  isActive ? "text-brand-accent" : "text-white"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-sm">
          <button className="hover:text-brand-accent">Account</button>
          <button className="hover:text-brand-accent">Wishlist</button>
          <button className="hover:text-brand-accent">Cart (0)</button>
        </div>
      </div>
    </header>
  );
}