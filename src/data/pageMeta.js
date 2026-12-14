// Meta titles and descriptions from the On-Page SEO sheet.
// Used by the page itself (useMeta) and by scripts/prerender.js, which puts them
// in the initial HTML so search engines see them without running JavaScript.
// Where the sheet said "Already Optimized", the page's existing text is kept.
// useMeta always prefers the entry here for the current page, so this file wins
// over any title/description written in a page or its data file.

export const pageMeta = {
  "/": {
    title: "Open Yard Storage & Logistics in Sharjah, UAE | OSS FZC",
    description: "Rent warehouse space in Hamriyah Free Zone with flexible sizes, free zone benefits, port access, and 24/7 security. Check space availability with us now.",
  },
  "/about/founder": {
    title: "Leadership Message & Vision for Logistics UAE | OSS",
    description: "Since 2006, OSS FZC has grown from open land storage to full UAE logistics, guided by one promise: Value for Time. Read the founder’s message today.",
  },
  // Not in the sheet's meta tab; added because PageSpeed flagged "no meta description".
  "/contact-us": {
    title: "Contact OSS FZC | Logistics & Storage in Sharjah, UAE",
    description: "Contact OSS FZC in Hamriyah Free Zone, Sharjah for open yard storage, warehousing, freight forwarding and customs clearance. Call +971 50 9322 335.",
  },
  "/services/freight-forwarding-management": {
    title: "Freight Forwarding Management UAE | OSS FZC",
    description: "Fixed dispatch schedules, accurate customs paperwork, and full shipment visibility. Freight forwarding management from Sharjah by OSS. Get a quote now.",
  },
  "/services/freight-logistics-services": {
    title: "Freight & Logistics Services in UAE | OSS FZC",
    description: "Freight and logistics services from Sharjah covering sea, air and road freight, warehousing and customs. Simplify your UAE supply chain with OSS FZC.",
  },
  "/services/hamriyah-port-sharjah": {
    title: "Storage at Hamriyah Port Sharjah | OSS FZC",
    description: "Secure open yard and warehouse storage next to Hamriyah Port, Sharjah. Fast port-to-yard transfers, flexible terms and 24/7 security. Get a quote today!",
  },
  "/services/logistic-truck-company-sharjah": {
    title: "Logistics Truck Company in Sharjah | OSS FZC",
    description: "Openyard Storage FZC is a trusted logistic truck company in Sharjah for reliable truck transport, warehousing, and cargo movement. Get your quote today!",
  },
  "/services/shipping-companies-sharjah": {
    title: "Ship Management Company in Sharjah | OSS FZC",
    description: "Fast spares clearance, reliable vessel supply, and smooth crew logistics at Hamriyah Port. Ship management support in Sharjah by OSS FZC. Enquire today!",
  },
  "/services/transport-logistic-service-sharjah": {
    title: "Transport & Logistics Service in Sharjah | OSS FZC",
    description: "From pickup to delivery, OSS FZC moves your cargo across Sharjah, Dubai and the UAE with trucking, container haulage and storage. Get a quote today!",
  },
  "/services/medical-equipment-healthcare-storage": {
    title: "Medical Equipment Storage in Dubai, UAE | OSS FZC",
    description: "Secure, compliant medical equipment & healthcare storage in Dubai, UAE. Smart shelving, inventory tracking & expert support. Get a free quote today!",
  },
  "/services/warehouse-storage-space-for-rent": {
    title: "Warehouse Storage Space for Rent in Dubai | OSS FZC",
    description: "Rent flexible warehouse storage space in Dubai, UAE with racking, temperature control, 24/7 security & month-to-month terms. Get a free quote today!",
  },
  "/locations/storage-facility-in-abu-dhabi": {
    title: "Storage Facility in Abu Dhabi, UAE | OSS FZC",
    description: "Secure open yard & industrial storage in Abu Dhabi for equipment, containers & cargo, with logistics support to Dubai and across the UAE. Get a quote!",
  },
  "/open-yard-storage-facility": {
    title: "Open Yard Storage for Rent in Dubai, UAE | OSS FZC",
    description: "Rent secure open yard storage near Dubai, UAE for containers, vehicles, steel & heavy equipment. Flexible terms, easy truck access. Get a free quote!",
  },
  "/services/container-freight-logistics": {
    title: "Container Freight Logistics in Dubai, UAE | OSS FZC",
    description: "One partner for container freight in Dubai, UAE: sea & air cargo, storage, customs & inland haulage. Fewer handoffs, fewer delays. Get a free quote!",
  },
  "/locations/cargo-service-to-dubai": {
    title: "Reliable Cargo Service to Dubai, UAE | OSS FZC",
    description: "Ship cargo to Dubai, UAE with OSS FZC. Freight handling, documentation, secure storage & real-time tracking for smooth delivery. Request a quote today!",
  },
  "/blogs/how-to-choose-shipping-cargo-services-in-dubai-a-guide-to-logistics-management-in-the-uae": {
    title: "How to Choose Shipping Cargo Services in Dubai, UAE",
    description: "Choosing shipping cargo services in Dubai? Learn what to check on costs, transit times, customs & tracking to manage logistics in the UAE with ease.",
  },
  "/blogs/how-to-prepare-international-shipments-a-guide-to-cargo-freight-forwarders": {
    title: "How to Prepare International Shipments from Dubai",
    description: "Shipping overseas from Dubai, UAE? Our guide covers packing, documents, customs & working with cargo freight forwarders to avoid delays and extra costs.",
  },
  "/services/storage-space-rent-dubai": {
    title: "Storage Space for Rent in Dubai, UAE | OSS FZC",
    description: "Rent secure, scalable storage space in Dubai, UAE. 24/7 monitoring, flexible terms & logistics support, so you only pay for what you use. Get a quote!",
  },
  "/services/freight-shipping-service": {
    title: "Freight Shipping Services in Dubai, UAE | OSS FZC",
    description: "Sea & air freight shipping from Dubai, UAE with export documents, customs clearance, warehousing & global cargo tracking. Get your free quote today!",
  },
  "/blogs/international-logistics-and-transport-how-to-choose-the-right-shipping-forwarder": {
    title: "How to Choose the Right Shipping Forwarder in Dubai",
    description: "International logistics from Dubai, UAE made simple. Learn how to compare shipping forwarders on services, rates, network & reliability before you book.",
  },
  "/services/international-shipping-air": {
    title: "International Air Freight from Dubai, UAE | OSS FZC",
    description: "Air freight from Dubai, UAE with door-to-door pickup, customs clearance & live tracking. Ship urgent and high-value cargo worldwide. Book now!",
  },
  "/industries/medical": {
    title: "Medical Equipment Logistics in Dubai, UAE | OSS FZC",
    description: "Safe, on-time medical equipment logistics in Dubai, UAE. Controlled storage, secure freight & customs support for healthcare suppliers. Get a quote!",
  },
};
