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
  FiClock,
  FiMessageSquare,
  FiDollarSign,
  FiUsers,
} from "react-icons/fi";

import useMeta from "../../hooks/useMeta";

export default function ForwardingFreightCompanies() {
  useMeta(
    "Forwarding Freight Companies in UAE | Openyard Storage FZC",
    "Reliable logistics start with the right partner. Openyard Storage FZC offers forwarding freight companies solutions for secure cargo movement. Enquire today!",
  );

  return (
    <>
      {/* HERO */}
      <InnerHero
        eyebrow="What Forwarders Should Expect From a Storage Partner"
        title="Storage and Freight Support for Forwarding Freight Companies"
        subtitle="OSS gives forwarding freight companies a warehouse in Hamriyah Free Zone that works as their own staging point, with sea and air freight booked by the same team, so client cargo moves from storage to the port or airport without a second vendor in between."
        buttonText="Request a Freight Forwarding Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Yard-for-Rent-in-Sharjah.webp"
      />

      <TrustedSlider
        title="Chosen by Forwarders and Customs Brokers"
        description="Forwarding businesses and customs brokers use OSS as a back-office warehouse: a place to receive client cargo, hold it securely and release it for export once the booking is confirmed."
      />

      {/* PROBLEM SECTION */}
      <ChallengeSection
        // subtitle="Facing Freight Management Challenges?"
        title="What Goes Wrong When Forwarding Freight Companies Rely on Ad Hoc Storage"
        description="Forwarders who rent space job by job, instead of working with one storage partner, tend to run into the same four issues:"
        // description2="Choosing a storage partner is part of choosing how reliably client cargo will move."
        rightTitle="Problem statement"
        rightBg="#C5F7FF"
        cards={[
          {
            icon: FiClock,
            title: "Two Vendors for One Shipment",
            text: "When the warehouse and the freight booking sit with different companies, every handover between them adds a wait before cargo reaches the quay or the airport.",
          },
          {
            icon: FiMessageSquare,
            title: "Release Dates That Keep Moving",
            text: "Without a regular storage partner, each job is booked from scratch and loading slots are hard to promise to the shipper.",
          },
          {
            icon: FiDollarSign,
            title: "Paperwork Gaps Between Parties",
            text: "When invoices, packing lists and export declarations pass through several hands, one mismatch can hold a forwarder's client cargo at the port.",
          },
          {
            icon: FiUsers,
            title: "No Record After Gate-Out",
            text: "Once a pallet leaves a third-party warehouse, the forwarder often has no handling record to share when the client asks where it is.",
          },
        ]}
      />

      <LeftalignedCards
        title="What to Look For, and How OSS Covers It"
        description="When comparing storage partners, forwarders usually check four things:"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "One team for storage and freight",
            description:
              "receiving, storage and onward booking are handled by the same OSS coordinators.",
          },
          {
            image: "/images/locations/schedule.png",
            title: "Predictable release windows",
            description:
              "regular volumes are planned against agreed dispatch dates rather than booked job by job.",
          },
          {
            image: "/images/services/offer.webp",
            title: "Paperwork checked before dispatch",
            description:
              "export documents are prepared alongside the cargo so the file is ready before it leaves storage.",
          },
          {
            image: "/icons/Real-time.png",
            title: "A handling history you can share",
            description:
              "status updates from Sharjah storage onward give forwarders something concrete to pass on to their clients.",
          },
        ]}
      />

      {/* SOLUTIONS */}
      <FeatureSection
        eyebrow="Why Forwarders Choose OSS"
        title="A Warehouse That Works as an Extension of Your Forwarding Desk"
        subtitle="Most forwarding freight companies do not want to run a warehouse, but they still need somewhere dependable to receive, check and hold client cargo before it ships. OSS fills that gap: goods arrive at our Hamriyah Free Zone facility, are logged into the warehouse system, and stay there until the forwarder confirms the sea or air booking.

