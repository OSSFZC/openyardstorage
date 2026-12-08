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
import { FiClock, FiShuffle, FiTrendingUp, FiDollarSign } from "react-icons/fi";

import useMeta from "../../hooks/useMeta";

export default function ShippingLogisticManagement() {
  useMeta(
    "Shipping & Logistic Management UAE | Openyard Storage FZC",
    "Openyard Storage FZC delivers shipping & logistic management solutions with warehousing, freight & customs support to keep your supply chain moving.Get a quote!",
  );

  return (
    <>
      {/* HERO */}
      <InnerHero
        eyebrow="Planning Every Leg of Your Supply Chain"
        title="Shipping and Logistic Management in the UAE"
        subtitle="OSS provides shipping & logistic management for businesses that want one team planning how their cargo is stored, moved, and delivered. Trading firms, manufacturers, and e-commerce businesses use OSS to plan inbound receiving, book transport, and schedule outbound delivery from one desk instead of briefing several separate vendors."
        buttonText="Request a Shipping & Logistic Management Consultation"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Yard-for-Rent-in-Sharjah.webp"
      />

      <TrustedSlider
        title="Used by Businesses Coordinating Multi-Step Supply Chains"
        description="Commodity trading firms, industrial manufacturers, FMCG distributors, and import-export operators use OSS for shipping & logistic management when they need one plan covering storage, freight bookings, and delivery dates."
      />

      {/* PROBLEM SECTION */}
      <ChallengeSection
        // subtitle="Navigating the Complexities of Shipping and Logistics?"
        title="How Poor Shipping and Logistic Management Disrupts Supply Chains"
        description="When no single party plans the whole shipment, shipping & logistic management tends to break down in four ways"
        // description2="Fragmented supply chains often result in loss of control, impacting your bottom line. At OpenYard Storage, we understand these pressing challenges deeply. Our tailored solutions in Shipping And Logistic Management streamline operations, enhance transparency, and strengthen your supply chain."
        rightTitle="problem statement"
        rightBg="#C5F7FF"
        cards={[
          {
            icon: FiClock,
            title: "Multiple disconnected vendors",
            text: "Separate storage, freight, and customs providers each work to their own plan, so handovers slip and nobody owns the timeline.",
          },
          {
            icon: FiShuffle,
            title: "No unified shipment visibility",
            text: "Status sits in different vendor systems, so planners cannot confirm where cargo is or when it will arrive.",
          },
          {
            icon: FiTrendingUp,
            title: "Unclear accountability for cargo",
            text: "Every extra third party in the chain is another handover where goods can be damaged, mislaid, or held up.",
          },
          {
            icon: FiDollarSign,
            title: "Higher administrative overhead: ",
            text: "Several contracts, invoices, and contacts per shipment add management time that does not move cargo any faster.",
          },
        ]}
      />

      <LeftalignedCards
        // eyebrow="OSS Shipping & Logistic Management"
        // title="Comprehensive Solutions for Every Step of the Supply Chain"
        title="One Plan for Storage, Freight, and Delivery"
        description="OSS answers each problem by running the full chain through its own shipping & logistic management team:"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "Single Point of Coordination",
            description:
              "One OSS team plans storage, freight, and delivery, so every shipment has a single owner.",
          },
          {
            image: "/images/services/truck.png",
            title: "Unified Tracking",
            description:
              "The OSS WMS follows each consignment from warehouse location to delivery confirmation in one record.",
          },
          {
            image: "/images/services/warehouseicon.png",
            title: "Fewer Handovers",
            description:
              "Goods stay with OSS from the warehouse floor to the destination, cutting third-party transfers.",
          },
          {
            image: "/images/locations/administrative.png",
            title: "Reduced Administrative Load",
            description:
              "One contract and one account contact cover storage, freight bookings, and delivery.",
          },
        ]}
      />

      {/* SOLUTIONS */}
      <FeatureSection
        eyebrow="How OSS Manages Shipments"
        title="Shipping and Logistic Management Under One Provider"
        subtitle="OSS runs shipping & logistic management as a single planned service: warehousing, freight coordination across sea, air, and road, and delivery scheduling are organised by one team. Businesses no longer need to brief a storage provider, a freight forwarder, and a delivery company separately for the same consignment.
