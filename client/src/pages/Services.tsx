const services = [
  {
    title: "Delivery to Your Doorstep",
    description:
      "We bring your order straight to your home — no need to step out, no waiting in lines. Every package is packed carefully and delivered right to your door.",
    icon: "🚚",
  },
  {
    title: "Fastest Delivery",
    description:
      "Our streamlined logistics network ensures your order reaches you in record time, so you can start wearing your new favorites sooner.",
    icon: "⚡",
  },
  {
    title: "A1 Cloth Quality",
    description:
      "Every product goes through strict quality checks — premium fabrics, durable stitching, and consistent sizing you can trust every single time.",
    icon: "✅",
  },
];

export default function Services() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-brand-dark mb-10 text-center">
        Our Services
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service) => (
          <div
            key={service.title}
            className="border border-gray-100 rounded-lg p-6 text-center hover:shadow-md transition-shadow"
          >
            <div className="text-4xl mb-4">{service.icon}</div>
            <h3 className="text-lg font-bold text-brand-dark mb-2">
              {service.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}