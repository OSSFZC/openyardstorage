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
import { FiPackage, FiClock, FiFileText, FiEye } from "react-icons/fi";
import FreeZoneFeatureSection from "../../components/FreeZoneFeatureSection";
import useMeta from "../../hooks/useMeta";
import { pageMeta } from "../../data/pageMeta";
import CardsFeatures from "../../components/CardsFeatures";

export default function FreightLogisticsServices() {
  useMeta(pageMeta["/services/freight-logistics-services"].title, pageMeta["/services/freight-logistics-services"].description);

  return (
    <>
      {/* HERO */}
      <InnerHero
        eyebrow="Sea, Air, Road and Warehousing Under One Provider"
        title="Freight and Logistics Services from Sharjah"
        subtitle="OSS brings sea, air and road freight together with warehousing and customs coordination in Sharjah, so a business can plan storage, transport and paperwork for a shipment with one provider instead of several."
        buttonText="Request a Freight & Logistics Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Yard-for-Rent-in-Sharjah.webp"
      />

      <TrustedSlider
        title="Relied On by Businesses with Mixed Transport Needs"
        description="Our freight & logistics services are used by trading firms exporting overseas, manufacturers with both inland and international orders, and import-export operators that want storage and every transport mode handled by the same team."
      />

      {/* PROBLEM SECTION */}
      <ChallengeSection
        // subtitle="Frustrated with Inefficient Logistics?"
        title="What Goes Wrong Without Joined-Up Freight & Logistics Services"
        description="When storage, transport modes and paperwork are handled separately, four problems tend to appear:"
        // description2="At OpenYardStorage, we understand the intricacies of freight shipping. Our streamlined freight shipping service ensures timely and cost-effective delivery while providing you with complete visibility and control over your shipments."
        rightTitle="Problem statement"
        rightBg="#C5F7FF"
        cards={[
          {
            icon: FiPackage,
            title: "Too many providers for one shipment",
            text: "A warehouse, a trucker, a forwarder and a customs agent each work to their own timetable, and the cargo waits in between.",
          },
          {
            icon: FiClock,
            title: "Modes that do not line up",
            text: "Road collection, port cut-offs and flight times are booked separately, so a delay on one leg knocks on to the next.",
          },
          {
            icon: FiFileText,
            title: "Paperwork split across parties",
            text: "Each provider holds part of the documentation, which makes errors and missing papers more likely at the border.",
          },
          {
            icon: FiEye,
            title: "Nobody sees the whole journey",
            text: "With several companies involved, nobody can give a complete picture of where the goods are.",
          },
        ]}
      />

      <LeftalignedCards
        title="One Coordinated Service Across Every Mode"
        description="Our answer to each of these problems:"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "Storage and transport together",
            description:
              "Goods are held in our Sharjah warehouse and dispatched by sea, air or road from the same site.",
          },
          {
            image: "/images/locations/schedule.png",
            title: "Legs planned as one journey",
            description:
              "Trucking, port or airport handling and onward freight are timed against each other rather than booked in isolation.",
          },
          {
            image: "/images/services/offer.webp",
            title: "One set of paperwork",
            description:
              "Customs and shipping documents for every leg are prepared and kept by the same team.",
          },
          {
            image: "/images/services/online-test.png",
            title: "A single status record",
            description:
              "Barcode and WMS records follow the goods from storage through dispatch and delivery.",
          },
        ]}
      />

      {/* SOLUTIONS */}
      <FeatureSection
        eyebrow="How It Fits Together"
        title="Freight & Logistics Services Linked to Warehousing in Sharjah"
        description="Most freight problems start in the handover between storage and transport. OSS removes that handover by running warehousing in Hamriyah Free Zone alongside sea, air and road dispatch, so goods leave the warehouse straight into the chosen mode without a transfer between unrelated companies.

The right mix depends on the shipment. Road transport via the E311 and E611 covers deliveries across the UAE, sea freight through Sharjah's ports suits larger volumes, and air freight handles urgent consignments. Contracts are set by cargo type, urgency and destination, which helps businesses that ship regularly by more than one mode keep handling and timing consistent.

