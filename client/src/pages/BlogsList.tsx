import { Link } from "react-router-dom";

interface BlogPreview {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
}

const blogPosts: BlogPreview[] = [
  {
    slug: "how-to-style-denim-jackets",
    title: "How to Style Denim Jackets This Season",
    excerpt: "From casual weekends to layered evening looks — here's how to wear denim right.",
    image: "https://placehold.co/400x250?text=Denim+Styling",
  },
  {
    slug: "footwear-guide-every-occasion",
    title: "A Complete Footwear Guide for Every Occasion",
    excerpt: "Formal, casual, or athletic — find the right shoe for every part of your week.",
    image: "https://placehold.co/400x250?text=Footwear+Guide",
  },
  {
    slug: "building-a-capsule-wardrobe",
    title: "Building a Capsule Wardrobe on a Budget",
    excerpt: "Fewer pieces, more outfits — a practical approach to smarter dressing.",
    image: "https://placehold.co/400x250?text=Capsule+Wardrobe",
  },
  {
    slug: "accessorizing-101",
    title: "Accessorizing 101: Small Details, Big Impact",
    excerpt: "Watches, belts, and bags — the finishing touches that elevate any outfit.",
    image: "https://placehold.co/400x250?text=Accessorizing",
  },
  {
    slug: "summer-fabric-guide",
    title: "The Ultimate Summer Fabric Guide",
    excerpt: "Stay cool without compromising on style — our picks for breathable fabrics.",
    image: "https://placehold.co/400x250?text=Summer+Fabrics",
  },
  {
    slug: "sneaker-care-tips",
    title: "5 Sneaker Care Tips to Make Them Last Longer",
    excerpt: "Simple habits that keep your favorite sneakers looking fresh for longer.",
    image: "https://placehold.co/400x250?text=Sneaker+Care",
  },
];

export default function BlogsList() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-brand-dark mb-6">Blogs</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <Link
            key={post.slug}
            to={`/blogs/${post.slug}`}
            className="block border rounded-lg overflow-hidden hover:shadow-md transition-shadow"
          >
            <img src={post.image} alt={post.title} className="w-full aspect-[16/10] object-cover" />
            <div className="p-4">
              <h3 className="font-semibold text-brand-dark mb-2">{post.title}</h3>
              <p className="text-sm text-gray-600 line-clamp-2">{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}