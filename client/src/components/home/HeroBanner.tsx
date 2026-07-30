import { Link } from "react-router-dom";

export default function HeroBanner() {
  return (
    <section className="bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-bold text-brand-dark mb-4">
            New Season. New Style.
          </h1>
          <p className="text-gray-600 mb-6 max-w-md">
            Discover curated fashion essentials for every occasion — from everyday
            casuals to statement pieces.
          </p>
          <Link
            to="/products"
            className="inline-block bg-brand-accent text-white px-6 py-3 rounded-md font-semibold hover:bg-brand-accentDark transition-colors"
          >
            Shop Now
          </Link>
        </div>
        <div className="flex-1">
          <img
            src="https://placehold.co/600x400?text=Hero+Banner"
            alt="Hero banner"
            className="rounded-lg w-full"
          />
        </div>
      </div>
    </section>
  );
}