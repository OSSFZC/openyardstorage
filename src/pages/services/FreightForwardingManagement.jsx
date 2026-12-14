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
import FreeZoneFeatureSection from "../../components/FreeZoneFeatureSection";
import { FiPackage, FiClock, FiFileText, FiEye } from "react-icons/fi";

import useMeta from "../../hooks/useMeta";
import { pageMeta } from "../../data/pageMeta";
import CardsFeatures from "../../components/CardsFeatures";

export default function FreightForwardingManagement() {
  useMeta(pageMeta["/services/freight-forwarding-management"].title, pageMeta["/services/freight-forwarding-management"].description);

  return (
    <>
      {/* HERO */}
      <InnerHero
        eyebrow="Planning and Control for Every Shipment"
        title="Freight Forwarding Management Backed by Sharjah Storage"
        subtitle="OSS handles freight forwarding management from planning to dispatch: cargo is held in secure Sharjah storage, documents are prepared in step with it, and sea or air bookings are scheduled and monitored by one coordinating team."
        buttonText="Request a Freight Forwarding Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Yard-for-Rent-in-Sharjah.webp"
      />

      <TrustedSlider
        title="Used by Businesses That Want One Team in Charge of Their Freight"
        description="Exporters, manufacturers with repeat overseas orders and import-export traders hand OSS the day-to-day running of their shipments, from deciding when stock is released to keeping track of it on the way."
      />

      {/* PROBLEM SECTION */}
      <ChallengeSection
        // subtitle="Navigating Challenges, Delivering Solutions"
        title="Why Freight Forwarding Needs Active Management, Not Just Bookings"
        description="When nobody owns the whole shipment from warehouse to destination, businesses usually see four recurring problems:"
        // description2="Good freight management is mostly about fewer handovers and earlier decisions."
        rightTitle="Problem statement"
        rightBg="#C5F7FF"
        cards={[
          {
            icon: FiPackage,
            title: "No Single Owner of the Shipment",
            text: "Storage, trucking and freight are each handled by someone different, so no one is responsible when cargo stalls between steps.",
          },
          {
            icon: FiClock,
            title: "Reactive Scheduling",
            text: "Releases are arranged at the last minute, which leads to missed cut-offs and rushed loading.",
          },
          {
            icon: FiFileText,
            title: "Documents Prepared Too Late",
            text: "Paperwork started after cargo has left storage is more likely to contain errors that hold the shipment at the port.",
          },
          {
            icon: FiEye,
            title: "Little Oversight After Dispatch",
            text: "Without anyone monitoring the shipment, problems are often noticed only when the consignee asks where it is.",
          },
        ]}
      />

      <LeftalignedCards
        title="How OSS Manages the Shipment From Start to Finish"
        description="Our freight forwarding management approach covers each of these:"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "A single point of contact",
            description:
              "One account contact oversees storage, documents and booking for your shipments.",
          },
          {
            image: "/images/locations/schedule.png",
            title: "Planned release schedule",
            description:
              "Dispatch dates are set in advance around sailing and flight cut-offs.",
          },
          {
            image: "/images/services/offer.webp",
            title: "Documents prepared early",
            description:
              "Export paperwork is built while the cargo is still in storage, not after it leaves.",
          },
          {
            image: "/icons/Real-time.png",
            title: "Monitored after dispatch",
            description:
              "Shipment status is followed from Sharjah storage through to arrival at destination.",
          },
        ]}
      />
      {/* SOLUTIONS */}
      <FeatureSection
        eyebrow="How We Manage It"
        title="Freight Forwarding Management That Starts in the Warehouse"
        subtitle="Most shipping problems begin before cargo leaves storage: stock released late, documents incomplete, or a booking made without checking what is actually ready. OSS manages freight from the warehouse stage, so the people holding your inventory are the same people planning its sea or air movement. Each contract is set up around cargo type, how often you ship and where to, and our coordinators use that plan to time releases, prepare paperwork and confirm bookings. For businesses shipping regularly to several destinations, this gives one consistent process instead of a new arrangement for every order."
        description="What a managed freight forwarding service from OSS includes:"
        features={[
          {
            image: "/images/services/tracking.png",
            title: "Barcode and RFID tracking",
            description:
              "Each handling step is recorded, giving coordinators an accurate picture of what is ready to ship.",
          },
          {
            image: "/images/services/logistic.png",
            title: "Trained freight coordinators",
            description:
              "Coordinators plan loads, check documents and confirm dispatch times for every outbound shipment.",
          },
          {
            image: "/images/services/track.webp",
            title: "Port and airport connectivity",
            description:
              "Quick road access to departure points keeps the warehouse-to-port leg short and easier to plan.",
          },
          {
            image: "/images/industries/boxes.png",
            title: "Flexible shipment sizes",
            description:
              "Single parcels and full pallet loads are planned within the same schedule.",
          },
          {
            image: "/images/services/stock.png",
            title: "Consolidated warehousing and dispatch",
            description:
              "One contract and one team cover storage and freight.",
          },
        ]}
      />

      {/* SERVICES */}
      <ServiceGridSection
        eyebrow="Managed Services"
        title="What Our Freight Forwarding Management Covers"
        services={[
          {
            title: "Inventory Staging and Consolidation",
            image: "/images/warehouse.webp",
            alt: "International Logistics and Transport by Open Yard Storage FZC",
            description:
              "Stock is held in Sharjah and grouped into shipments according to the agreed dispatch plan.",
          },
          {
            title: "Document Control",
            image: "/images/services/bill-of-entry.webp",
            alt: "Forwarding Freight Companies  by Open Yard Storage FZC",
            description:
              "Export and customs paperwork is assembled while cargo is in storage and reviewed before release, reducing holds at the port or airport.",
          },
          {
            title: "Release and Transfer Planning",
            image: "/images/services/security.webp",
            description:
              "Warehouse releases and the transfer to port are scheduled together, so cargo arrives in time for its booking.",
          },
          {
            title: "Right-Sized Capacity",
            image: "/images/services/logistics.webp",
            alt: "Right-Sized Capacity - freight forwarding management in UAE",
            description:
              "Storage and freight space are planned around each shipment, so you pay only for what the cargo actually needs.",
          },
          {
            title: "Shipment Monitoring and Reports",
            image: "/images/services/maintenance.webp",
            description:
              "Coordinators follow each consignment after dispatch and report its status through to international arrival.",
          },
          {
            title: "Planned Sea and Air Mix",
            image: "/images/services/ocean-freight.webp",
            description:
              "Bulk cargo by sea and urgent items by air can be planned together within one freight forwarding management plan.",
          },
        ]}
      />

      <CardsFeatures
        eyebrow="Sectors We Manage Freight For"
        title="Managed Freight Across Five Business Sectors"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "General Trading and Export",
            description:
              "Regular commodity exports follow a planned release and booking cycle.",
          },
          {
            image: "/images/locations/factory.webp",
            title: "Industrial Manufacturing",
            description:
              "Production output is scheduled onto freight slots as orders are completed.",
          },
          {
            image: "/images/industries/protection.webp",
            title: "Healthcare and Pharmaceutical",
            description:
              "Sensitive goods stay in controlled storage until their planned dispatch.",
          },
          {
            image: "/images/services/online-store.png",
            title: "Retail and E-Commerce",
            description:
              "Replenishment shipments are planned well ahead of peak sales periods.",
          },
          {
            image: "/images/locations/oil.png",
            title: "Oil and Gas Support",
            description:
              "Urgent parts and equipment are prioritised to match active project schedules.",
          },
        ]}
      />

      <FreeZoneFeatureSection
        eyebrow="Free Zone Coordination"
        title="Free Zone Handling Built Into Freight Management"
        description="Duty and customs status affect when cargo can move, so they need to be part of the shipment plan from the start. With OSS storage near the SAIF Zone and Hamriyah Free Zone, duty-efficient handling is managed within the same storage and dispatch process as the rest of the shipment."
      />

      {/* STATS */}
      <StatsSection
        title="Scale of the Operation We Manage"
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
            description: "Manufacturers, traders and exporters under active contracts.",
          },
          {
            value: 12000,
            suffix: "+",
            unit: "Pallets",
            label: "Monthly Freight Throughput",
            description: "Pallets planned, processed and dispatched each month.",
          },
          {
            value: 24,
            suffix: "/7",
            label: "Facility Security",
            description: "Continuous video monitoring backed by automated fire suppression.",
          },
          {
            value: 2,
            unit: "Modes",
            label: "Route Coverage",
            description:
              "Sea and air freight coordinated under one management plan.",
          },
        ]}
      />
      {/* ABOUT + TEAM */}
      <DualInfoSection
        items={[
          {
            title: "About Us",
            subtitle: "Managing Freight Alongside Storage Since 2006",
            description:
              "OSS has provided storage and logistics in the UAE since 2006 and has built its freight forwarding work on that warehousing base, together with sea and air freight services. Prompt documentation, releases timed to port bookings and handling planned for each destination are standard parts of how every shipment is managed. \n\n Clients have a dedicated account manager who keeps track of their shipments, schedules that can change with demand, and a logistics team that coordinates cargo to many destination countries.",
          },
          {
            title: "Our Team",
            subtitle: "The Team That Plans and Runs Your Shipments",
            description:
              "Freight forwarding management at OSS is carried out by dispatch coordinators who plan the schedule, documentation specialists who prepare export paperwork, and warehouse technicians who handle loading for shipments leaving through Sharjah's ports and airports.",
          },
        ]}
      />

      {/* FAQ */}
      <FAQSection
        eyebrow="FAQ"
        title="Questions About Freight Forwarding Management"
        faqs={[
          {
            question:
              "What does freight forwarding management include at OSS?",
            answer:
              "It covers storage in Sharjah, release planning, export documentation, sea and air freight bookings and status tracking, all coordinated by one team.",
          },
          {
            question:
              "Who is my point of contact for managed shipments?",
            answer:
              "Clients work with a dedicated account manager who coordinates with the OSS dispatch and documentation staff on their behalf.",
          },
          {
            question:
              "When are export documents prepared?",
            answer:
              "Paperwork and customs clearance coordination start while cargo is still in storage, so the file can be checked before dispatch.",
          },
          {
            question: "Can sea and air freight be planned together?",
            answer:
              "Yes. A single plan can send bulk cargo by sea and urgent items by air, both coordinated by OSS.",
          },
          {
            question:
              "How are dispatch dates decided?",
            answer:
              "Releases are planned around your order schedule and the cut-off times of the selected sailing or flight, rather than booked at the last minute.",
          },
          {
            question: "What cargo can OSS manage?",
            answer:
              "OSS manages general trading commodities, industrial components and palletized commercial goods. Non-hazardous goods follow standard handling, and specialized items follow separate safety procedures.",
          },
          {
            question:
              "How will I know where my shipment is?",
            answer:
              "OSS tracks each shipment digitally from storage through to arrival at destination and shares status updates with you.",
          },
          {
            question:
              "Are managed shipments available on short contracts?",
            answer:
              "Yes. OSS offers monthly agreements for occasional shipments and multi-year contracts for businesses with steady storage and freight volumes.",
          },
          {
            question:
              "How is free zone handling managed?",
            answer:
              "With storage near the SAIF Zone and Hamriyah Free Zone, duty-efficient handling is planned as part of the storage and dispatch process.",
          },
          {
            question:
              "What standards apply to managed shipments?",
            answer:
              "OSS follows international supply chain safety standards, with certified equipment operators, defined documentation procedures and regular facility checks.",
          },
        ]}
      />

      {/* CTA */}
      <CTASection
        title="Hand Your Shipments to One Coordinating Team"
        description="Whether you want OSS to manage storage only or the full chain from Sharjah warehouse to sea or air dispatch, our team can plan and run it for you. Contact OSS to discuss your freight forwarding management requirements and receive a quote for storage and shipping."
        buttonText="Contact OSS for a Freight Forwarding Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Yard-for-Rent-in-Sharjah.webp"
      />
    </>
  );
}
