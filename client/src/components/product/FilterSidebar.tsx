import { categories } from "../../data/mockData";

interface Props {
  selectedCategory: string | null;
  onSelectCategory: (slug: string | null) => void;
}

export default function FilterSidebar({ selectedCategory, onSelectCategory }: Props) {
  return (
    <aside className="w-full md:w-56 shrink-0">
      <h3 className="font-bold text-brand-dark mb-3">Category</h3>
      <ul className="space-y-2 text-sm">
        <li>
          <button
            onClick={() => onSelectCategory(null)}
            className={`hover:text-brand-accent ${!selectedCategory ? "text-brand-accent font-semibold" : "text-gray-700"}`}
          >
            All
          </button>
        </li>
        {categories.map((cat) => (
          <li key={cat.id}>
            <button
              onClick={() => onSelectCategory(cat.slug)}
              className={`hover:text-brand-accent ${
                selectedCategory === cat.slug ? "text-brand-accent font-semibold" : "text-gray-700"
              }`}
            >
              {cat.name}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}