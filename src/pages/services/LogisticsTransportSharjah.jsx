import InnerHero from "../../components/InnerHero";
import TrustedSlider from "../../components/TrustedSlider";
import ChallengeSection from "../../components/ChallengeSection";
import FeatureSection from "../../components/FeatureSection";
import ServiceGridSection from "../../components/ServiceGridSection";
import StatsSection from "../../components/StatsSection";
import DualInfoSection from "../../components/DualInfoSection";
import FAQSection from "../../components/FAQSection";
import CTASection from "../../components/CTASection";
import FreeZoneFeatureSection from "../../components/FreeZoneFeatureSection";
import { FiSettings, FiClock, FiTrendingUp, FiEye } from "react-icons/fi";

import useMeta from "../../hooks/useMeta";
import LeftalignedCards from "../../components/LeftalignedCards";
import CardsFeatures from "../../components/CardsFeatures";

export default function LogisticsTransportSharjah() {
  useMeta(
    "Logistics Transport Service in Sharjah|Openyard Storage FZC",
    "Your reliable logistics transport service in Sharjah starts with Openyard Storage FZC.Efficient transport, dependable support & competitive quotes. Call us today!",
  );

  return (
    <>
      {/* HERO */}
      <InnerHero
        eyebrow="Inland Distribution From Sharjah"
        title="Logistics and Transport Service in Sharjah"
        subtitle="OSS provides a logistics transport service in Sharjah for businesses that need stored goods distributed to customers, outlets, and sites on a dependable schedule. Because the transport fleet works from the OSS storage network, inventory goes straight from the warehouse onto delivery routes, so businesses don't have to manage a separate warehouse and trucking company for the same order."
        buttonText="Request a Logistics Transport Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Open-yard-storage.webp"
        s
      />

      <TrustedSlider
        title="Used by Businesses Distributing Goods Across the Emirates"
        description="Manufacturers with regular production output, retailers moving stock between several locations, and trading firms with scheduled inland deliveries use OSS to distribute goods across the Emirates."
      />

      {/* PROBLEM SECTION */}
      <ChallengeSection
        // subtitle="Experiencing Delays and Inefficiencies?"
        title="Why Distribution Needs a Reliable Logistics Transport Service in Sharjah"
        description="Distribution without a coordinated transport plan tends to break down in four places:"
        // description2="OSS FZC offers refined solutions for these prevalent issues, providing smooth, reliable logistics transport service in Sharjah tailored to your business needs. Partner with us to streamline your operations and enhance productivity with our expertise and advanced technologies."
        rightTitle="Problem Statement"
        rightBg="#C5F7FF"
        cards={[
          {
            icon: FiTrendingUp,
            title: "Warehouse and Trucking Booked Separately",
            text: "Arranging storage and delivery with different companies adds handling steps before orders even leave the building.",
          },
          {
            icon: FiClock,
            title: "Unpredictable Delivery Windows",
            text: "Without a regular fleet partner, ad hoc bookings make pickup and drop-off times hard to plan.",
          },
          {
            icon: FiSettings,
            title: "Limited Fleet Flexibility",
            text: "Order sizes range from a few pallets to full loads, and few providers cover both from one place.",
          },
          {
            icon: FiEye,
            title: "Poor Visibility During Transit",
            text: "After dispatch, many businesses cannot see delivery progress until the goods arrive.",
          },
        ]}
      />

      <LeftalignedCards
        title="Distribution Built Around Your Delivery Routes"
        description="Here is how OSS tackles each distribution problem:"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "Stock and delivery in one place",
            description:
              "Goods are stored and sent out on delivery routes by the same operation.",
          },
          {
            image: "/images/locations/schedule.png",
            title: "Planned delivery routes",
            description:
              "Regular runs by the OSS fleet replace the guesswork of booking trucks one order at a time.",
          },
          {
            image: "/images/services/truck.png",
            title: "Flexible vehicle capacity",
            description:
              "Small orders and full truckloads both go out from the same facility.",
          },
          {
            image: "/images/services/online-test.png",
            title: "In-transit tracking",
            description:
              "Clients can follow each delivery from warehouse dispatch to final drop-off.",
          },
        ]}
      />

      {/* SOLUTIONS */}
      <FeatureSection
        eyebrow="Why Distribute With OSS"
        title="Logistics Transport Service in Sharjah Built Around Warehousing Coordination"
        subtitle="OSS runs a logistics transport service in Sharjah that links warehousing with inland distribution, so goods travel from storage to the customer without a hand-off between a storage company and a trucking company. Fewer handovers mean less handling and deliveries that stay on schedule. Routes are planned around cargo type, delivery frequency, and destination, helping businesses keep distribution steady across the UAE.

