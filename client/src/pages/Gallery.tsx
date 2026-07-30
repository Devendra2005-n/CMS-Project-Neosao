export default function Gallery() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-brand-dark mb-6">Gallery</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <img key={i} src={`https://placehold.co/300x300?text=Gallery+${i}`} className="rounded-lg" />
        ))}
      </div>
    </div>
  );
}