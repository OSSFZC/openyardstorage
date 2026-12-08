import InnerHero from "../../components/InnerHero";
import TrustedSlider from "../../components/TrustedSlider";
import ChallengeSection from "../../components/ChallengeSection";
import FeatureSection from "../../components/FeatureSection";
import ServiceGridSection from "../../components/ServiceGridSection";
import StatsSection from "../../components/StatsSection";
import DualInfoSection from "../../components/DualInfoSection";
import FAQSection from "../../components/FAQSection";
import CTASection from "../../components/CTASection";
import LeftalignedCards from "../../components/LeftalignedCards";
import CardsFeatures from "../../components/CardsFeatures";
import { FiFileText, FiClock, FiDollarSign, FiGlobe } from "react-icons/fi";
import FreeZoneFeatureSection from "../../components/FreeZoneFeatureSection";
import useMeta from "../../hooks/useMeta";

export default function InternationalShippingForwarder() {
  useMeta(
    "International Shipping Forwarder UAE | Openyard Storage FZC",
    "Openyard Storage FZC simplifies global trade as your international shipping forwarder, offering reliable freight and logistics solutions. Contact us today!",
  );

  return (
    <>
      {/* HERO */}
      <InnerHero
        eyebrow="From Sharjah to Overseas Markets"
        title="International Shipping Forwarder Based in Sharjah"
        subtitle="As an international shipping forwarder, OSS moves export cargo from Sharjah to overseas buyers by sea or air, preparing export documents, coordinating customs paperwork and tracking each consignment from origin until it reaches the destination port."
        buttonText="Request a Freight Forwarding Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Yard-for-Rent-in-Sharjah.webp"
        backgroundImageAlt="Storage Space in Sharjah by Open Yard Storage FZC"
      />

      <TrustedSlider
        title="Used by Exporters Selling Into Several Countries"
        description="Trading firms, manufacturers with overseas buyers and import-export operators use OSS to run shipments to more than one destination market, each with its own routes and paperwork."
      />

      {/* PROBLEM SECTION */}
      <ChallengeSection
        // subtitle="Navigating Global Shipping Challenges?"
        title="Why Businesses Need an International Shipping Forwarder"
        description="Exporting across borders without a forwarder usually exposes businesses to four problems:"
        // description2="Cross-border shipping adds documents, handovers and distance to every order."
        rightTitle="Problem Statement"
        rightBg="#C5F7FF"
        cards={[
          {
            icon: FiFileText,
            title: "Separate Bookings for Each Route",
            text: "Booking sea and air carriers separately for every destination leaves gaps between schedules and makes arrival dates hard to plan.",
          },
          {
            icon: FiClock,
            title: "Different Rules in Every Country",
            text: "Each importing country sets its own document and labelling requirements, and a mistake in any of them can hold cargo at the destination.",
          },
          {
            icon: FiDollarSign,
            title: "Handovers Between Unrelated Agents",
            text: "When cargo changes hands between agents in different countries, the chance of damage, loss or miscommunication rises.",
          },
          {
            icon: FiGlobe,
            title: "Lost Sight of Cargo Abroad",
            text: "After a consignment leaves the UAE, many exporters have no reliable way to see its progress or plan around its arrival.",
          },
        ]}
      />

      <LeftalignedCards
        title="What an International Forwarder Takes Off Your Hands"
        description="Using OSS as your forwarding partner for overseas shipments covers each of these:"
        features={[
          {
            image: "/images/services/cooperation.webp",
            title: "Consolidated booking",
            description:
              "Sea and air legs are arranged together rather than with unconnected carriers.",
          },
          {
            image: "/images/services/offer.webp",
            title: "Destination paperwork",
            description:
              "Export documents are prepared with the importing country's customs requirements in mind.",
          },
          {
            image: "/images/services/truck.png",
            title: "One coordinated chain",
            description:
              "Cargo moves through a coordinated network instead of a string of separate agents.",
          },
          {
            image: "/images/services/online-test.png",
            title: "Tracking to destination",
            description:
              "Consignment status is followed from departure through arrival at the destination port.",
          },
        ]}
      />

      {/* SOLUTIONS */}
      <FeatureSection
        eyebrow="Cross-Border Expertise"
        title="Forwarding Built for Multi-Country Export Trade"
        subtitle="International shipping brings issues that domestic delivery does not: customs rules that change from one country to the next, routes with more than one leg, and transport documents such as the bill of lading or air waybill that must match the cargo exactly. As an international shipping forwarder, OSS plans routes around the markets each client ships to regularly, instead of treating every consignment as a one-off booking.

Shipments are organised by cargo type, destination country and frequency. Exporters with steady volumes follow the same process every time rather than renegotiating terms per shipment, and businesses new to exporting get documentation guidance on points such as HS code classification and the Incoterms agreed with their buyer."
        description="What exporters get from OSS as their international forwarding partner:"
        features={[
          {
            image: "/images/services/tracking.png",
            title: "Barcode and RFID tracking",
            description:
              "Every consignment is scanned at each handling point, from storage to export clearance.",
          },
          {
            image: "/icons/timely-Delivery.png",
            title: "Trained freight coordinators",
            description:
              "Staff prepare export documents, plan loading and schedule dispatch for overseas shipments.",
          },
          {
            image: "/images/services/track.webp",
            title: "Highway and port connectivity",
            description:
              "E311 and E611 road access connects storage in Hamriyah with the ports cargo departs from.",
          },
          {
            image: "/images/services/truck.png",
            title: "Flexible load options",
            description:
              "Full loads, part loads, sea and air are matched to each shipment and its destination.",
          },
          {
            image: "/images/locations/shipped.png",
            title: "Consolidated warehousing and shipping",
            description:
              "Export stock storage and the international freight leg share one contract.",
          },
        ]}
      />

      {/* SERVICES */}
      <ServiceGridSection
        eyebrow="International Services"
        title="International Forwarding Services From Sharjah"
        services={[
          {
            title: "Sea Freight Coordination",
            image: "/images/services/sea.webp",
            alt: "Freight Shipping Service by Open Yard Storage FZC",
            description:
              "Scheduled and on-demand sea freight from Sharjah's ports to buyers in several world regions.",
          },
          {
            title: "Air Freight Coordination",
            image: "/images/services/air-freight.webp",
            alt: "International Shipping Forwarder by Open Yard Storage FZC",
            description:
              "For urgent or high-value export orders where reaching the buyer quickly outweighs the extra freight cost.",
          },
          {
            title: "Export and Destination Documentation",
            image: "/images/locations/customer-support.webp",
            alt: "Shipping and Logistic Management by Open Yard Storage FZC",
            description:
              "Export declarations, commercial invoices and transport documents are prepared together to reduce clearance delays abroad.",
          },
          {
            title: "Warehouse-to-Port Coordination",
            image: "/images/services/logistics.webp",
            alt: "International Shipping Forwarder by Open Yard Storage FZC",
            description:
              "Export stock is released from storage in line with the booked sailing or flight, with no separate storage provider to coordinate.",
          },
          {
            title: "Full-Load and Part-Load Shipping",
            image: "/images/services/maintenance.webp",
            alt: "Cargo Service to Dubai by Open Yard Storage FZC",
            description:
              "Ship a full load or share space on a part load, paying only for the capacity the export order needs.",
          },
          {
            title: "Shipment Tracking and Reporting",
            image: "/images/services/shipment-tracking.webp",
            alt: "Cargo Service to Dubai by Open Yard Storage FZC",
            description:
              "Exporters can follow each consignment from dispatch to arrival overseas and update their buyers on progress.",
          },
        ]}
      />
      <CardsFeatures
        eyebrow="Export Sectors We Support"
        title="Overseas Shipping for Five Export Sectors"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "General Trading and Export",
            description:
              "Commodity orders follow consistent routes to each regular overseas market.",
          },
          {
            image: "/images/locations/factory.webp",
            title: "Industrial Manufacturing",
            description:
              "Machinery and components ship on planned export windows to foreign customers.",
          },
          {
            image: "/images/locations/oil.png",
            title: "Oil and Gas Support",
            description:
              "Heavy equipment and materials are coordinated for project sites abroad.",
          },
          {
            image: "/images/locations/construction.png",
            title: "Construction and Infrastructure",
            description:
              "Building materials and machinery are exported on load schedules that suit the project.",
          },
          {
            image: "/images/industries/product-testing.webp",
            title: "FMCG and Retail Export",
            description:
              "Regular freight schedules support repeat replenishment for overseas retailers.",
          },
        ]}
      />

      <FreeZoneFeatureSection
        eyebrow="Free Zone Exports"
        title="Free Zone Access for Export Shipments"
        description="Exporters need customs and duty handling at origin that fits the timing of their international bookings. OSS storage near the SAIF Zone and Hamriyah Free Zone lets export-focused clients include duty-efficient handling in the shipping process itself, instead of arranging it as an extra step before cargo leaves the UAE."
      />

      {/* STATS */}
      <StatsSection
        title="Our Export Capacity at a Glance"
        subtitle="Infrastructure, routing and coordination behind every international consignment."
        stats={[
          {
            value: 260000,
            suffix: "+",
            unit: "sq ft",
            label: "Total Managed Footprint",
            description: "Of storage capacity.",
          },
          {
            value: 140,
            suffix: "+",
            unit: "Clients",
            label: "Enterprise Client Base",
            description: "Exporters, traders and manufacturers served from Sharjah.",
          },
          {
            value: 12000,
            suffix: "+",
            unit: "Pallets",
            label: "Monthly Freight Throughput",
            description: "Pallets prepared for dispatch every month.",
          },
          {
            value: 24,
            suffix: "/7",
            label: "Facility Security",
            description: "Surveillance cameras and automated fire suppression protect export stock.",
          },
          {
            value: 2,
            unit: "Modes",
            label: "Route Coverage",
            description:
              "Sea and air lanes linking the UAE with overseas markets.",
          },
        ]}
      />

      {/* ABOUT + TEAM */}
      <DualInfoSection
        items={[
          {
            title: "About Us",
            subtitle: "Export Forwarding Experience Since 2006",
            description:
              "Since 2006, OSS has provided storage and logistics in the UAE and built the coordination and documentation skills that export businesses need when selling into several markets. Multi-leg routes, handling suited to each destination and customs documentation are part of how every international freight contract is set up. \n\n Exporters working with OSS have a dedicated account manager, flexible scheduling and a logistics team used to running shipments to many countries, not just a single market.",
          },
          {
            title: "Our Team",
            subtitle: "The Team Behind Your Overseas Shipments",
            description:
              "Dispatch coordinators, documentation specialists and warehouse technicians at OSS prepare export paperwork, load cargo and schedule sea and air departures for consignments travelling well beyond the UAE.",
          },
        ]}
      />

      {/* FAQ */}
      <FAQSection
        eyebrow="FAQ"
        title="Questions About Using an International Shipping Forwarder"
        faqs={[
          {
            question: "What does an international forwarder do for exporters?",
            answer:
              "A forwarder arranges the transport and paperwork needed to get goods from the seller to an overseas buyer. OSS combines sea and air freight, export documentation and inland transport from Sharjah storage into one service.",
          },
          {
            question: "Can OSS ship to more than one destination country?",
            answer:
              "Yes. Routes are planned around each client's regular markets, whether they export to one country or several.",
          },
          {
            question: "Which shipping documents does OSS help with?",
            answer:
              "OSS coordinates export paperwork and destination customs clearance documents. Common examples include commercial invoices, packing lists and the bill of lading or air waybill, but requirements vary by cargo and country.",
          },
          {
            question: "How do I choose between sea and air freight for an export?",
            answer:
              "Sea freight usually suits larger, less urgent shipments, while air freight suits urgent or high-value goods. OSS offers both, so the choice can be based on cost, urgency and size.",
          },
          {
            question:
              "Do Incoterms affect what OSS arranges for my shipment?",
            answer:
              "Yes. The Incoterms agreed with your buyer decide which costs and responsibilities sit with you as the seller. Share them when requesting a quote so OSS can plan the shipment around them.",
          },
          {
            question:
              "What cargo can be exported through OSS?",
            answer:
              "OSS ships general trading commodities, industrial equipment, machinery and palletized commercial goods. Non-hazardous cargo is handled under standard procedures, and specialized items follow separate safety procedures.",
          },
          {
            question: "Can I track a shipment once it has left the UAE?",
            answer:
              "Yes. OSS tracks consignment status digitally from dispatch through arrival at the destination port.",
          },
          {
            question:
              "Can export stock be stored before an international shipment?",
            answer:
              "Yes. Export stock can be held in OSS storage in Sharjah and shipped under the same contract, so there is no separate warehouse to coordinate.",
          },
          {
            question:
              "Are there contracts for exporters who ship only occasionally?",
            answer:
              "Yes. Monthly agreements suit occasional exporters, while multi-year contracts are available for businesses with recurring export volume.",
          },
          {
            question:
              "How does free zone proximity help export shipments?",
            answer:
              "OSS storage is near the SAIF Zone and Hamriyah Free Zone, so duty-efficient handling can be built into the export shipping process.",
          },
        ]}
      />

      {/* CTA */}
      <CTASection
        title="Send Your Exports Abroad With One Forwarding Partner"
        description="Whether you need sea freight, air freight or a service that combines export documentation with warehousing, OSS can act as your international shipping forwarder from Sharjah. Contact the OSS team to share your destinations and receive a shipping schedule and quote."
        buttonText="Contact OSS for a Freight Forwarding Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Yard-for-Rent-in-Sharjah.webp"
        backgroundImageAlt="Storage Space in Sharjah by Open Yard Storage FZC"
      />
    </>
  );
}