Vehicle capacity is matched to each client's ordering pattern, so trucks are ready when stock is due out rather than booked at the last minute. For businesses supplying several locations, OSS acts as one point of contact for storage and delivery, cutting administrative work and giving a clearer line from warehouse shelf to final destination."
        description="What businesses get from distributing through OSS:"
        features={[
          {
            image: "/images/services/tracking.png",
            title: "Scan-Based Delivery Records",
            description:
              "Orders are scanned as they are picked, loaded, and delivered, keeping a clear record of every drop.",
          },
          {
            image: "/images/services/logistic.png",
            title: "Route and Dispatch Coordinators",
            description:
              "Staff plan loading, routes, and drop sequences for repeat and one-off deliveries.",
          },
          {
            image: "/images/services/track.webp",
            title: "Access to Major Corridors",
            description:
              "Main road links support delivery runs across Sharjah and into the neighboring Emirates.",
          },
          {
            image: "/images/services/truck.png",
            title: "Flexible Fleet Options",
            description:
              "Small vans, mid-size trucks, and full trailers are matched to the size of each delivery.",
          },
          {
            image: "/images/industries/product-testing.webp",
            title: "One Contract for Storage and Delivery",
            description:
              "Warehousing and distribution are covered by a single agreement.",
          },
        ]}
      />

      {/* SERVICES */}
      <ServiceGridSection
        eyebrow="Services"
        title="Distribution Services From Sharjah"
        services={[
          {
            title: "Scheduled Inland Distribution",
            image: "/images/services/inland-transport.webp",
            description:
              "Planned routes link Sharjah warehouses with delivery points across the UAE for businesses that ship on a regular cycle.",
          },
          {
            title: "Unscheduled and Urgent Deliveries",
            image: "/images/services/land-transportation.webp",
            alt: "Hamriyah Port Sharjah by Open Yard Storage FZC",
            description:
              "Extra delivery runs for rush orders, single consignments, and stock transfers between warehouses, customers, and shops.",
          },
          {
            title: "Shelf-to-Customer Coordination",
            image: "/images/services/security.webp",
            description:
              "Stored inventory is released and delivered by one team, removing the need to brief a separate carrier for each order.",
          },
          {
            title: "Full and Part Load Options",
            image: "/images/services/customs-inspection.webp",
            alt: "Logistics Transport Service in Sharjah by Open Yard Storage FZC",
            description:
              "Vehicle capacity is matched to order size, so businesses pay for the space their goods actually use.",
          },
          {
            title: "Delivery Tracking and Proof of Delivery",
            image: "/images/services/shipment-tracking.webp",
            description:
              "Digital tracking shows where each delivery is, how the route is progressing, and when goods have been received.",
          },
          {
            title: "Multi-Location Distribution Support",
            image: "/images/services/Open-yard-storage.webp",
            alt: "Logistics Transport Service in Sharjah by Open Yard Storage FZC",
            description:
              "Delivery planning for businesses supplying several retail outlets, warehouses, production sites, or customer addresses across Sharjah and the UAE.",
          },
        ]}
      />

      <CardsFeatures
        eyebrow=""
        title="Distribution Support for Five Business Sectors"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "General Trading and Export",
            description:
              "Commodity stock moves from storage to buyers on regular inland runs.",
          },
          {
            image: "/images/locations/factory.webp",
            title: "Industrial Manufacturing",
            description:
              "Components and finished goods reach production sites on planned delivery routes.",
          },
          {
            image: "/images/industries/protection.webp",
            title: "Healthcare and Pharmaceutical",
            description:
              "Scheduled, controlled deliveries suit time-sensitive stock.",
          },
          {
            image: "/images/services/online-store.png",
            title: "Retail and E-Commerce",
            description:
              "Replenishment runs keep store shelves and fulfillment centers stocked.",
          },
          {
            image: "/images/locations/oil.png",
            title: "Oil and Gas Support",
            description:
              "Parts and equipment are delivered in step with active project timelines.",
          },
        ]}
      />

      <FreeZoneFeatureSection
        eyebrow="Free Zone Storage "
        title="Free Zone Access Supporting Transport Operations"
        description="Goods distributed across the UAE often need customs steps cleared before delivery. OSS storage is close to the SAIF Zone and Hamriyah Free Zone, so distribution clients get duty-efficient handling as part of the delivery process rather than as an extra task."
      />

      {/* STATS */}
      <StatsSection
        title="Distribution Network in Numbers"
        stats={[
          {
            value: 260000,
            suffix: "+",
            unit: "sq ft",
            label: "Total Managed Footprint",
            description: "Of storage behind the OSS distribution network.",
          },
          {
            value: 140,
            suffix: "+",
            unit: "Clients",
            label: "Enterprise Client Base",
            description: "Manufacturers, traders, and exporters distributing with OSS.",
          },
          {
            value: 12000,
            suffix: "+",
            unit: "Pallets",
            label: "Monthly Freight Throughput",
            description: "Sent out on OSS delivery routes every month.",
          },
          {
            value: 24,
            suffix: "/7",
            label: "Facility Security",
            description: "Round-the-clock video monitoring plus automated fire suppression.",
          },
          {
            value: 3,
            unit: "Routes",
            label: "Route Coverage",
            description:
              "Transport lanes connecting Sharjah to Dubai, Abu Dhabi, and the wider UAE.",
          },
        ]}
      />

      {/* ABOUT + TEAM */}
      <DualInfoSection
        items={[
          {
            title: "About Us",
            subtitle:
              "Transport Experience Built Around Reliability and Coordination",
            description:
              "OSS has been a storage and logistics provider in the UAE since 2006, growing its transport fleet alongside its warehousing and freight services. Predictable scheduling, warehouse-to-delivery coordination, and route-specific handling are part of how OSS sets up every distribution arrangement. \n\n Clients using OSS for a logistics transport service in Sharjah get dedicated account management, flexible scheduling, and a team experienced in running recurring and one-off deliveries across the Emirates. Over nearly two decades, OSS has developed the vehicle capacity, driver experience, and warehouse-to-road processes needed to keep delivery windows consistent as client volumes grow.",
          },
          {
            title: "Our Team",
            subtitle: "Staff Coordinating Distribution and Delivery",
            description:
              "OSS distribution is run by dispatch coordinators, route planners, and warehouse technicians who handle loading, delivery scheduling, and proof of delivery for goods moving through Sharjah and across the UAE.",
          },
        ]}
      />

      {/* FAQ */}
      <FAQSection
        eyebrow="FAQ"
        title="Questions About Distribution and Delivery in Sharjah"
        faqs={[
          {
            question:
              "Does OSS offer a logistics transport service in Sharjah?",
            answer:
              "Yes. OSS runs inland distribution from its storage network alongside its warehousing and freight services, covering both scheduled and on-demand deliveries.",
          },
          {
            question: "Can stored stock be delivered straight from the OSS warehouse?",
            answer:
              "Yes. Storage and delivery run under a single contract, so there is no need to arrange a separate trucking company for outbound orders.",
          },
          {
            question: "Can businesses set up regular delivery routes with OSS?",
            answer:
              "Yes. Recurring inland routes can be arranged for businesses that need predictable pickup and drop-off windows across Sharjah and the wider UAE.",
          },
          {
            question:
              "Which vehicle sizes can be used for deliveries?",
            answer:
              "Small vans, mid-size trucks, and full trailers are available, so each delivery can be matched to a suitable vehicle.",
          },
          {
            question: "Can I follow a delivery after it leaves the warehouse?",
            answer:
              "Yes. Digital tracking shows delivery progress from dispatch until drop-off is confirmed.",
          },
          {
            question:
              "What goods can OSS distribute?",
            answer:
              "OSS distributes general trading commodities, industrial components, and palletized commercial goods. Non-hazardous goods are handled under standard procedures, and specialized items are subject to their own safety procedures.",
          },
          {
            question: "What contract terms suit occasional or regular deliveries?",
            answer:
              "Monthly agreements cover occasional or short-term deliveries, and multi-year contracts suit businesses with recurring distribution needs.",
          },
          {
            question:
              "Are free zone goods included in the distribution service?",
            answer:
              "Yes. OSS storage near the SAIF Zone and Hamriyah Free Zone allows duty-efficient handling within the distribution process.",
          },
          {
            question:
              "Can delivery capacity grow during seasonal peaks?",
            answer:
              "Delivery schedules can be adjusted to seasonal order volumes, with fleet capacity planned to match busier periods.",
          },
          {
            question:
              "What safety standards apply to OSS deliveries?",
            answer:
              "OSS distribution follows international supply chain safety standards, using certified drivers and equipment operators, defined loading protocols, and routine vehicle checks.",
          },
        ]}
      />

      {/* CTA */}
      <CTASection
        title="Distribute Goods Across the UAE With OSS"
        description="Whether you need standalone inland delivery or a combined service that pairs warehousing with distribution, OSS has the facilities and experience to support it. Get in touch with the OSS team for a delivery schedule and quote."
        buttonText="Contact OSS for a Logistics Transport Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Explore-More.webp"
      />
    </>
  );
}
