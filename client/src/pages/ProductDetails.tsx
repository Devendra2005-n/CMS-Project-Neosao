import { useParams, Link } from "react-router-dom";
import { products } from "../data/mockData";

export default function ProductDetails() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-500 mb-4">Product not found.</p>
        <Link to="/products" className="text-brand-accent font-semibold">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-2 gap-10">
      <img src={product.image} alt={product.name} className="w-full rounded-lg" />

      <div>
        <p className="text-sm font-bold text-gray-500 uppercase">{product.brand}</p>
        <h1 className="text-2xl font-bold text-brand-dark mb-3">{product.name}</h1>

        <div className="flex items-center gap-3 mb-4">
          <span className="text-xl font-bold">₹{product.price.toLocaleString()}</span>
          {product.mrp && (
            <span className="text-gray-400 line-through">₹{product.mrp.toLocaleString()}</span>
          )}
          {product.discountPercent && (
            <span className="text-brand-accent font-semibold">{product.discountPercent}% off</span>
          )}
        </div>

        <p className="text-gray-600 mb-6">{product.description}</p>

        {product.details && (
          <>
            <h3 className="font-semibold mb-2">Product Details</h3>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1 mb-6">
              {product.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </>
        )}

        <button className="bg-brand-accent text-white px-8 py-3 rounded-md font-semibold hover:bg-brand-accentDark transition-colors">
          Add to Cart
        </button>
      </div>
    </div>
  );
}