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
import CardsFeatures from "../../components/CardsFeatures";

export default function FreightForwardingCompaniesSharjah() {
  useMeta(
    "Freight Forwarding Companies in Sharjah | Openyard Storage FZC",
    "Keep shipments moving with Openyard Storage FZC, trusted by freight forwarding companies in Sharjah for seamless cargo handling & logistics support. Get a quote!",
  );

  return (
    <>
      {/* HERO */}
      <InnerHero
        eyebrow="Local Storage for Sharjah Forwarders"
        title="Storage Support for Freight Forwarding Companies in Sharjah"
        subtitle="OSS gives freight forwarding companies in Sharjah a local warehouse in Hamriyah Free Zone with sea and air freight coordination attached. Cargo can be received, held and released for export from within the emirate, close to Sharjah's ports and with access to the E311 and E611 roads, without being passed between separate storage and freight vendors."
        buttonText="Request a Sharjah Storage Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Yard-for-Rent-in-Sharjah.webp"
      />

      <TrustedSlider
        title="Relied On by Forwarders Operating in Sharjah"
        description="Forwarders, customs brokers and logistics firms based in and around Sharjah use OSS to keep client cargo near the ports they ship from, instead of trucking it in from storage elsewhere in the UAE."
      />

      {/* PROBLEM SECTION */}
      <ChallengeSection
        // subtitle="Where Sharjah forwarders lose time"
        title="Why Freight Forwarding Companies in Sharjah Need a Local Storage Partner"
        description="Forwarders in the emirate who store client cargo far from their port of loading, or with an unrelated warehouse, often report the same four issues:"
        // description2="Keeping storage close to the port of loading shortens the last leg of every export."
        rightTitle="Problem Statement"
        rightBg="#C5F7FF"
        cards={[
          {
            icon: FiPackage,
            title: "Long transfers to the port",
            text: "Cargo stored outside Sharjah has further to travel on export day, and any delay on the road eats into the vessel cut-off.",
          },
          {
            icon: FiClock,
            title: "Unplanned loading slots",
            text: "Booking a different warehouse for each job makes it hard to fix loading times with the shipping line or airline.",
          },
          {
            icon: FiFileText,
            title: "Customs paperwork errors",
            text: "A wrong HS code or a mismatched packing list can stop a shipment at a Sharjah port and delay every client waiting on it.",
          },
          {
            icon: FiEye,
            title: "Status gaps after gate-out",
            text: "Once a truck leaves an outside warehouse, forwarders often have to call around to find out where the cargo has got to.",
          },
        ]}
      />

      <LeftalignedCards
        title="How a Sharjah-Based Partner Closes Those Gaps"
        description="Keeping storage and dispatch with one local operator changes four things:"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "Short road leg to export",
            description:
              "Storage in Hamriyah Free Zone has direct access to the E311 and E611 roads, close to Sharjah's ports.",
          },
          {
            image: "/images/locations/schedule.png",
            title: "Fixed loading appointments",
            description:
              "Regular release slots are agreed with one local team instead of negotiated job by job.",
          },
          {
            image: "/images/services/offer.webp",
            title: "Documents checked locally",
            description:
              "Export paperwork and customs documents are reviewed in Sharjah before the cargo moves.",
          },
          {
            image: "/icons/Real-time.png",
            title: "Status from the same team",
            description:
              "The team that stored the cargo also updates its status from Sharjah through to destination.",
          },
        ]}
      />

      {/* SOLUTIONS */}
      <FeatureSection
        eyebrow="Why a Sharjah Base Matters"
        title="A Forwarding Warehouse Inside the Emirate You Ship From"
        description="Freight forwarding companies in Sharjah work to tight port cut-offs, so the distance and the number of handovers between warehouse and quay matter. OSS keeps client cargo in Hamriyah Free Zone and books the outbound sea or air leg through the same team, which removes the transfer between an outside warehouse and a separate freight agent.

Each storage arrangement is planned around what the forwarder ships, how often and to where. For Sharjah forwarders handling several shippers, a local and consistent setup makes it easier to commit to loading dates and to keep each client informed.