What a combined freight and logistics service includes:"
        features={[
          {
            image: "/images/services/tracking.png",
            title: "Barcode and RFID tracking",
            description:
              "Goods are scanned at every handling point, from the warehouse floor to final delivery.",
          },
          {
            image: "/images/services/logistic.png",
            title: "Multi-mode coordinators",
            description:
              "Staff plan trucking, sea and air legs, prepare the documents and schedule each dispatch.",
          },
          {
            image: "/images/services/track.webp",
            title: "Port, airport and road access",
            description:
              "The Hamriyah Free Zone site connects to Sharjah's ports, the region's airports and the E311 and E611 roads.",
          },
          {
            image: "/images/industries/boxes.png",
            title: "Any load size",
            description:
              "Parcels, pallets, containers and full truckloads can all be moved.",
          },
          {
            image: "/images/services/stock.png",
            title: "One contract, all modes",
            description:
              "Storage and every freight mode are covered by a single agreement.",
          },
        ]}
      />
      {/* SERVICES */}
      <ServiceGridSection
        eyebrow="Services"
        title="What Our Freight & Logistics Services Cover"
        services={[
          {
            title: "Sea Freight Dispatch",
            image: "/images/services/ocean-freight.webp",
            description:
              "Container and bulk shipments through UAE ports for international routes where volume and cost matter more than speed.",
          },
          {
            title: "Air Freight Dispatch",
            image: "/images/services/air-freight.webp",
            description:
              "Airport handling and air cargo for urgent, valuable or time-bound goods that cannot wait for a sailing.",
          },
          {
            title: "Inland and Cross-Emirate Trucking",
            image: "/images/services/inland-transport.webp",
            description:
              "Planned road deliveries linking our warehouse with ports, airports, factories and customer sites across the emirates.",
          },
          {
            title: "Customs and Shipping Documentation",
            image: "/images/services/bill-of-entry.webp",
            description:
              "Clearance papers and shipping documents for each leg prepared together to reduce delays at borders and ports.",
          },
          {
            title: "Tracking Across All Modes",
            image: "/images/services/shipment-tracking.webp",
            alt: "Cargo Service to Dubai by Open Yard Storage FZC",
            description:
              "One record of cargo status and transit progress, whether the goods are on a truck, a vessel or a flight.",
          },
          {
            title: "Combined Multi-Mode Coordination",
            image: "/images/logidtics-inspiration.webp",
            alt: "Freight & Logistics Services by Open Yard Storage FZC",
            description:
              "Sea, air and road can be mixed within one shipment plan, letting businesses match each part of the cargo to the mode that suits it while dealing with a single provider.",
          },
        ]}
      />

      <CardsFeatures
        eyebrow="Industries"
        title="Freight & Logistics Services by Sector"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "General Trading and Export",
            description:
              "Traders mix sea, air and road to move commodities to buyers at home and abroad.",
          },
          {
            image: "/images/locations/factory.webp",
            title: "Industrial Manufacturing",
            description:
              "Inputs arrive by road and sea, and finished goods leave on the mode that fits each order.",
          },
          {
            image: "/images/industries/protection.webp",
            title: "Healthcare and Pharmaceutical",
            description:
              "Urgent consignments can switch to air when road or sea would take too long.",
          },
          {
            image: "/images/services/online-store.png",
            title: "Retail and E-Commerce",
            description:
              "Stock is pulled from storage and sent out by whichever mode meets the sales deadline.",
          },
          {
            image: "/images/locations/oil.png",
            title: "Oil and Gas Support",
            description:
              "Project equipment and parts reach sites by the quickest workable combination of modes.",
          },
        ]}
      />

      <FreeZoneFeatureSection
        eyebrow="Free Zone Storage "
        title="Free Zone Storage at the Centre of the Supply Chain"
        description="Goods moving overseas or between emirates often change customs status along the way. With storage in Hamriyah Free Zone and the SAIF Zone nearby, duty-efficient handling becomes part of the same freight and logistics plan rather than an extra step arranged with someone else."
      />

      {/* STATS */}
      <StatsSection
        title="Our Operation at a Glance"
        subtitle="The warehousing, throughput and security that sit behind our sea, air and road freight."
        stats={[
          {
            value: 260000,
            suffix: "+",
            unit: "sq ft",
            label: "Total Managed Footprint",
            description: "Total storage area.",
          },
          {
            value: 140,
            suffix: "+",
            unit: "Clients",
            label: "Enterprise Client Base",
            description: "Trading, manufacturing and import-export businesses.",
          },
          {
            value: 12000,
            suffix: "+",
            unit: "Pallets",
            label: "Monthly Freight Throughput",
            description: "Moved out across all modes monthly.",
          },
          {
            value: 24,
            suffix: "/7",
            label: "Facility Security",
            description: "Continuous CCTV coverage and automatic fire suppression.",
          },
          {
            value: 3,
            unit: "Modes",
            label: "Route Coverage",
            description:
              "Three transport modes available from one Sharjah base.",
          },
        ]}
      />

      {/* ABOUT + TEAM */}
      <DualInfoSection
        items={[
          {
            title: "About Us",
            subtitle:
              "A Combined Logistics Provider Since 2006",
            description:
              "OSS has been a storage and logistics provider in the UAE since 2006 and has built its freight and logistics offer around one idea: the warehouse and the transport should be run together. Documents are turned around quickly, departures are planned from the warehouse, and handling is set to suit each destination. \n\n Clients get dedicated account management, scheduling that adapts to their orders, and a team that coordinates shipments across sea, air and road and across different destination countries.",
          },
          {
            title: "Our Team",
            subtitle: "People Who Plan Every Leg",
            description:
              "Dispatch coordinators, documentation specialists and warehouse technicians manage loading, paperwork and timing for cargo moving by truck, vessel and aircraft through UAE ports, airports and roads.",
          },
        ]}
      />

      {/* FAQ */}
      <FAQSection
        eyebrow="FAQ"
        title="Freight & Logistics Questions Answered"
        faqs={[
          {
            question: "What do OSS freight & logistics services include?",
            answer:
              "Warehousing in Sharjah plus sea, air and road freight and customs documentation, coordinated by one team so storage and transport work as a single service.",
          },
          {
            question:
              "Why use one provider for both storage and transport?",
            answer:
              "Fewer handovers mean fewer gaps in timing and paperwork. When the same team stores and dispatches the goods, delays between the warehouse and departure are easier to avoid.",
          },
          {
            question:
              "Can different parts of one shipment travel by different modes?",
            answer:
              "Yes. Some cargo can go by road, some by sea and urgent items by air, all planned within one shipment schedule.",
          },
          {
            question: "Does OSS handle trucking within the UAE?",
            answer:
              "Yes. Inland and cross-emirate trucking links our warehouse with ports, airports and business locations across the UAE.",
          },
          {
            question:
              "How is documentation handled when a shipment uses several modes?",
            answer:
              "Customs and shipping papers for each leg are prepared by the same team, which reduces the risk of missing or conflicting documents at ports, airports or checkpoints.",
          },
          {
            question: "What types of cargo can OSS move?",
            answer:
              "Most shipments we move by sea, air or road are trading commodities, industrial parts or palletized commercial goods. Non-hazardous goods are handled under standard procedures, while specialized items follow separate safety rules.",
          },
          {
            question: "Can I see where my cargo is across all modes?",
            answer:
              "Shipment status is recorded from dispatch through delivery, whichever mode is carrying the goods.",
          },
          {
            question:
              "What contract lengths are available?",
            answer:
              "Short-term monthly agreements cover occasional freight, and multi-year contracts suit businesses with recurring storage and transport needs.",
          },
          {
            question:
              "Can capacity grow during seasonal peaks?",
            answer:
              "Yes. Storage and freight capacity are adjusted to shipment volume, helping businesses through busy periods as well as steady ones.",
          },
          {
            question:
              "What safety standards does OSS apply?",
            answer:
              "Operations follow international supply chain safety standards, including certified equipment operators, defined documentation procedures and routine checks of facilities and vehicles.",
          },
        ]}
      />

      {/* CTA */}
      <CTASection
        title="Plan Storage and Transport with One Team"
        description="Whether you need a single transport mode or sea, air and road combined with warehousing, OSS can coordinate it from Sharjah. Contact our team with your cargo details and destinations for a schedule and quote."
        buttonText="Contact OSS for a Freight & Logistics Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Yard-for-Rent-in-Sharjah.webp"
      />
    </>
  );
}
