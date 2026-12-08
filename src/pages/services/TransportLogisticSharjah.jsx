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
import { FiClock, FiDollarSign, FiFileText, FiTruck } from "react-icons/fi";
import FreeZoneFeatureSection from "../../components/FreeZoneFeatureSection";
import useMeta from "../../hooks/useMeta";
import { pageMeta } from "../../data/pageMeta";

export default function TransportLogisticSharjah() {
  useMeta(pageMeta["/services/transport-logistic-service-sharjah"].title, pageMeta["/services/transport-logistic-service-sharjah"].description);

  return (
    <>
      {/* HERO */}
      <InnerHero
        eyebrow="Pickup to Delivery Across Sharjah"
        title="Transport Logistic Service in Sharjah"
        subtitle="OSS runs a transport logistic service in Sharjah that moves cargo from pickup to delivery, linking container handling, inland trucking, and warehousing through one provider. Trading firms, manufacturers, and import-export operators use OSS to get goods from the port or the warehouse to their destination without hiring separate haulage and storage companies."
        buttonText="Request a Transport Logistics Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Yard-for-Rent-in-Sharjah.webp"
        backgroundImageAlt="Storage Space in Sharjah by Open Yard Storage FZC"
      />

      <TrustedSlider
        title="Used by Businesses That Ship Containers and Freight"
        description="Commodity traders, industrial manufacturers, oil and gas support businesses, and import-export operators use OSS to truck containers and freight between Sharjah, Dubai, and the rest of the UAE."
      />

      {/* PROBLEM SECTION */}
      <ChallengeSection
        // subtitle="Navigating the Complexities of Transport Logistics"
        title="Why Fragmented Transport Logistic Service in Sharjah Slows Down Supply Chains"
        description="When haulage and storage are booked with different companies, cargo movement usually suffers in four ways"
        // description2="Our dedicated logistics team delivers personalized solutions that align perfectly with your business needs. By focusing on transparency and reliability, we help mitigate risks, ensuring a seamless flow of goods while saving you time and stress."
        rightTitle="Problem Statement"
        rightBg="#C5F7FF"
        cards={[
          {
            icon: FiClock,
            title: "Separate Haulage and Storage Providers",
            text: "Booking trucks with one company and warehousing with another leaves gaps at pickup and slows every handover.",
          },
          {
            icon: FiDollarSign,
            title: "Unreliable Truck Availability",
            text: "One-off truck bookings lead to uneven transit times and missed collection or delivery slots.",
          },
          {
            icon: FiFileText,
            title: "Cargo Out of Sight in Transit",
            text: "Manual tracking makes it hard to confirm where a load is or when it will reach its destination.",
          },
          {
            icon: FiTruck,
            title: "Damage Risk at Each Transfer",
            text: "Moving a load between unrelated haulers adds handling points where cargo can be damaged or held up.",
          },
        ]}
      />

      <LeftalignedCards
        title="How OSS Keeps Cargo Moving From Pickup to Delivery"
        description="OSS deals with each of these through one transport and storage operation:"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "Haulage and Storage Together",
            description:
              "Trucking and warehousing run under one contract, so cargo is never left waiting between providers.",
          },
          {
            image: "/images/industries/product-testing.webp",
            title: "Scheduled and On-Demand Dispatch",
            description:
              "Fixed routes carry repeat shipments, and extra capacity is called in for urgent loads.",
          },
          {
            image: "/images/services/time-manager.webp",
            title: "Real-Time Tracking",
            description:
              "WMS-based records show where each load is, from collection to final delivery.",
          },
          {
            image: "/images/services/truck.png",
            title: "One Network Start to Finish",
            description:
              "Loads stay inside the OSS network from origin to destination, with no outside transfers.",
          },
        ]}
      />

      {/* SOLUTIONS */}
      <FeatureSection
        eyebrow="Why Move Cargo With OSS"
        title="A Transport Logistic Service in Sharjah Built Around Storage-to-Delivery Coordination"
        subtitle="OSS runs a transport logistic service in Sharjah that pairs inland trucking and container movement with warehousing, so businesses do not need one company to store goods and another to haul them. Every delivery route starts from the same facility network where the cargo is held.

