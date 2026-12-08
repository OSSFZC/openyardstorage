// LocalBusiness schema from the On-Page SEO sheet ("Schema" tab).
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "OSS FZC Logistics",
  description:
    "OSS FZC Logistics is a logistics, warehousing and freight forwarding company based in Hamriyah Free Zone, Sharjah, UAE. The company provides open yard storage, industrial warehousing, cargo handling, freight forwarding, customs clearance, heavy equipment transportation and integrated logistics solutions for the oil and gas, construction, manufacturing and trading industries.",
  knowsAbout: [
    "Open Yard Storage",
    "Industrial Storage Solutions",
    "Warehousing Services",
    "Freight Forwarding",
    "Sea Freight",
    "Air Freight",
    "Land Freight",
    "Customs Clearance",
    "Import and Export Logistics",
    "Cargo Handling",
    "Heavy Equipment Transportation",
    "Heavy Lift Logistics",
    "Oil and Gas Logistics",
    "Construction Equipment Storage",
    "Project Logistics",
    "Break Bulk Cargo Handling",
    "Rig Movement Logistics",
    "Supply Chain Management",
    "Industrial Logistics",
    "Distribution Services",
  ],
  image: "https://www.openyardstorage.com/logos/oss-logo.png",
  "@id": "https://www.openyardstorage.com/",
  url: "https://www.openyardstorage.com/",
  telephone: "+971 50 9322 335",
  priceRange: "AED",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Hamriya Free Zone",
    addressLocality: "Sharjah",
    postalCode: "42163",
    addressCountry: "AE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.446161,
    longitude: 55.553548,
  },
  sameAs: [
    "https://www.facebook.com/ossfzchamriyah/",
    "https://www.linkedin.com/company/oss-fzc/",
  ],
};

// Only rendered on the Home and Contact Us pages.
export const localBusinessSchemas = {
  "/": localBusinessSchema,
  "/contact-us": localBusinessSchema,
};
