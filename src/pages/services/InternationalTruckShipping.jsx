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
import { FiPackage, FiFileText, FiEye, FiClock } from "react-icons/fi";
import CardsFeatures from "../../components/CardsFeatures";
import FreeZoneFeatureSection from "../../components/FreeZoneFeatureSection";
import useMeta from "../../hooks/useMeta";

export default function InternationalTruckShipping() {
  useMeta(
    "International Truck Shipping in UAE | Openyard Storage FZC",
    "Expand your reach with Openyard Storage FZC for reliable international truck shipping. Secure cross-border freight with timely deliveries. Get a quote today!",
  );

  return (
    <>
      {/* HERO */}
      <InnerHero
        eyebrow="Road Freight From the UAE to GCC Markets"
        title="International Truck Shipping from the UAE"
        subtitle="OSS provides international truck shipping for businesses sending cargo by road from the UAE to regional destinations. Goods can be stored in Sharjah and loaded directly for cross-border departure, with export documents prepared alongside, so one provider manages both the warehouse stage and the outbound truck."
        buttonText="Request a Truck Shipping Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Yard-for-Rent-in-Sharjah.webp"
      />

      <TrustedSlider
        title="Relied On by Exporters Moving Freight Across Borders"
        description="International truck shipping customers at OSS include trading firms selling into regional markets, manufacturers supplying customers in neighbouring GCC countries, and import-export operators who prefer road transit for their regional deliveries."
      />

      {/* PROBLEM SECTION */}
      <ChallengeSection
        // subtitle="Facing Roadblocks in International Truck Shipping?"
        title="Why Cross-Border Cargo Needs a Dedicated International Truck Shipping Partner"
        description="Sending freight across a land border without a coordinated plan usually brings four difficulties:"
        // description2="Often, the choice between efficiency and cost-effectiveness seems like a zero-sum game. At OSS FZC, we understand these pain points and address them head-on. Our comprehensive approach ensures you get both reliability and affordability in your international shipping needs."
        rightTitle="Problem Statement"
        rightBg="#C5F7FF"
        cards={[
          {
            icon: FiPackage,
            title: "Storage and Export Trucks Booked Separately",
            text: "Using one firm to store goods and another to carry them abroad adds waiting time before the truck sets off for the border.",
          },
          {
            icon: FiClock,
            title: "Unreliable Departure Dates",
            text: "Booking whichever truck is free makes departure and arrival dates hard to predict for foreign buyers.",
          },
          {
            icon: FiFileText,
            title: "Export and Transit Paperwork",
            text: "Each cross-border load needs export and transit documents, and a single error can hold a truck at the checkpoint.",
          },
          {
            icon: FiEye,
            title: "Losing Sight of Cargo Abroad",
            text: "Once a truck leaves the UAE, many shippers have little idea where their goods are.",
          },
        ]}
      />

      <LeftalignedCards
        title="How OSS Simplifies Cross-Border Road Freight"
        description="The OSS approach to each of these:"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "Store and ship from one site",
            description:
              "Export goods wait in OSS storage and are loaded for departure by the same team.",
          },
          {
            image: "/images/locations/schedule.png",
            title: "Planned departures",
            description:
              "A dedicated fleet partner makes departure timing more predictable than one-off bookings.",
          },
          {
            image: "/images/services/offer.webp",
            title: "Export documents handled",
            description:
              "Export paperwork and border requirements are prepared as part of each shipment.",
          },
          {
            image: "/icons/Real-time.png",
            title: "Tracking across the border",
            description:
              "Shipment status can be followed from UAE departure to arrival in the destination country.",
          },
        ]}
      />

      {/* SOLUTIONS */}
      <FreeZoneFeatureSection
        eyebrow="Why Ship by Road With OSS"
        title="International Truck Shipping That Starts in the Warehouse"
        subtitle={`For many shipments to neighbouring GCC countries, road freight is a practical alternative to sea or air. OSS runs this cross-border trucking from its own storage operation, so export cargo can be picked, packed and loaded onto a departing truck without first being transferred to a separate carrier. Fewer hand-offs mean less handling and a clearer chain of responsibility from the warehouse to the buyer. Each load is planned around the cargo, the destination, its border requirements and the delivery date.

Cross-border road freight depends on correct export and transit documents, so route planning covers the paperwork and checkpoint requirements for each destination to help limit delays. Exporters who ship to the same regional markets on a regular basis benefit from consistent departure scheduling and less administration. With storage and trucking handled together, OSS gives businesses a more predictable way to supply customers across the GCC and nearby markets.`}
        description="What exporters gain from combining truck shipping with OSS warehousing:"
        features={[
          {
            image: "/images/services/tracking.png",
            title: "Barcode and RFID scans to the border",
            description:
              "Each handling point is logged, from warehouse release up to the border crossing.",
          },
          {
            image: "/images/services/logistic.png",
            title: "Cross-border freight coordinators",
            description:
              "The team prepares export documents, supervises loading and sets departure schedules.",
          },
          {
            image: "/images/services/track.webp",
            title: "Road links to departure routes",
            description:
              "Storage near main transport corridors shortens the trip from the warehouse to regional highways.",
          },
          {
            image: "/images/industries/boxes.png",
            title: "Part or full loads abroad",
            description:
              "Cross-border cargo can travel as a part load or a full truckload.",
          },
          {
            image: "/images/services/stock.png",
            title: "Single contract for storage and export trucking",
            description:
              "Warehousing and international truck freight sit under one agreement.",
          },
        ]}
      />

      {/* SERVICES */}
      <ServiceGridSection
        eyebrow="Services"
        title="Cross-Border Truck Freight Offerings"
        services={[
          {
            title: "Cross-Border Truck Dispatch",
            image: "/images/services/cross-border.webp",
            alt: "International Truck Shipping by Open Yard Storage FZC",
            description:
              "Planned international truck shipping for cargo travelling from the UAE to GCC countries and nearby regional markets, with departures arranged around your delivery dates.",
          },
          {
            title: "Export Documentation and Border Support",
            image: "/images/services/bill-of-entry.webp",
            description:
              "Export papers, customs documents and checkpoint requirements are prepared before departure so freight can clear the border with fewer delays.",
          },
          {
            title: "Warehouse-to-Border Coordination",
            image: "/images/services/cargo-release.webp",
            alt: "International Truck Shipping by Open Yard Storage FZC",
            description:
              "Goods stored with OSS are released and loaded for export by the same provider, cutting handling steps and the need to involve several logistics firms.",
          },
          {
            title: "FTL and LTL for Export",
            image: "/images/services/customs-inspection.webp",
            description:
              "Ship a whole truck for large consignments or share capacity for smaller ones, paying only for the space your export cargo uses.",
          },
          {
            title: "Cross-Border Shipment Tracking",
            image: "/images/services/maintenance.webp",
            description:
              "Digital tracking shows each consignment's status from warehouse release, through the border and on to final delivery.",
          },
          {
            title: "Regional and Domestic Transport Integration",
            image: "/images/services/import-export-customs.webp",
            alt: "Shipping Cargo Services Dubai by Open Yard Storage FZC",
            description:
              "International truck shipping can be linked with OSS domestic trucking, so goods moved within the UAE and goods sent abroad are handled by one logistics provider.",
          },
        ]}
      />

      <CardsFeatures
        eyebrow=""
        title="Cross-Border Truck Shipping by Sector"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "General Trading and Export",
            description:
              "Traders supply regional buyers with goods dispatched from UAE storage across the border.",
          },
          {
            image: "/images/locations/factory.webp",
            title: "Industrial Manufacturing",
            description:
              "Parts and components reach regional plants on scheduled cross-border truck runs.",
          },
          {
            image: "/images/industries/protection.webp",
            title: "Healthcare and Pharmaceutical",
            description:
              "Time-critical consignments travel with documents checked before they reach the border.",
          },
          {
            image: "/images/services/online-store.png",
            title: "Retail and E-Commerce",
            description:
              "Regional stores and online sellers are restocked by road during peak sales periods.",
          },
          {
            image: "/images/locations/oil.png",
            title: "Oil and Gas Support",
            description:
              "Project equipment and spares are trucked to sites in neighbouring countries when needed.",
          },
        ]}
      />

      <FeatureSection
        eyebrow="Free Zone Storage "
        title="Free Zone Storage for Cross-Border Exports"
        description="Exports leaving by road need customs formalities completed before the truck reaches the border, or the shipment waits. With OSS storage close to the SAIF Zone and Hamriyah Free Zone, customs handling for outbound trucks is arranged while the export is being prepared, helping cross-border clients keep duty-related steps efficient."
      />

      {/* STATS */}
      <StatsSection
        title="Capacity Behind Our Cross-Border Trucking"
        subtitle="Truck shipping to regional markets supported by secure Sharjah storage, steady pallet throughput and planned routing."
        stats={[
          {
            value: 260000,
            suffix: "+",
            unit: "sq ft",
            label: "Total Managed Footprint",
            description: "Of storage available for export cargo.",
          },
          {
            value: 140,
            suffix: "+",
            unit: "Clients",
            label: "Enterprise Client Base",
            description: "Manufacturers, traders and exporters on our books.",
          },
          {
            value: 12000,
            suffix: "+",
            unit: "Pallets",
            label: "Monthly Freight Throughput",
            description: "Pallets processed and sent out every month.",
          },
          {
            value: 24,
            suffix: "/7",
            label: "Facility Security",
            description: "Continuous video monitoring plus automatic fire suppression.",
          },
          {
            value: 1,
            unit: "Network",
            label: "Route Coverage",
            description:
              "Road lanes from the UAE to regional and neighbouring destinations.",
          },
        ]}
      />
      {/* ABOUT + TEAM */}
      <DualInfoSection
        items={[
          {
            title: "About Us",
            subtitle: "Regional Road Freight From an Established UAE Operator",
            description:
              "OSS has provided storage and logistics in the UAE since 2006 and has developed cross-border truck freight alongside its warehousing and shipping services. Coordination from warehouse to border, help with export documents and planning for each destination are part of every shipment. Exporters have a dedicated account manager, flexible departure scheduling and a logistics team that regularly arranges road deliveries to GCC and regional markets.",
          },
          {
            title: "Our Team",
            subtitle: "The Team Behind Each Border Crossing",
            description:
              "Cross-border truck shipping at OSS is managed by dispatch coordinators, documentation specialists and warehouse technicians who prepare export paperwork, load trucks and plan departures for freight passing through regional checkpoints.",
          },
        ]}
      />

      {/* FAQ */}
      <FAQSection
        eyebrow="FAQ"
        title="International Truck Shipping Questions"
        faqs={[
          {
            question:
              "Does OSS ship cargo by truck from the UAE to other GCC countries?",
            answer:
              "Yes. OSS arranges cross-border truck shipments to GCC countries and nearby regional markets, alongside its warehousing and other freight services.",
          },
          {
            question:
              "What export documents does OSS help with for truck shipments?",
            answer:
              "Export paperwork and border clearance coordination form part of the service, so documents are checked before the truck leaves and the risk of checkpoint delays is reduced.",
          },
          {
            question:
              "Can goods be stored in Sharjah before they are trucked abroad?",
            answer:
              "Yes. Export cargo can be held in OSS storage and loaded for departure when the shipment is ready, under the same contract as the trucking.",
          },
          {
            question:
              "Can international truck shipping be combined with deliveries inside the UAE?",
            answer:
              "Yes. The cross-border part of a shipment can travel by truck while domestic distribution is handled by the same provider.",
          },
          {
            question:
              "Is part-load shipping available for smaller cross-border consignments?",
            answer:
              "Yes. Smaller consignments can travel as part loads that share truck space, and larger ones can take a full truck.",
          },
          {
            question: "What types of cargo can OSS ship across borders by truck?",
            answer:
              "Common cross-border loads include general trading commodities, industrial components and palletized commercial goods. Non-hazardous cargo moves under standard handling, and specialised items follow their own safety procedures.",
          },
          {
            question: "Can I track my cargo after it leaves the UAE?",
            answer:
              "Yes. Digital tracking shows shipment status from dispatch until the goods arrive in the destination country.",
          },
          {
            question:
              "Does OSS help with free zone customs steps for road exports?",
            answer:
              "Yes. Being near the SAIF Zone and Hamriyah Free Zone allows duty-efficient handling to be arranged while the export truck is being prepared.",
          },
          {
            question: "What contract options suit exporters using truck shipping?",
            answer:
              "Monthly short-term agreements cover occasional cross-border loads, and multi-year contracts suit exporters shipping to regional markets on a recurring basis.",
          },
          {
            question: "Which safety standards apply to OSS cross-border trucking?",
            answer:
              "Cross-border shipments follow international supply chain safety standards, with certified drivers and equipment operators, defined documentation procedures and routine vehicle inspections.",
          },
        ]}
      />

      {/* CTA */}
      <CTASection
        title="Ship Across Borders With a Coordinated Truck Freight Partner"
        description="OSS can carry your cross-border freight on its own or pair it with warehousing in Sharjah before departure. Send the OSS team your destination and cargo details for a shipping schedule and quote."
        buttonText="Get a Cross-Border Shipping Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Explore-More.webp"
      />
    </>
  );
}
