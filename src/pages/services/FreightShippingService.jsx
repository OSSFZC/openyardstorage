import InnerHero from "../../components/InnerHero";
import TrustedSlider from "../../components/TrustedSlider";
import ChallengeSection from "../../components/ChallengeSection";
import FeatureSection from "../../components/FeatureSection";
import ServiceGridSection from "../../components/ServiceGridSection";
import StatsSection from "../../components/StatsSection";
import DualInfoSection from "../../components/DualInfoSection";
import FAQSection from "../../components/FAQSection";
import CTASection from "../../components/CTASection";
import CardsFeatures from "../../components/CardsFeatures";
import LeftalignedCards from "../../components/LeftalignedCards";
import FreeZoneFeatureSection from "../../components/FreeZoneFeatureSection";
import { FiTruck, FiShield, FiTrendingUp, FiDollarSign } from "react-icons/fi";

import useMeta from "../../hooks/useMeta";

export default function FreightShippingService() {
  useMeta(
    "International Freight Shipping Service | Openyard Storage FZC",
    "Reliable freight shipping service with sea and air freight, export documentation, customs clearance, warehousing, and global cargo tracking.",
  );

  return (
    <>
      {/* HERO */}
      <InnerHero
        eyebrow="International Sea and Air Freight from Sharjah"
        subtitle="Our freight shipping service moves export and import cargo between Sharjah and overseas markets by sea and air, with booking, documentation, port handling and shipment updates managed by one team."
        title="Freight Shipping Service Connecting Sharjah to Global Trade Routes"
        buttonText="Request a Freight Shipping Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/sea.webp"
        backgroundImageAlt="Freight Shipping Service by Open Yard Storage FZC"
      />

      <TrustedSlider
        title="Chosen by Exporters and Importers Moving Goods Overseas"
        description="Clients include trading companies sending stock to several countries, manufacturers supplying overseas buyers, and import-export businesses routing goods through UAE ports and free zones."
      />

      {/* PROBLEM SECTION */}
      <ChallengeSection
        // subtitle="Facing Shipping Challenges Head-On"
        title="Where an International Freight Shipping Service Often Falls Short"
        description="Moving cargo out of the UAE tends to go wrong in four places."
        // description2="Traditional solutions often fall short, leaving you in a constant scramble to manage unexpected situations. Imagine consistently meeting deadlines, ensuring regulatory compliance without headaches, and maintaining a seamless flow in your logistics operations."
        rightTitle="Problem Statement"
        rightBg="#C5F7FF"
        cards={[
          {
            icon: FiTrendingUp,
            title: "Bookings Rebuilt for Every Order",
            text: "Without a regular shipping partner, each consignment means finding space, comparing sailings and accepting whatever arrival date is left.",
          },
          {
            icon: FiShield,
            title: "Paperwork That Differs by Destination",
            text: "Commercial invoices, packing lists and bills of lading must match exactly, and each importing country checks them in its own way.",
          },
          {
            icon: FiDollarSign,
            title: "Too Many Hands on One Shipment",
            text: "When pickup, port handling and destination delivery are split between unconnected agents, information gets lost and the risk to cargo rises.",
          },
          {
            icon: FiTruck,
            title: "Little News After Departure",
            text: "Once the vessel or flight leaves, shippers often wait without clear updates, which makes it hard to plan for arrival.",
          },
        ]}
      />

      {/* SOLUTIONS */}
      <FeatureSection
        // eyebrow="Your Pathway to Streamlined Shipping Excellence"
        title="How We Run Each Freight Shipment"
        description="What changes when your shipping runs through OSS"
        features={[
          {
            image: "/icons/timely-Delivery.png",
            title: "Repeatable Routes",
            description:
              "Regular shippers to the same markets work from an agreed routing plan instead of starting over for each order.",
          },
          {
            image: "/images/services/offer.webp",
            title: "Documents Checked Before Departure",
            description:
              "Shipping documents are prepared and checked as part of the booking, so mismatches are caught in Sharjah rather than at the destination port.",
          },
          {
            image: "/images/industries/product-testing.webp",
            title: "One Team from Pickup to Port",
            description:
              "The same coordinators follow the shipment from collection or storage through to loading, rather than handing it between unrelated agents.",
          },
          {
            image: "/icons/Real-time.png",
            title: "Status Updates in Transit",
            description:
              "Shippers can follow progress from departure in the UAE to arrival at the destination port.",
          },
        ]}
      />

      <LeftalignedCards
        eyebrow="Behind the Service "
        title="A Freight Shipping Service Planned Around the Destination"
        subtitle="Sending cargo abroad is different from moving it within the UAE: each importing country has its own clearance rules, documents and handling practices, and many shipments pass through more than one leg. OSS plans the freight shipping service around those destination requirements from the start, choosing sea or air, full or shared container space, and the right set of paperwork before cargo leaves Sharjah.
Terms are agreed according to what you ship, where it goes and how often it moves. Exporters with regular lanes get a routine they can rely on, while first-time or occasional shippers get guidance on documents and booking as part of the service instead of working it out alone.
"
        description="Part of how we handle your freight"
        features={[
          {
            image: "/images/services/tracking.png",
            title: "Barcode and RFID Tracking",
            description:
              "Export cargo is scanned at each stage, from Sharjah storage to clearance for loading.",
          },
          {
            image: "/images/services/truck.png",
            title: "Export Booking Coordinators",
            description:
              "Staff arrange space, prepare documents and set loading times for each outbound consignment.",
          },
          {
            image: "/images/services/track.webp",
            title: "Road Links to the Ports",
            description:
              "The E311 and E611 connect our Sharjah storage with the ports and airports used for export.",
          },
          {
            image: "/images/services/transportation.webp",
            title: "Full or Shared Loads",
            description:
              "Choose a full container (FCL) or shared space (LCL) by sea, or air freight for smaller, faster consignments.",
          },
          {
            image: "/images/services/stock.png",
            title: "Storage Linked to Shipping",
            description:
              "Goods can wait in our warehouse until their sailing or flight, under the same agreement as the freight itself.",
          },
        ]}
      />
      {/* SERVICES */}
      <ServiceGridSection
        eyebrow="Our Services"
        title="What the Freight Shipping Service Covers"
        services={[
          {
            title: "Sea Freight Coordination",
            image: "/images/locations/sea-freight.webp",
            description:
              "Container and general cargo bookings from Sharjah's ports, scheduled or arranged on demand, for destinations across several regions.",
          },
          {
            title: "Air Freight Coordination",
            image: "/images/locations/planes-runway.webp",
            alt: "Freight Shipping Service by Open Yard Storage FZC",
            description:
              "Air cargo for urgent or high-value consignments, where getting goods there sooner outweighs the higher freight cost.",
          },
          {
            title: "Shipping Documents and Customs Paperwork",
            image: "/images/locations/customer-support.webp",
            description:
              "Invoices, packing lists, bills of lading and clearance papers checked with the booking to cut the risk of holds on arrival.",
          },
          {
            title: "Storage Before Sailing",
            image: "/images/services/logistics.webp",
            description:
              "Cargo can be held in our Sharjah warehouse and moved to the port in time for loading, with no second provider involved.",
          },
          {
            title: "FCL and LCL Shipping",
            image: "/images/services/maintenance.webp",
            description:
              "Pay for a whole container when the volume justifies it, or share container space when the consignment is smaller.",
          },
          {
            title: "Transit Tracking",
            image: "/images/services/shipment-tracking.webp",
            description:
              "Exporters can check where their cargo is, from dispatch in the UAE to arrival overseas.",
          },
        ]}
      />

      <CardsFeatures
        eyebrow="Freight Shipping by Industry"
        title="Sectors We Ship Freight For"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "General Trading and Export",
            description:
              "Traders sending goods to several markets benefit from routes that stay the same from one order to the next.",
          },
          {
            image: "/images/services/truck.png",
            title: "Industrial Manufacturing",
            description:
              "Machinery and components are booked onto export sailings and flights that match production dates.",
          },
          {
            image: "/images/locations/oil.png",
            title: "Oil and Gas Support",
            description:
              "Heavy project equipment and materials are planned as cross-border consignments with the right documents.",
          },
          {
            image: "/images/locations/factory.webp",
            title: "Construction and Infrastructure",
            description:
              "Building materials and machinery go abroad on load plans sized to each project phase.",
          },
          {
            image: "/images/services/world.webp",
            title: "FMCG and Retail Export",
            description:
              "Regular overseas replenishment runs best on a steady shipping routine.",
          },
        ]}
      />

      <FreeZoneFeatureSection
        eyebrow="Free Zone Storage "
        title="Free Zone Storage for Export Shipments"
        description="Customs and duty status affects an international shipment at both ends of its journey. With storage in Hamriyah Free Zone and the SAIF Zone close by, exporters can keep goods under duty-efficient handling until they ship, as part of the freight shipping process rather than a separate arrangement."
      />

      {/* STATS */}
      <StatsSection
        title="Capacity Behind Our Freight Shipping"
        subtitle="Warehousing, throughput and security figures that support our international sea and air freight."
        stats={[
          {
            value: 260000,
            suffix: "+",
            unit: "sq ft",
            label: "Total Managed Footprint",
            description: "Of storage area for shippers.",
          },
          {
            value: 140,
            suffix: "+",
            unit: "Clients",
            label: "Enterprise Client Base",
            description: "Exporters, manufacturers and traders among them.",
          },
          {
            value: 12000,
            suffix: "+",
            unit: "Pallets",
            label: "Monthly Freight Throughput",
            description: "Handled for dispatch every month.",
          },
          {
            value: 24,
            suffix: "/7",
            label: "Facility Security",
            description: "Round-the-clock video surveillance and fire suppression.",
          },
          {
            value: 2,
            unit: "Modes",
            label: "Route Coverage",
            description:
              "Ocean and air options for export cargo leaving the UAE.",
          },
        ]}
      />

      {/* ABOUT + TEAM */}
      <DualInfoSection
        items={[
          {
            title: "About Us",
            subtitle: "Export Freight Backed by Logistics Experience Since 2006",
            description:
              "OSS has provided storage and logistics in the UAE since 2006, and its freight shipping work focuses on getting cargo out of the country correctly: documents in order, customs coordinated and routes planned across one or more countries. \n\n Each client has dedicated account management, schedules that fit their orders, and a team that follows the shipment from origin until it reaches its destination.",
          },
          {
            title: "Our Team",
            subtitle: "The Team Behind Your Export Bookings",
            description:
              "Dispatch coordinators, documentation specialists and warehouse technicians handle the export file, loading and scheduling for sea and air shipments heading to markets well outside the UAE.",
          },
        ]}
      />

      {/* FAQ */}
      <FAQSection
        eyebrow="FAQ"
        title="Freight Shipping Service FAQs"
        faqs={[
          {
            question:
              "Which destinations does the freight shipping service cover?",
            answer:
              "OSS arranges sea and air freight from Sharjah to regional and international destinations. Routing is planned around each shipment's origin, destination and clearance needs.",
          },
          {
            question:
              "What is the difference between FCL and LCL shipping?",
            answer:
              "FCL means your cargo fills a whole container booked for you, while LCL means it shares container space with other shippers' goods. OSS can advise which suits your volume.",
          },
          {
            question: "Is it better to ship my freight by air or by sea?",
            answer:
              "Air freight suits urgent, high-value or smaller consignments where speed matters more than cost. Sea freight is usually more economical for larger or heavier cargo.",
          },
          {
            question:
              "Which documents are needed to ship freight out of the UAE?",
            answer:
              "Typical documents include a commercial invoice, packing list and bill of lading or air waybill, plus any certificates the destination country asks for. OSS coordinates this paperwork and customs clearance as part of the service.",
          },
          {
            question:
              "Can cargo be stored in Sharjah before it ships?",
            answer:
              "Yes. Goods can be held in OSS warehousing until their sailing or flight, with storage and freight covered by one contract.",
          },
          {
            question: "What cargo can be sent through the freight shipping service?",
            answer:
              "General trading goods, industrial equipment, machinery and palletized commercial cargo. Non-hazardous goods follow standard handling, and specialized items are subject to separate safety procedures.",
          },
          {
            question:
              "Can I follow my shipment after it leaves the UAE?",
            answer:
              "Yes. Shipment status is tracked from dispatch in the UAE through to arrival at the destination port.",
          },
          {
            question:
              "Are there contract options for regular exporters?",
            answer:
              "Monthly short-term agreements suit occasional shipments, and multi-year contracts suit exporters sending regular volumes to several markets.",
          },
          {
            question:
              "How does free zone storage help export shipments?",
            answer:
              "Holding goods in Hamriyah Free Zone, near the SAIF Zone, allows duty-efficient handling right up to the point of export.",
          },
          {
            question:
              "Can freight capacity be increased during busy export seasons?",
            answer:
              "Yes. Capacity is adjusted to order volume, helping exporters through steady months as well as seasonal peaks.",
          },
        ]}
      />

      {/* CTA */}
      <CTASection
        title="Book Your Next Export Shipment from Sharjah"
        description="Whether it is one container by sea, an urgent consignment by air, or freight that needs storage and documents handled too, OSS can arrange it. Contact our team with your cargo details and destination for a shipping schedule and quote."
        buttonText="Contact OSS for a Freight Shipping Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Explore-More.webp"
      />
    </>
  );
}