What forwarders in Sharjah get from working with OSS:"
        features={[
          {
            image: "/images/services/tracking.png",
            title: "Barcode and RFID tracking",
            description:
              "Every pallet is scanned at our Sharjah facility on arrival, in storage and at release.",
          },
          {
            image: "/images/services/logistic.png",
            title: "Trained freight coordinators",
            description:
              "Local coordinators handle documents, loading and dispatch timing for grouped shipments.",
          },
          {
            image: "/images/services/track.webp",
            title: "Port and airport connectivity",
            description:
              "E311 and E611 road access links Hamriyah storage with Sharjah's ports and the region's airports.",
          },
          {
            image: "/images/industries/boxes.png",
            title: "Flexible shipment sizes",
            description:
              "Loose cartons and full pallets can both be received and held in Sharjah.",
          },
          {
            image: "/images/services/stock.png",
            title: "Consolidated warehousing and dispatch",
            description:
              "Local storage and the outbound freight booking sit under one agreement.",
          },
        ]}
      />

      {/* SERVICES */}
      <ServiceGridSection
        eyebrow="Sharjah Services"
        title="Forwarder Services Delivered From Hamriyah, Sharjah"
        services={[
          {
            title: "Sharjah Consolidation Point",
            image: "/images/warehouse.webp",
            alt: "International Logistics and Transport by Open Yard Storage FZC",
            description:
              "A warehouse in the emirate where inbound client cargo can be gathered and grouped before export from a Sharjah port.",
          },
          {
            title: "Customs Paperwork in Sharjah",
            image: "/images/services/bill-of-entry.webp",
            alt: "Forwarding Freight Companies  by Open Yard Storage FZC",
            description:
              "Export documents and clearance paperwork are prepared locally alongside the cargo, lowering the risk of holds at the port.",
          },
          {
            title: "Hamriyah-to-Port Transfers",
            image: "/images/services/security.webp",
            description:
              "Cargo leaves our Hamriyah storage on a schedule matched to the vessel or flight, handled by the same team that stored it.",
          },
          {
            title: "Space Matched to Your Volume",
            image: "/images/services/logistics.webp",
            description:
              "Forwarders rent only the Sharjah storage their client cargo needs, whether that is a few pallets or a larger allocation.",
          },
          {
            title: "Local Status Reporting",
            image: "/images/services/shipment-tracking.webp",
            description:
              "Status updates from our Sharjah facility onward help forwarders keep shippers informed without chasing third parties.",
          },
          {
            title: "Sea and Air Departures From Sharjah",
            image: "/images/locations/sea-freight.webp",
            alt: "Freight Forwarding Companies in Sharjah by Open Yard Storage FZC",
            description:
              "Heavy, non-urgent cargo can leave Sharjah by sea while time-critical items go by air, arranged by one local team.",
          },
        ]}
      />

      <CardsFeatures
        eyebrow="Sectors Served From Sharjah"
        title="Sharjah Storage Support for Five Sectors"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "General Trading and Export",
            description:
              "Sharjah trading houses stage mixed commodity loads close to their port of export.",
          },
          {
            image: "/images/locations/factory.webp",
            title: "Industrial Manufacturing",
            description:
              "Locally made components and finished goods wait near the port until their freight slot.",
          },
          {
            image: "/images/industries/protection.webp",
            title: "Healthcare and Pharmaceutical",
            description:
              "Sensitive goods are kept in controlled storage in Sharjah before onward shipment.",
          },
          {
            image: "/images/services/online-store.png",
            title: "Retail and E-Commerce",
            description:
              "Peak-season stock is held in Sharjah and released quickly when retailers reorder.",
          },
          {
            image: "/images/locations/shipped.png",
            title: "Freight Forwarding and Logistics",
            description:
              "Forwarders based in the emirate group cargo from several shippers before dispatch.",
          },
        ]}
      />

      <FreeZoneFeatureSection
        eyebrow="Sharjah Free Zones"
        title="Free Zone Access for Freight Forwarding Companies in Sharjah"
        description="OSS is close to two Sharjah free zones, the SAIF Zone and Hamriyah Free Zone. For forwarders based in the emirate, storing client cargo nearby means duty-efficient handling can be part of the normal storage and dispatch routine, rather than a separate arrangement made for every shipment."
      />

      {/* STATS */}
      <StatsSection
        title="Our Sharjah Operation in Numbers"
        subtitle="Infrastructure and routing that forwarders in Sharjah work with every day."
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
              "Businesses in manufacturing, trading and forwarding.",
          },
          {
            value: 12000,
            suffix: "+",
            unit: "Pallets",
            label: "Monthly Freight Throughput",
            description: "Handled through our Sharjah facility monthly.",
          },
          {
            value: 24,
            suffix: "/7",
            label: "Facility Security",
            description: "Round-the-clock CCTV and automated fire suppression on site.",
          },
          {
            value: 2,
            unit: "Modes",
            label: "Route Coverage",
            description:
              "Sea and air routes from Sharjah to the region and beyond.",
          },
        ]}
      />

      {/* ABOUT + TEAM */}
      <DualInfoSection
        items={[
          {
            title: "About Us",
            subtitle:
              "Supporting Sharjah Forwarders With Storage Experience Since 2006",
            description:
              "OSS has provided storage and logistics in the UAE since 2006 and works from Hamriyah Free Zone in Sharjah, alongside its sea and air freight services. Forwarders benefit from prompt document turnaround, releases timed to Sharjah port bookings and handling suited to each destination. \n\n Freight forwarders storing with OSS in Sharjah have a dedicated account manager, schedules that can flex with client orders, and a local logistics team used to consolidating cargo for many destination countries.",
          },
          {
            title: "Our Team",
            subtitle:
              "Our Sharjah Team for Forwarding Clients",
            description:
              "At our Hamriyah facility, dispatch coordinators, documentation specialists and warehouse technicians receive forwarders' cargo, prepare export documents and plan each load for Sharjah's ports and airports.",
          },
        ]}
      />

      <FAQSection
        eyebrow="FAQ"
        title="Questions From Freight Forwarding Companies in Sharjah"
        faqs={[
          {
            question:
              "Where is OSS storage located in Sharjah?",
            answer:
              "OSS operates in Hamriyah Free Zone, Sharjah, with access to the E311 and E611 roads and close to the SAIF Zone and Sharjah's ports.",
          },
          {
            question:
              "Do forwarders need a separate freight agent if they store with OSS?",
            answer:
              "No. OSS arranges sea and air freight alongside its Sharjah warehousing, so freight forwarding companies in Sharjah can use one partner for storage and dispatch.",
          },
          {
            question:
              "How does OSS help avoid paperwork delays at Sharjah ports?",
            answer:
              "Export documents and customs clearance coordination are handled together with the cargo, so files can be checked before the shipment reaches the port.",
          },
          {
            question:
              "Can cargo leave Sharjah partly by sea and partly by air?",
            answer:
              "Yes. Larger volumes can ship by sea while urgent items go by air, with both arranged from the same Sharjah stock.",
          },
          {
            question: "Can a Sharjah forwarder consolidate cargo from different clients at OSS?",
            answer:
              "Yes. Forwarders use the OSS warehouse to gather and group multi-client cargo before it is dispatched onward.",
          },
          {
            question: "Which goods can be kept at the OSS facility in Sharjah?",
            answer:
              "Typical cargo includes general trading goods, industrial components and palletized commercial goods. Non-hazardous items are handled under standard procedures, and specialized goods follow separate safety rules.",
          },
          {
            question:
              "Can I follow cargo after it leaves the Sharjah warehouse?",
            answer:
              "Yes. OSS tracks shipment status digitally from Sharjah storage through to arrival, and forwarders can pass these updates on to their clients.",
          },
          {
            question:
              "Are short-term storage agreements available in Sharjah?",
            answer:
              "Yes. Monthly agreements suit forwarders with occasional shipments, and multi-year contracts are available for regular storage and freight volumes.",
          },
          {
            question:
              "Which free zones are near the OSS facility?",
            answer:
              "The SAIF Zone and Hamriyah Free Zone are both close by, which supports duty-efficient handling within the storage and dispatch process.",
          },
          {
            question:
              "Can Sharjah storage space grow during busy shipping seasons?",
            answer:
              "Yes. Space is adjusted to the volume you are moving, so forwarders can expand for peak periods and scale back when demand eases.",
          },
        ]}
      />
      {/* CTA */}
      <CTASection
        title="Keep Client Cargo in Sharjah, Close to Where It Ships"
        description="Whether you only need local warehousing or want storage combined with sea and air freight dispatch, OSS supports freight forwarding companies in Sharjah of any size from its Hamriyah Free Zone facility. Speak to the OSS team for a Sharjah storage and dispatch quote."
        buttonText="Contact OSS for a Freight Forwarding Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Yard-for-Rent-in-Sharjah.webp"
      />
    </>
  );
}
