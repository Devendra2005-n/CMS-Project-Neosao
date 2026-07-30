import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { products } from "../data/mockData";
import ProductCard from "../components/product/ProductCard";
import FilterSidebar from "../components/product/FilterSidebar";
import EmptyState from "../components/common/EmptyState";

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(initialCategory);

  const filtered = useMemo(() => {
    if (!selectedCategory) return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const handleSelect = (slug: string | null) => {
    setSelectedCategory(slug);
    setSearchParams(slug ? { category: slug } : {});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
      <FilterSidebar selectedCategory={selectedCategory} onSelectCategory={handleSelect} />

      <div className="flex-1">
        <h1 className="text-2xl font-bold text-brand-dark mb-6">
          {selectedCategory ? selectedCategory : "All Products"}{" "}
          <span className="text-sm font-normal text-gray-500">({filtered.length} items)</span>
        </h1>

        {filtered.length === 0 ? (
          <EmptyState message="No products found in this category yet." />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}