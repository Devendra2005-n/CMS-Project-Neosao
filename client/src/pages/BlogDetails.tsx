import { useParams } from "react-router-dom";

export default function BlogDetails() {
  const { slug } = useParams();
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-brand-dark mb-6">Blog: {slug}</h1>
      <p className="text-gray-600">Full blog content will render here from the CMS.</p>
    </div>
  );
}