Each arrangement is set up around the forwarder's cargo profile, how often they ship and where the cargo is going. For a forwarder handling several shippers at once, that means every client's goods are stored, labelled and released the same way, which makes it easier to keep promises on cut-off dates and to answer client queries quickly."
        description="What forwarders gain from using OSS as their storage and dispatch partner:"
        features={[
          {
            image: "/images/services/tracking.png",
            title: "Barcode and RFID tracking",
            description:
              "client cargo is scanned on receipt, during storage and at release, so every movement is recorded against the right shipment.",
          },
          {
            image: "/images/services/logistic.png",
            title: "Trained freight coordinators",
            description:
              "coordinators prepare the paperwork, load plan and dispatch timing for each consolidated shipment.",
          },
          {
            image: "/images/services/track.webp",
            title: "Port and airport connectivity",
            description:
              "road links from Hamriyah to Sharjah's ports and the region's airports keep the transfer leg short.",
          },
          {
            image: "/images/industries/boxes.png",
            title: "Flexible shipment sizes",
            description:
              "a few cartons for one shipper and full pallets for another can be held side by side.",
          },
          {
            image: "/images/services/stock.png",
            title: "Consolidated warehousing and dispatch",
            description:
              "one agreement covers both the storage and the freight booking.",
          },
        ]}
      />

      {/* SERVICES */}
      <ServiceGridSection
        eyebrow="Forwarder Services"
        title="What OSS Handles on Behalf of Forwarding Freight Companies"
        services={[
          {
            title: "Multi-Client Cargo Consolidation",
            image: "/images/warehouse.webp",
            alt: "International Logistics and Transport by Open Yard Storage FZC",
            description:
              "Cargo from several of your shippers can be received, held and grouped in Sharjah until there is enough to fill a container or air shipment.",
          },
          {
            title: "Export Documentation Support",
            image: "/images/services/bill-of-entry.webp",
            alt: "Forwarding Freight Companies  by Open Yard Storage FZC",
            description:
              "Commercial invoices, packing lists and export declarations are prepared and checked with the cargo, so forwarders are not chasing documents at cut-off.",
          },
          {
            title: "Warehouse-to-Port Coordination",
            image: "/images/services/security.webp",
            alt: "Storage Space in Sharjah by Open Yard Storage FZC",
            description:
              "Release from the warehouse is timed to the vessel or flight booking, so client cargo does not wait at the terminal or miss its cut-off.",
          },
          {
            title: "Pay-for-Use Storage",
            image: "/images/services/logistics.webp",
            alt: "International Shipping Forwarder by Open Yard Storage FZC",
            description:
              "Space is matched to the volume of client cargo on hand, so forwarders are not paying for empty racking between busy periods.",
          },
          {
            title: "Status Reports for Your Clients",
            image: "/images/services/maintenance.webp",
            description:
              "Tracking updates from storage onward can be passed straight to shippers, helping forwarders answer cargo queries without extra calls.",
          },
          {
            title: "Split Sea and Air Shipments",
            image: "/images/services/air-freight.webp",
            alt: "International Shipping Forwarder by Open Yard Storage FZC",
            description:
              "A forwarder can send the bulk of a client order by sea and the urgent part by air, both arranged from the same OSS stock.",
          },
        ]}
      />

      <CardsFeatures
        eyebrow="Sectors Behind Our Forwarders' Cargo"
        title="The Cargo Forwarders Bring to OSS, by Sector"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "General Trading and Export",
            description:
              "mixed commodity orders from trading houses are grouped and released to match vessel schedules.",
          },
          {
            image: "/images/locations/factory.webp",
            title: "Industrial Manufacturing",
            description:
              "spare parts and finished goods are held until the forwarder confirms the export booking.",
          },
          {
            image: "/images/industries/protection.webp",
            title: "Healthcare and Pharmaceutical",
            description:
              "sensitive client goods are kept in controlled storage until the onward flight or sailing.",
          },
          {
            image: "/images/services/online-store.png",
            title: "Retail and E-Commerce",
            description:
              "seasonal stock for retail shippers is staged ahead of peak periods and released in batches.",
          },
          {
            image: "/images/locations/shipped.png",
            title: "Freight Forwarding and Logistics",
            description:
              "forwarding freight companies group cargo from several shippers here before onward dispatch.",
          },
        ]}
      />

      <FreeZoneFeatureSection
        eyebrow="Free Zone Advantage"
        title="Free Zone Location Benefits for Forwarding Freight Companies"
        description="Forwarders moving client cargo in and out of the UAE need storage where customs status is easy to manage. Because OSS is located near both the SAIF Zone and Hamriyah Free Zone, forwarders can keep duty-efficient handling within the same storage and dispatch arrangement instead of setting it up separately for each client."
      />

      {/* STATS */}
      <StatsSection
        title="OSS in Figures for Forwarders"
        subtitle="The capacity and coverage forwarding businesses work with"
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
            description:
              "Forwarders, traders and manufacturers among them.",
          },
          {
            value: 12000,
            suffix: "+",
            unit: "Pallets",
            label: "Monthly Freight Throughput",
            description: "Pallets moved in and out each month.",
          },
          {
            value: 24,
            suffix: "/7",
            label: "Facility Security",
            description: "Camera surveillance and automatic fire suppression protect client cargo.",
          },
          {
            value: 2,
            unit: "Modes",
            label: "Route Coverage",
            description:
              "Sea and air freight options for client cargo leaving Sharjah.",
          },
        ]}
      />

      {/* ABOUT + TEAM */}
      <DualInfoSection
        items={[
          {
            title: "About Us",
            subtitle:
              "Forwarding Support Backed by Warehousing Since 2006",
            description:
              "OSS has run storage and logistics operations in the UAE since 2006, and the habits forwarders value come from that experience: documents prepared promptly, warehouse releases timed to port bookings, and cargo handled according to where it is going. \n\n Forwarding freight companies that store with OSS work with a dedicated account manager, can adjust schedules as client orders change, and rely on a team used to grouping cargo bound for many different countries.",
          },
          {
            title: "Our Team",
            subtitle:
              "The People Who Receive, Store and Release Your Client Cargo",
            description:
              "Dispatch coordinators, documentation specialists and warehouse technicians share the work for forwarding clients: checking cargo in, preparing export documents, planning loads and booking release slots for Sharjah's ports and airports.",
          },
        ]}
      />

      {/* FAQ */}
      <FAQSection
        eyebrow="FAQ"
        title="Questions Forwarding Freight Companies Ask Before Choosing OSS"
        faqs={[
          {
            question: "Why would a forwarding company use OSS instead of its own warehouse?",
            answer:
              "Running a warehouse ties up staff and space. OSS provides storage together with sea and air freight coordination, so forwarders get a staging point and dispatch support without operating a facility themselves.",
          },
          {
            question:
              "Can OSS hold cargo for several of my shippers at the same time?",
            answer:
              "Yes. Forwarding freight companies use OSS warehousing to receive and consolidate cargo from multiple clients before it is dispatched onward.",
          },
          {
            question:
              "Which export documents does OSS help forwarders prepare?",
            answer:
              "OSS coordinates export paperwork and customs clearance documents as part of the dispatch process. The exact documents depend on the cargo and destination, so confirm your requirements with the team when booking.",
          },
          {
            question:
              "Can one client order be split between sea and air freight?",
            answer:
              "Yes. Forwarders can send the bulk of an order by sea and move urgent items by air, with both legs arranged through OSS.",
          },
          {
            question: "What kinds of client cargo can forwarders store with OSS?",
            answer:
              "General trading goods, industrial components and palletized commercial cargo are typical. Non-hazardous goods follow standard handling, while specialized items are handled under separate safety procedures.",
          },
          {
            question: "How can I keep my own clients updated on cargo status?",
            answer:
              "OSS records cargo movements through its tracking system from storage to destination, and forwarders can share those status updates with their shippers.",
          },
          {
            question:
              "Do I need a long-term contract to store client cargo?",
            answer:
              "No. OSS offers monthly agreements for forwarders with occasional volumes, as well as multi-year contracts for those with regular storage and freight needs.",
          },
          {
            question:
              "Does being near the free zones help forwarders?",
            answer:
              "OSS is located near the SAIF Zone and Hamriyah Free Zone, which lets forwarders build duty-efficient handling into the storage and dispatch arrangement.",
          },
          {
            question:
              "What happens to my storage space when client volumes rise or fall?",
            answer:
              "Space is adjusted to the volume of cargo you are handling, so forwarders can scale up for busy seasons and back down afterwards.",
          },
          {
            question:
              "What should forwarders check about a storage partner's operating standards?",
            answer:
              "Ask how cargo is handled, documented and protected. OSS works to international supply chain safety standards, with certified equipment operators, set documentation procedures and regular facility inspections.",
          },
        ]}
      />

      {/* CTA */}
      <CTASection
        title="Give Your Client Cargo a Dependable Base in Sharjah"
        description="If your forwarding business needs a reliable place to receive and hold client cargo, or a partner that can also book the sea and air legs, OSS can support forwarding freight companies of every size. Get in touch with the team to discuss your volumes and receive a storage and dispatch quote."
        buttonText="Contact OSS for a Freight Forwarding Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Yard-for-Rent-in-Sharjah.webp"
      />
    </>
  );
}
