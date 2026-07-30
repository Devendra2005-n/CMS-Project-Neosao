export default function AboutUs() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-brand-dark mb-6">About Us</h1>

      <div className="space-y-6 text-gray-600 leading-relaxed">
        <p>
          YOURBRAND was founded with a simple idea: fashion should be accessible,
          durable, and effortless to shop for. What started as a small collection
          of everyday essentials has grown into a full range of clothing,
          footwear, and accessories designed for how people actually live and
          dress — at work, on weekends, and everywhere in between.
        </p>

        <h2 className="text-xl font-semibold text-brand-dark pt-2">Our Story</h2>
        <p>
          We started this brand because we were tired of choosing between style
          and quality. Too many "affordable" clothes wore out after a few washes,
          and too many "premium" brands charged a price that didn't match the
          product. YOURBRAND set out to close that gap — offering thoughtfully
          made clothing at honest prices.
        </p>

        <h2 className="text-xl font-semibold text-brand-dark pt-2">What We Stand For</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>
            <span className="font-medium text-gray-800">Quality first</span> —
            every fabric and stitch is checked before it reaches you.
          </li>
          <li>
            <span className="font-medium text-gray-800">Fair pricing</span> — no
            inflated markups, just honest value for honest craftsmanship.
          </li>
          <li>
            <span className="font-medium text-gray-800">Everyday versatility</span>{" "}
            — pieces designed to move seamlessly from casual to formal settings.
          </li>
          <li>
            <span className="font-medium text-gray-800">Customer-first service</span>{" "}
            — fast delivery, easy returns, and support that actually listens.
          </li>
        </ul>

        <h2 className="text-xl font-semibold text-brand-dark pt-2">Our Collections</h2>
        <p>
          From breathable everyday topwear to durable footwear and finishing
          accessories, every collection is curated to work together — so building
          a complete outfit is simple, not stressful. We work with trusted
          manufacturing partners to keep quality consistent across every piece we
          release.
        </p>

        <h2 className="text-xl font-semibold text-brand-dark pt-2">Looking Ahead</h2>
        <p>
          We're just getting started. As YOURBRAND grows, we're committed to
          expanding our range thoughtfully — always prioritizing quality,
          comfort, and value over chasing trends. Thank you for being part of
          that journey with us.
        </p>
      </div>
    </div>
  );
}