Transport contracts are set up around cargo type, delivery frequency, and destination, giving businesses a repeatable way to move freight instead of arranging each load from scratch. This is most useful for recurring shipments, where dependable collection and delivery directly affects production lines and retail stock."
        description="What businesses get when OSS handles their cargo movement in Sharjah:"
        features={[
          {
            image: "/images/services/tracking.png",
            title: "Barcode and RFID Tracking",
            description:
              "Each load is scanned when it leaves the warehouse and at every handling point until delivery is confirmed.",
          },
          {
            image: "/icons/timely-Delivery.png",
            title: "Trained Dispatch Staff",
            description:
              "Coordinators and drivers plan loading, routing, and delivery times for each truck.",
          },
          {
            image: "/images/services/track.webp",
            title: "Road Links to the E311 and E611",
            description:
              "Direct access to both corridors supports truck movements across Sharjah and the wider region.",
          },
          {
            image: "/images/services/truck.png",
            title: "Load Sizes to Match Cargo",
            description:
              "Full-truckload, part-load, and pallet-level moves are sized to each shipment.",
          },
          {
            image: "/icons/Real-time.png",
            title: "Warehouse-to-Truck Handover",
            description:
              "Stored cargo is loaded straight onto outbound vehicles with no extra transfer points.",
          },
        ]}
      />

      {/* SERVICES */}
      <ServiceGridSection
        eyebrow="Our Services"
        title="Cargo Transport Services in Sharjah"
        services={[
          {
            title: "Scheduled Freight Dispatch",
            image: "/images/services/flexible-yard.webp",
            alt: "Freezone Storage Space in Sharjah by Open Yard Storage FZC",
            description:
              "Fixed-schedule trucking for recurring shipments, keeping delivery timelines predictable for regular freight movements around the UAE.",
          },
          {
            title: "Urgent and One-Off Haulage",
            image: "/images/services/custom-storage.webp",
            alt: "Storage Space in Sharjah by Open Yard Storage FZC",
            description:
              "Trucks arranged as needed for urgent consignments, single shipments, and time-critical stock moves that cannot wait for a scheduled run.",
          },
          {
            title: "Storage-Linked Trucking",
            image: "/images/services/security.webp",
            alt: "Storage Space in Sharjah by Open Yard Storage FZC",
            description:
              "Warehousing and haulage under one contract, so cargo goes from storage bay to delivery address through a single provider.",
          },
          {
            title: "Cross-Dock Transfers",
            image: "/images/services/cross-docking.webp",
            alt: "Warehouse Companies in UAE by Open Yard Storage FZC",
            description:
              "Inbound loads are moved directly onto outbound trucks, cutting storage time and handling before onward delivery.",
          },
          {
            title: "Full-Load and Part-Load Transport",
            image: "/images/services/maintenance.webp",
            alt: "Cargo Service to Dubai by Open Yard Storage FZC",
            description:
              "Book a whole truck for large consignments or share capacity for smaller ones, keeping transport costs in line with load size.",
          },
          {
            title: "Load Tracking and Delivery Reports",
            image: "/images/services/shipment-tracking.webp",
            alt: "Cargo Service to Dubai by Open Yard Storage FZC",
            description:
              "Digital records show transit progress, stock status, and delivery confirmation for every load, with reports available for supply chain review.",
          },
        ]}
      />

      <CardsFeatures
        eyebrow="Who We Move Cargo For"
        title="Cargo Transport for Five Business Sectors"
        features={[
          {
            image: "/images/locations/oil.png",
            title: "Oil and Gas Support",
            description:
              "Heavy equipment and materials hauled on scheduled and on-demand runs.",
          },
          {
            image: "/images/services/truck.png",
            title: "General Trading and Import-Export",
            description:
              "Linked storage and trucking keep high-volume trading shipments on the move.",
          },
          {
            image: "/images/locations/factory.webp",
            title: "Industrial Manufacturing",
            description:
              "Raw materials come in and finished machinery goes out on agreed delivery slots.",
          },
          {
            image: "/images/locations/construction.png",
            title: "Construction and Infrastructure",
            description:
              "Bulky materials trucked between storage yards and project sites as work progresses.",
          },
          {
            image: "/images/services/transportation.webp",
            title: "FMCG Distribution",
            description:
              "Regular truck schedules keep stock replenishment cycles steady.",
          },
        ]}
      />

      <FreeZoneFeatureSection
        eyebrow="Free Zone Storage "
        title="Free Zone Access Supporting Transport Coordination"
        description="Cross-border cargo has to clear customs and duty steps before it can move on. OSS handles storage and trucking close to the SAIF Zone and Hamriyah Free Zone, so duty-efficient handling is part of the same transport process instead of a separate stage."
      />

      {/* STATS */}
      <StatsSection
        title="Cargo Movement in Numbers"
        stats={[
          {
            value: 260000,
            suffix: "+",
            unit: "sq ft",
            label: "Total Managed Footprint",
            description: "Of storage space feeding OSS transport routes.",
          },
          {
            value: 140,
            suffix: "+",
            unit: "Clients",
            label: "Enterprise Client Base",
            description: "Manufacturing, trading, and retail businesses moving cargo with OSS.",
          },
          {
            value: 12000,
            suffix: "+",
            unit: "Pallets",
            label: "Monthly Freight Throughput",
            description: "Loaded and dispatched through OSS each month.",
          },
          {
            value: 24,
            suffix: "/7",
            label: "Facility Security",
            description: "Camera monitoring and automated fire suppression on site.",
          },
          {
            value: 1,
            unit: "Fleet",
            label: "Fleet Availability",
            description:
              "Dedicated vehicles for scheduled and on-demand dispatch.",
          },
        ]}
      />
      {/* ABOUT + TEAM */}
      <DualInfoSection
        items={[
          {
            title: "About Us",
            subtitle: "Transport and Logistics Experience Rooted in Sharjah",
            description:
              "OSS has worked as a storage and logistics provider in Sharjah since 2006, building a transport logistic service in Sharjah that ties warehousing directly to inland freight movement. OSS invests in fleet management, digital tracking systems, and trained dispatch staff to keep collections and deliveries predictable. \n\n Clients working with OSS get dedicated account management, flexible scheduling, and a transport team focused on keeping haulage and storage coordinated rather than run as separate jobs.",
          },
          {
            title: "Our Team",
            subtitle: "Staff Coordinating Every Stage of Transport",
            description:
              "OSS cargo movements are handled by dispatch coordinators, drivers, and warehouse technicians who look after load planning, route scheduling, and delivery confirmation for every shipment.",
          },
        ]}
      />

      {/* FAQ */}
      <FAQSection
        eyebrow="FAQ"
        title="Questions About Moving Cargo With OSS in Sharjah"
        faqs={[
          {
            question:
              "What does the OSS transport logistic service in Sharjah include?",
            answer:
              "It covers container handling, inland trucking, and warehousing under one contract, so cargo moves from pickup to delivery without separate haulage and storage providers.",
          },
          {
            question: "Can OSS move cargo on a fixed schedule as well as on demand?",
            answer:
              "Yes. Recurring shipments run on fixed schedules, and urgent or one-off loads can be dispatched on demand.",
          },
          {
            question: "What kinds of cargo does OSS transport?",
            answer:
              "OSS trucks general trading commodities, industrial equipment, machinery, and palletized commercial goods. Standard procedures apply to non-hazardous loads, and specialized items are moved under separate safety procedures.",
          },
          {
            question: "How can I check where my load is?",
            answer:
              "Loads are recorded in a cloud-based WMS at each handling point, so clients can follow them from the warehouse to confirmed delivery.",
          },
          {
            question:
              "Can I book part-load transport instead of a full truck?",
            answer:
              "Yes. Both full-load and part-load options are available, so smaller consignments do not need a whole truck.",
          },
          {
            question:
              "What contract terms are available for cargo transport?",
            answer:
              "OSS offers monthly agreements for seasonal or short-term haulage and multi-year contracts for steady, recurring transport needs.",
          },
          {
            question:
              "Can transported goods be handled through the free zones?",
            answer:
              "Yes. Storage and trucking near the SAIF Zone and Hamriyah Free Zone allow duty-efficient handling within the same service.",
          },
          {
            question:
              "Is extra truck capacity available during busy periods?",
            answer:
              "Freight capacity is planned around shipment volume, so OSS can support businesses through both steady and high-demand periods.",
          },
          {
            question: "How does combining haulage and storage lower transport costs?",
            answer:
              "One contract for storage and trucking, plus direct road access via the E311 and E611, helps reduce per-shipment costs compared with using separate providers.",
          },
          {
            question:
              "What safety standards apply to OSS cargo transport?",
            answer:
              "Transport follows international supply chain safety standards: equipment is run by certified operators, loads are handled to defined procedures, and vehicles receive routine safety checks.",
          },
        ]}
      />

      {/* CTA */}
      <CTASection
        title="Get Your Cargo From Pickup to Delivery With OSS"
        description="Whether you need scheduled freight runs, urgent dispatch, or a transport logistic service that includes warehousing, OSS has the fleet and facility network to handle it. Send the OSS team your shipment details for a transport plan and quote."
        buttonText="Contact OSS for a Transport Logistics Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Yard-for-Rent-in-Sharjah.webp"
      />
    </>
  );
}
