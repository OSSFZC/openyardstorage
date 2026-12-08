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
import {
  FiAlertTriangle,
  FiClock,
  FiFileText,
  FiMaximize,
} from "react-icons/fi";

import useMeta from "../../hooks/useMeta";
import { pageMeta } from "../../data/pageMeta";

// Air-freight-only content (canonical fix: this page had generic freight text and
// FAQs shared with the other freight pages). Keep its FAQs in step with
// scripts/faqSchemas/servicePages.js.
export default function InternationalShippingAir() {
  useMeta(pageMeta["/services/international-shipping-air"].title, pageMeta["/services/international-shipping-air"].description);

  return (
    <>
      {/* HERO */}
      <InnerHero
        eyebrow="Fast. Reliable. Global."
        title="International Shipping Air Services from the UAE"
        subtitle="OSS arranges air freight from the UAE through Dubai International (DXB), Al Maktoum International at Dubai World Central (DWC), Sharjah International (SHJ) and Abu Dhabi (AUH), from pickup at your warehouse to the air waybill, export clearance and airline handover."
        buttonText="Request an Air Freight Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/freight.webp"
        backgroundImageAlt="Air freight from the UAE by Open Yard Storage FZC"
      />

      <TrustedSlider
        title="Used by Businesses That Cannot Wait for a Vessel"
        description="Exporters, oil and gas contractors and traders use OSS air freight for urgent spare parts, samples, documents, high-value goods and replacement components that must be at the destination in days rather than weeks."
      />

      {/* PROBLEM SECTION */}
      <ChallengeSection
        title="What Slows Down Air Freight from the UAE"
        description="Most air cargo delays happen on the ground, before the aircraft leaves. Four issues come up again and again:"
        rightTitle="Problem Statement"
        rightBg="#C5F7FF"
        cards={[
          {
            icon: FiMaximize,
            title: "Unexpected chargeable weight",
            text: "Airlines charge on actual or volumetric weight, whichever is higher. Large, light cartons often cost more than the quote based on gross weight.",
          },
          {
            icon: FiFileText,
            title: "Air waybill and invoice mismatches",
            text: "A wrong consignee, piece count or description on the air waybill can hold cargo at origin or at the destination airport.",
          },
          {
            icon: FiAlertTriangle,
            title: "Undeclared dangerous goods",
            text: "Batteries, aerosols, paints and chemicals need dangerous goods paperwork and packing. Cargo found without it is offloaded.",
          },
          {
            icon: FiClock,
            title: "Missed airline cut-off times",
            text: "Cargo that reaches the airline terminal after acceptance cut-off waits for the next available flight.",
          },
        ]}
      />

      <LeftalignedCards
        title="How OSS Keeps Air Shipments on Schedule"
        description="Each of these is checked before the cargo leaves our warehouse:"
        features={[
          {
            image: "/images/services/time-manager.webp",
            title: "Chargeable Weight Checked Up Front",
            description:
              "We measure each piece and quote on the chargeable weight, so the invoice matches the quote.",
          },
          {
            image: "/images/services/offer.webp",
            title: "Air Waybill Prepared from Your Documents",
            description:
              "The air waybill is cross-checked against the commercial invoice and packing list before booking.",
          },
          {
            image: "/images/industries/protection.webp",
            title: "Dangerous Goods Screened at Booking",
            description:
              "Cargo is reviewed for IATA dangerous goods classes, and safety data sheets are requested where needed.",
          },
          {
            image: "/icons/timely-Delivery.png",
            title: "Delivery to the Airline Before Cut-Off",
            description:
              "Pickup and terminal delivery are timed to the flight's cargo acceptance window.",
          },
        ]}
      />

      {/* SOLUTIONS */}
      <FeatureSection
        eyebrow="The OSS Difference"
        title="Air Freight from the UAE, Booked Around Your Deadline"
        subtitle="An air shipment is booked on a specific flight, so every step before departure has a deadline. OSS collects the cargo or releases it from our Sharjah warehouse, checks dimensions and packing, prepares the air waybill and export declaration, and delivers to the airline terminal in time for acceptance.

For urgent cargo we compare direct flights with consolidation through a forwarder's master air waybill: direct or back-to-back bookings are faster, while consolidated cargo usually costs less per kilo. We recommend the airport and routing that suit the destination, the cargo size and your delivery date."
        description="What is included in an OSS air freight shipment"
        features={[
          {
            image: "/images/services/logistic.png",
            title: "Pickup Anywhere in the UAE",
            description:
              "Collection from your site, supplier or free zone, or release from OSS storage in Hamriyah.",
          },
          {
            image: "/images/industries/boxes.png",
            title: "Air-Worthy Packing and Labelling",
            description:
              "Cargo is packed, palletised and labelled to airline requirements before it reaches the terminal.",
          },
          {
            image: "/images/services/track.webp",
            title: "Choice of UAE Airports",
            description:
              "Shipments depart from DXB, DWC, SHJ or AUH, depending on the destination and flight options.",
          },
          {
            image: "/images/services/tracking.png",
            title: "Flight and Air Waybill Tracking",
            description:
              "You receive the air waybill number and flight details, with updates until arrival.",
          },
          {
            image: "/images/services/transportation.webp",
            title: "Destination Clearance and Delivery",
            description:
              "Delivery from the destination airport can be arranged through our partner network.",
          },
        ]}
      />

      {/* SERVICES */}
      <ServiceGridSection
        eyebrow="Our Services"
        title="Air Cargo Offerings"
        services={[
          {
            title: "Urgent and Next-Flight-Out Air Freight",
            image: "/images/services/air-freight.webp",
            alt: "Urgent air freight from the UAE by Open Yard Storage FZC",
            description:
              "For critical spares and aircraft-on-ground style emergencies, cargo is booked on the first available flight.",
          },
          {
            title: "Consolidated Air Cargo",
            image: "/images/locations/planes-runway.webp",
            alt: "Consolidated air cargo from UAE airports by Open Yard Storage FZC",
            description:
              "Smaller shipments travel under a forwarder's master air waybill for a lower rate per kilo.",
          },
          {
            title: "Dangerous Goods by Air",
            image: "/images/services/cargo-lashing-securing.webp",
            alt: "Dangerous goods air freight from the UAE by Open Yard Storage FZC",
            description:
              "Batteries, chemicals and other regulated cargo, when classified, packed and declared under the IATA Dangerous Goods Regulations.",
          },
          {
            title: "Air Waybill and Export Documentation",
            image: "/images/services/custom-brokerage.webp",
            alt: "Air waybill and export documentation by Open Yard Storage FZC",
            description:
              "Air waybill, export declaration, certificate of origin and any permits your goods need.",
          },
          {
            title: "Warehouse-to-Airport Dispatch",
            image: "/images/services/warehouse.webp",
            alt: "Warehouse to airport air freight dispatch by Open Yard Storage FZC",
            description:
              "Stock held in OSS storage in Hamriyah Free Zone is picked, packed and trucked to the airline terminal.",
          },
          {
            title: "Sea-Air Combinations",
            image: "/images/services/ocean-freight.webp",
            alt: "Sea-air freight combinations by Open Yard Storage FZC",
            description:
              "Part of an order flies for speed while the bulk moves by sea, so you pay airfreight only on what is urgent.",
          },
        ]}
      />

      <CardsFeatures
        eyebrow="Air Cargo by Industry"
        title="What Businesses Send by Air from the UAE"
        features={[
          {
            image: "/images/locations/oil.png",
            title: "Oil and Gas",
            description:
              "Replacement parts and tools for rigs and plants where downtime costs more than airfreight.",
          },
          {
            image: "/images/locations/factory.webp",
            title: "Industrial and Marine",
            description:
              "Machinery components and ship spares that must reach a site or vessel on a fixed date.",
          },
          {
            image: "/images/industries/protection.webp",
            title: "Healthcare",
            description:
              "Medical equipment and supplies that need short transit times and careful handling.",
          },
          {
            image: "/images/services/online-store.png",
            title: "Retail and E-Commerce",
            description:
              "Fast-moving, high-value stock flown in or out to meet launches and peak seasons.",
          },
          {
            image: "/images/services/warehouseicon.png",
            title: "Trading and Re-Export",
            description:
              "Goods held in UAE free zones and re-exported by air to customers across the GCC, Africa and Asia.",
          },
        ]}
      />

      <FreeZoneFeatureSection
        eyebrow="Free Zone Storage"
        title="Fly Directly from Free Zone Stock"
        description="Goods stored at OSS in Hamriyah Free Zone can be prepared for air export without leaving the free zone first. Our team picks and packs the order, prepares the export paperwork, and trucks the cargo to Sharjah International, Dubai or Abu Dhabi airport for the booked flight, which suits re-export orders and stock held for regional customers."
      />

      {/* STATS */}
      <StatsSection
        title="Air Freight Backed by UAE Storage and Logistics"
        stats={[
          {
            value: 4,
            unit: "Airports",
            label: "UAE Departure Points",
            description: "DXB, DWC, SHJ and AUH, chosen per shipment.",
          },
          {
            value: 140,
            suffix: "+",
            unit: "Clients",
            label: "Enterprise Client Base",
            description: "Active manufacturing, trading, and export clients.",
          },
          {
            value: 260000,
            suffix: "+",
            unit: "sq ft",
            label: "Storage Before Dispatch",
            description: "Warehouse and open yard space in Hamriyah Free Zone.",
          },
          {
            value: 24,
            suffix: "/7",
            label: "Facility Security",
            description: "Video surveillance with automated fire suppression.",
          },
          {
            value: 12000,
            suffix: "+",
            unit: "Pallets",
            label: "Monthly Throughput",
            description: "Processed and dispatched monthly.",
          },
        ]}
      />

      {/* ABOUT + TEAM */}
      <DualInfoSection
        items={[
          {
            title: "About Us",
            subtitle: "Air Freight Alongside Storage in Sharjah",
            description:
              "OSS has worked in UAE logistics since 2006. Because we also run warehouse and open yard storage in Hamriyah Free Zone, air shipments can be prepared from stock already in our care, with no extra handover before the airport. \n\n Air freight clients get one coordinator who books the flight, prepares the air waybill and sends updates until the cargo arrives.",
          },
          {
            title: "Our Team",
            subtitle: "Coordinators Who Work to Flight Cut-Offs",
            description:
              "Our air freight team measures and checks cargo, screens it for dangerous goods, prepares the air waybill and export documents, and plans pickup so the cargo reaches the airline terminal before acceptance closes.",
          },
        ]}
      />

      {/* FAQ */}
      <FAQSection
        eyebrow="FAQ"
        title="Common Questions About Air Freight from the UAE"
        faqs={[
          {
            question: "Which UAE airports does OSS ship air freight from?",
            answer:
              "We book cargo from Dubai International (DXB), Al Maktoum International at Dubai World Central (DWC), Sharjah International (SHJ) and Abu Dhabi (AUH). The airport is chosen by destination, flight options and cargo size.",
          },
          {
            question: "How is the cost of air freight calculated?",
            answer:
              "Airlines charge on chargeable weight: the higher of the actual gross weight and the volumetric weight. Volumetric weight is usually length x width x height in centimetres divided by 6,000. We measure each piece so the quote reflects the real chargeable weight.",
          },
          {
            question: "What is an air waybill?",
            answer:
              "The air waybill (AWB) is the transport document for air cargo. It names the shipper and consignee, lists the pieces and weight, and carries the number used to track the shipment. Consolidated cargo travels on a master air waybill with a house air waybill for each shipper.",
          },
          {
            question: "What documents do I need to ship cargo by air from the UAE?",
            answer:
              "Usually a commercial invoice, a packing list and the air waybill, plus an export declaration. Some goods also need a certificate of origin, permits, or a dangerous goods declaration and safety data sheet.",
          },
          {
            question: "Can you ship dangerous goods such as lithium batteries by air?",
            answer:
              "Many dangerous goods can fly when they are correctly classified, packed, labelled and declared under the IATA Dangerous Goods Regulations. Some items are restricted or cargo-aircraft only. Tell us at booking and send the safety data sheet so we can confirm whether and how the cargo can travel.",
          },
          {
            question: "How long does air freight from the UAE take?",
            answer:
              "Most air shipments arrive within a few days, depending on the route, direct or connecting flights, and destination customs. We confirm the flight schedule and expected arrival when we book.",
          },
          {
            question: "What is the difference between direct and consolidated air freight?",
            answer:
              "A direct or back-to-back booking flies your cargo on its own air waybill, which is fastest. Consolidated cargo is grouped with other shipments under a master air waybill, which usually costs less per kilo but can add a day or two.",
          },
          {
            question: "Can goods stored in Hamriyah Free Zone be flown out directly?",
            answer:
              "Yes. Stock held at OSS in Hamriyah Free Zone can be picked, packed and documented for air export, then trucked to the airport for the booked flight.",
          },
          {
            question: "What is the latest time cargo can reach the airport?",
            answer:
              "Each airline sets a cargo acceptance cut-off before departure, which varies by flight and cargo type. We give you the pickup time needed to meet it when the flight is booked.",
          },
          {
            question: "When should I choose air freight instead of sea freight?",
            answer:
              "Choose air when time matters more than freight cost: urgent spares, high-value or perishable goods, and small shipments. For heavy or bulky cargo without a tight deadline, sea freight or a sea-air combination is usually more economical.",
          },
        ]}
      />

      {/* CTA */}
      <CTASection
        title="Need Cargo on the Next Flight Out of the UAE?"
        description="Send us the pieces, dimensions, weight and destination. We will confirm the chargeable weight, the best UAE airport and flight, and the documents needed, then arrange pickup."
        buttonText="Contact OSS for an Air Freight Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Yard-for-Rent-in-Sharjah.webp"
        backgroundImageAlt="Storage Space in Sharjah by Open Yard Storage FZC"
      />
    </>
  );
}
