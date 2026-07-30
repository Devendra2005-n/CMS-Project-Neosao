export default function ContactUs() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-brand-dark mb-6">Contact Us</h1>
      <form className="space-y-4 max-w-md">
        <input className="w-full border rounded-md px-4 py-2" placeholder="Your Name" />
        <input className="w-full border rounded-md px-4 py-2" placeholder="Your Email" />
        <textarea className="w-full border rounded-md px-4 py-2" rows={4} placeholder="Message" />
        <button className="bg-brand-accent text-white px-6 py-2 rounded-md font-semibold">
          Send Message
        </button>
      </form>
    </div>
  );
}