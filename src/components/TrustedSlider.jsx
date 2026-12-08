const logos = [
  "/logos/amazon.png",
  "/logos/Google.png",
  "/logos/instagram.png",
  "/logos/linkedin.png",
  "/logos/metallb.png",
  "/logos/microsoft.png",
  "/logos/pay.png",
];

export default function TrustedSlider({
  title = "Trusted by Leaders Across Industries",
  description,
}) {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-[1400px] px-6">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-6xl text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-gray-900 md:text-3xl lg:whitespace-nowrap">
            {title}
          </h2>
          {description && (
            <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-gray-500">
              {description}
            </p>
          )}
        </div>

        {/* Continuously scrolling logos. Pure CSS (see .logo-marquee in index.css),
            so this section needs no slider JavaScript: 2 / 3 / 4 / 6 logos in view
            by screen width, 40px apart, one logo every 4 seconds. The list is
            repeated once so the loop has no gap. */}
        <div className="logo-marquee overflow-hidden">
          <div className="logo-marquee-track">
            {[...logos, ...logos].map((logo, index) => (
              <div key={index} className="logo-marquee-item" aria-hidden={index >= logos.length || undefined}>
                <div className="flex items-center justify-center h-20">
                  <img loading="lazy" decoding="async"
                    src={logo}
                    alt="brand logo"
                    className="h-10 object-contain opacity-80 hover:opacity-100 transition"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