Each shipping & logistic management plan is built around cargo type, shipment volume, and delivery timeline, so the coordination follows how the client's supply chain actually runs rather than a fixed template."
        description="What each client gets from the OSS shipping & logistic management model"
        features={[
          {
            image: "/images/services/tracking.png",
            title: "Barcode and RFID tracking ",
            description:
              "each handling point is scanned and recorded, giving planners a current stock and shipment position.",
          },
          {
            image: "/icons/timely-Delivery.png",
            title: "Trained logistics coordinators ",
            description:
              "each account is handled by staff who know the client's cargo, schedules, and delivery requirements.",
          },
          {
            image: "/images/services/track.webp",
            title: "Highway access ",
            description:
              "the E311 and E611 corridors give planners direct road links for regional distribution.",
          },
          {
            image: "/images/services/time-manager.webp",
            title: "Flexible scheduling ",
            description:
              "shipping & logistic management plans are adjusted for seasonal demand and changing order volumes.",
          },
          {
            image: "/icons/Real-time.png",
            title: "End-to-end coordination ",
            description:
              "receiving, storage, and dispatch are planned as one flow, with no extra transfer points in between.",
          },
        ]}
      />

      {/* SERVICES */}
      <ServiceGridSection
        eyebrow="Our Services"
        title="Shipping & Logistic Management Offerings"
        services={[
          {
            title: "Centralized Freight Coordination",
            image: "/images/services/flexible-yard.webp",
            alt:"Freezone Storage Space in Sharjah by Open Yard Storage FZC",
            description:
              "Shipping and logistic management that puts warehousing and transport bookings under one contract and one planning team.",
          },
          {
            title: "Cross-Docking and Distribution",
            image: "/images/services/cross-docking.webp",
            alt:"Warehouse Companies in UAE by Open Yard Storage FZC",
            description:
              "Where a shipment does not need storage, OSS plans it straight from inbound arrival to outbound delivery, saving handling steps.",
          },
          {
            title: "Customs and Documentation Support",
            image: "/images/locations/customer-support.webp",
            alt: "Shipping and Logistic Management by Open Yard Storage FZC",
            description:
              "Customs paperwork is planned alongside the freight booking, so clearance and delivery are not handled as separate jobs.",
          },
          {
            title: "Logistics Reporting and Visibility",
            image: "/images/services/shipment-tracking.webp",
            alt: "Cargo Service to Dubai by Open Yard Storage FZC",
            description:
              "Clients see cargo location and delivery status across every leg, with reports drawn from the same WMS records.",
          },
          {
            title: "Fleet and Route Scheduling",
            image: "/images/locations/fleet-reoute.webp",
            alt: "Shipping and Logistic Management by Open Yard Storage FZC",
            description:
              "Transport is planned against delivery dates, covering both scheduled runs and on-demand dispatch.",
          },
          {
            title: "Inventory and Storage Integration",
            image: "/images/services/security.webp",
            alt: "Storage Space in Sharjah by Open Yard Storage FZC",
            description:
              "Warehousing sits inside the same shipping & logistic management plan, so stock levels feed directly into dispatch decisions.",
          },
        ]}
      />
      <CardsFeatures
        eyebrow="Sector-Specific Logistics Planning"
        title="Shipping & Logistic Management Across Five Business Sectors"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "FMCG and General Trading",
            description:
              "Freight and storage are planned around regular product replenishment cycles.",
          },
          {
            image: "/images/services/truck.png",
            title: "Industrial Manufacturing",
            description:
              "Inbound raw materials and outbound machinery are booked against production and delivery dates.",
          },
          {
            image: "/images/services/online-store.png",
            title: "Retail and E-Commerce",
            description:
              "Shipping & logistic management plans are scaled up for peak sales periods and back down afterwards.",
          },
          {
            image: "/images/locations/construction.png",
            title: "Construction and Infrastructure",
            description:
              "Heavy materials and equipment are released from storage to match site schedules.",
          },
          {
            image: "/images/services/world.webp",
            title: "Import and Export Operators",
            description:
              "One coordinator for storage, customs, and freight shortens the chain for international cargo.",
          },
        ]}
      />

      <FreeZoneFeatureSection
        eyebrow="Free Zone Storage "
        title="Free Zone Coordination Within Shipping & Logistic Management"
        description="International trade adds customs and duty steps to every shipment, so shipping & logistic management has to plan for them. OSS manages storage and freight close to the SAIF Zone and Hamriyah Free Zone, building duty-efficient handling into the same logistics contract instead of arranging it separately."
      />

      {/* STATS */}
      <StatsSection
        title="Numbers Behind OSS Logistics Management"
        subtitle="Operating figures from the warehousing and transport network that OSS plans and manages."
        stats={[
          {
            value: 260000,
            suffix: "+",
            unit: "sq ft",
            label: "Total Managed Footprint",
            description: "Of storage space planned and managed by OSS.",
          },
          {
            value: 140,
            suffix: "+",
            unit: "Clients",
            label: "Enterprise Client Base",
            description: "Manufacturers, traders, and retailers using OSS logistics.",
          },
          {
            value: 99.9,
            suffix: "%",
            decimals: 1,
            label: "On-Time Delivery Rate",
            description: "Across coordinated shipping and logistics contracts.",
          },
          {
            value: 12000,
            suffix: "+",
            unit: "Pallets",
            label: "Monthly Freight Throughput",
            description: "Handled through OSS receiving and dispatch each month.",
          },
          {
            value: 24,
            suffix: "/7",
            label: "Facility Security",
            description: "CCTV monitoring and automated fire suppression at OSS sites.",
          },
        ]}
      />

      {/* ABOUT + TEAM */}
      <DualInfoSection
        items={[
          {
            title: "About Us",
            subtitle: "Shipping & Logistic Management Experience in the UAE",
            description:
              "OSS has worked as a storage and logistics provider in the UAE since 2006, offering shipping & logistic management that brings warehousing, freight, and delivery into one service. OSS invests in fleet coordination, digital tracking systems, and trained dispatch staff so that plans hold from receiving through to delivery.\n\n Clients using OSS for shipping & logistic management get a dedicated account manager, flexible contract terms, and a logistics team that coordinates each step of the supply chain.",
          },
          {
            title: "Our Team",
            subtitle: "Staff Coordinating Every Step of the Logistics Chain",
            description:
              "Shipping & logistic management at OSS is carried out by dispatch coordinators, warehouse technicians, and logistics analysts who plan storage placement, route schedules, and delivery confirmation as one process.",
          },
        ]}
      />

      {/* FAQ */}
      <FAQSection
        eyebrow="FAQ"
        title="Common Questions About Shipping & Logistic Management"
        faqs={[
          {
            question:
              "What does shipping & logistic management with OSS include?",
            answer:
              "OSS plans and runs warehousing, freight coordination, customs documentation, and delivery scheduling under one contract, so businesses do not manage a separate provider for each step.",
          },
          {
            question:
              "How is cargo tracked across the shipping & logistic management process?",
            answer:
              "Every item is barcode-logged in a cloud-based WMS, so storage position, transit status, and delivery confirmation sit in one system that clients can check.",
          },
          {
            question:
              "Which cargo types can OSS plan and manage?",
            answer:
              "OSS manages general trading commodities, industrial equipment, machinery, and palletized commercial goods within its logistics plans. Standard procedures cover non-hazardous goods, and specialized cargo is handled under separate safety procedures.",
          },
          {
            question:
              "Can a shipping & logistic management plan include both scheduled and on-demand freight?",
            answer:
              "Yes. Regular shipments run on fixed schedules, and urgent consignments can be dispatched on demand within the same plan.",
          },
          {
            question:
              "What contract terms are available for shipping & logistic management?",
            answer:
              "OSS offers short-term monthly agreements suited to seasonal needs and multi-year contracts for steady, ongoing logistics requirements.",
          },
          {
            question:
              "Why does managing logistics through one provider cut costs?",
            answer:
              "Fewer contracts, invoices, and handovers mean less administrative work and fewer of the delays that come from coordinating several vendors.",
          },
          {
            question:
              "Can shipping & logistic management scale during peak demand periods?",
            answer:
              "Yes. Storage and freight capacity are planned around order volume, so plans can be expanded for seasonal or high-demand periods.",
          },
          {
            question:
              "Are customs and free zone steps part of the logistics plan?",
            answer:
              "Yes. OSS coordinates storage and freight near the SAIF Zone and Hamriyah Free Zone within the same contract, helping limit delays between customs clearance and delivery.",
          },
          {
            question:
              "How is cargo kept secure during shipping & logistic management?",
            answer:
              "OSS facilities are protected by 24/7 video monitoring, alarm systems, biometric and card-based access control, and fire suppression systems approved by Civil Defense.",
          },
          {
            question:
              "What operating standards apply to OSS logistics management?",
            answer:
              "OSS works to international supply chain safety standards, with certified equipment operators, set health and safety protocols, and regular checks on its facilities and fleet.",
          },
        ]}
      />

      {/* CTA */}
      <CTASection
        title="Simplify Your Supply Chain with One Logistics Partner"
        description="Whether you need freight coordination, integrated warehousing, or complete shipping & logistic management, OSS has the facilities and team to plan and run it. Send OSS your shipment details to receive a logistics plan and quote."
        buttonText="Contact OSS for a Shipping & Logistic Management Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Explore-More.webp"
      />
    </>
  );
}
