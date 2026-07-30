import { Link } from "react-router-dom";

export default function BlogsList() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-brand-dark mb-6">Blogs</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/blogs/sample-post" className="block border rounded-lg overflow-hidden hover:shadow-md">
          <img src="https://placehold.co/400x250?text=Blog" className="w-full" />
          <div className="p-4">
            <h3 className="font-semibold">Sample Blog Post</h3>
          </div>
        </Link>
      </div>
    </div>
  );
}