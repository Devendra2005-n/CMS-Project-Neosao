import { Link } from "react-router-dom";
import { Product } from "../../types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to={`/products/${product.slug}`}
      className="group block border border-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
    >
      <div className="relative aspect-[3/4] bg-gray-50 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.tags?.map((tag) => (
          <span
            key={tag}
            className="absolute top-2 left-2 bg-brand-dark text-white text-[10px] font-bold px-2 py-1 rounded"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="p-3">
        <p className="text-xs font-bold text-gray-800">{product.brand}</p>
        <p className="text-sm text-gray-600 line-clamp-2 mb-1">{product.name}</p>
        <div className="flex items-center gap-2">
          <span className="font-bold text-sm">₹{product.price.toLocaleString()}</span>
          {product.mrp && (
            <span className="text-xs text-gray-400 line-through">
              ₹{product.mrp.toLocaleString()}
            </span>
          )}
          {product.discountPercent && (
            <span className="text-xs text-brand-accent font-semibold">
              {product.discountPercent}% off
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}