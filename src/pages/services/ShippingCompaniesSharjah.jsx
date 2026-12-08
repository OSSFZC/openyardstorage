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
import FreeZoneFeatureSection from "../../components/FreeZoneFeatureSection";
import { FiClock, FiShield, FiFileText, FiDollarSign } from "react-icons/fi";

import useMeta from "../../hooks/useMeta";
import { pageMeta } from "../../data/pageMeta";
import LeftalignedCards from "../../components/LeftalignedCards";

export default function ShippingCompaniesSharjah() {
  useMeta(pageMeta["/services/shipping-companies-sharjah"].title, pageMeta["/services/shipping-companies-sharjah"].description);

  return (
    <>
      {/* HERO */}
      <InnerHero
        eyebrow="Shore-Side Support for Ship Managers and Shipping Lines in Sharjah"
        title="Ship Management Company in Sharjah for Companies Operating in Sharjah"
        subtitle="OSS gives shipping and ship management firms a shore-side base in Hamriyah Free Zone, holding vessel stores, spare parts and cargo in secure storage and arranging their onward movement by sea or air when a vessel or consignee needs them."
        buttonText="Request a Sharjah Shipping Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Yard-for-Rent-in-Sharjah.webp"
        backgroundImageAlt="Storage Space in Sharjah by Open Yard Storage FZC"
      />

      <TrustedSlider
        title="Trusted by Ship Operators and Marine Supply Businesses"
        description="Our clients include ship management companies in Sharjah that keep vessel spares and stores ashore between port calls, freight forwarders consolidating vessel-bound cargo, and trading firms and manufacturers with regular export volumes leaving Sharjah's ports."
      />

      {/* PROBLEM SECTION */}
      <ChallengeSection
        // subtitle="Frustrated with Slow and Unreliable Shipping?"
        title="Why Ship Management Companies in Sharjah Struggle Without a Shore-Side Storage Base"
        description="Managing vessel supplies and outbound cargo from Sharjah without one storage and dispatch partner usually leads to four recurring issues:"
        // description2="At OSS FZC, we understand how vital reliable shipping is to your business success. Our services aim to streamline this, ensuring your goods are delivered safely and timely. Our seasoned team is adept at anticipating challenges, offering you peace of mind with our logistics expertise."
        rightTitle="Problem statement"
        rightBg="#C5F7FF"
        cards={[
          {
            icon: FiClock,
            title: "Spares and stores held in scattered locations",
            text: "When parts sit with different suppliers and warehouses, gathering them for a port call takes time the vessel schedule may not allow.",
          },
          {
            icon: FiShield,
            title: "Loading windows that are hard to meet",
            text: "Vessel arrivals shift, and without a fixed storage partner it is difficult to have stores ready the moment a loading slot is confirmed.",
          },
          {
            icon: FiFileText,
            title: "Paperwork for parts and stores in transit",
            text: "Spares moving through the port need correct customs and shipping documents, and one missing entry can keep items from the vessel.",
          },
          {
            icon: FiDollarSign,
            title: "No clear record of what is ashore",
            text: "Ship managers often cannot see which items are in storage, which have been dispatched and which are still awaited.",
          },
        ]}
      />

      <LeftalignedCards
        title="How OSS Supports Vessel Operators Ashore"
        description="Here is how OSS responds to each of those issues:"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "One location for vessel stores",
            description:
              "spares, stores and cargo are received, held and released from a single Hamriyah Free Zone facility.",
          },
          {
            image: "/images/locations/schedule.png",
            title: "Stores ready for the loading slot",
            description:
              "dispatch is planned around each vessel call so items leave storage when the berth schedule requires.",
          },
          {
            image: "/images/services/offer.webp",
            title: "Documents prepared with the shipment",
            description:
              "customs and shipping paperwork for spares and stores is handled as part of every release from storage.",
          },
          {
            image: "/icons/Real-time.png",
            title: "Item-level stock records",
            description:
              "barcode scanning shows what is held, what has gone out and what is still due for each vessel or account.",
          },
        ]}
      />

      {/* SOLUTIONS */}

      <FeatureSection
        eyebrow="Why Ship Managers Choose OSS"
        title="Storage Built Around the Needs of Ship Management Companies in Sharjah"
        subtitle="Ship management work runs to vessel schedules, so the gap between storage and dispatch needs to be as short as possible. OSS holds vessel supplies, spare parts and outbound cargo in Hamriyah Free Zone, close to Hamriyah Port and with road access via the E311 and E611. While in storage, items can be grouped by vessel, voyage or consignee and then released together for sea or air movement. Storage terms are set according to what is being held, how often it moves and where it is going, which suits ship managers who supply several vessels on repeat cycles and need each consignment handled the same way every time."
        description="What ship operators and shipping companies get from OSS"
        features={[
          {
            image: "/images/services/tracking.png",
            title: "Barcode and RFID tracking",
            description:
              "each spare, store or pallet is scanned in and out, so the record matches what is physically ashore.",
          },
          {
            image: "/images/services/logistic.png",
            title: "Coordinators who work to vessel schedules",
            description:
              "staff prepare documents, plan loading and book outbound movement in line with arrival and departure dates.",
          },
          {
            image: "/images/services/track.webp",
            title: "Port and road access",
            description:
              "the Hamriyah Free Zone location and the E311 and E611 roads keep the run from storage to the quayside short.",
          },
          {
            image: "/images/industries/boxes.png",
            title: "From single parts to full pallets",
            description:
              "a small urgent spare and a full pallet of stores can both be held and sent out.",
          },
          {
            image: "/images/services/stock.png",
            title: "One contract for storage and dispatch",
            description:
              "holding and onward shipping of vessel supplies sit under the same agreement.",
          },
        ]}
      />

      {/* SERVICES */}
      <ServiceGridSection
        eyebrow="Our Services"
        title="Services for Ship Managers and Shipping Companies"
        services={[
          {
            title: "Cargo Consolidation and Warehousing",
            image: "/images/services/flexible-yard.webp",
            alt: "Freezone Storage Space in Sharjah by Open Yard Storage FZC",
            description:
              "A staging point in Sharjah where vessel supplies and inbound cargo are gathered and grouped before they go aboard or onward.",
          },
          {
            title: "Customs Paperwork for Spares and Stores",
            image: "/images/services/temporary-import-export.webp",
            alt: "Ship Management Companies in Sharjah by Open Yard Storage FZC",
            description:
              "Shipping and clearance documents prepared alongside each release, so parts are not held up on their way to the vessel.",
          },
          {
            title: "Warehouse-to-Port Coordination",
            image: "/images/services/security.webp",
            alt: "Storage Space in Sharjah by Open Yard Storage FZC",
            description:
              "Movement from our Hamriyah Free Zone facility to the vessel or port terminal, planned by the same team that stores the goods.",
          },
          {
            title: "Full and Part Consignments",
            image: "/images/services/logistics.webp",
            alt: "International Shipping Forwarder by Open Yard Storage FZC",
            description:
              "Space and freight capacity matched to each consignment, whether it is one crate of spares or several pallets of stores.",
          },
          {
            title: "Stock and Shipment Reporting",
            image: "/images/services/maintenance.webp",
            alt: "Cargo Service to Dubai by Open Yard Storage FZC",
            description:
              "WMS records show ship managers what is held for each vessel, when it left storage and its status after dispatch.",
          },
          {
            title: "Sea and Air Options",
            image: "/images/services/ocean-freight.webp",
            alt: "Ship Management Companies in Sharjah by Open Yard Storage FZC",
            description:
              "Bulk stores can travel by sea while an urgent spare part is sent by air, both arranged through one provider.",
          },
        ]}
      />

      <CardsFeatures
        eyebrow="Storage Solutions by Industry"
        title="Sectors That Use Our Shipping Support"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "General Trading and Export",
            description:
              "traders keep export stock close to Sharjah's ports so it can be loaded once a booking is confirmed.",
          },
          {
            image: "/images/locations/factory.webp",
            title: "Industrial Manufacturing",
            description:
              "factories stage finished goods and components in storage ahead of planned sailings.",
          },
          {
            image: "/images/industries/protection.webp",
            title: "Healthcare and Pharmaceutical",
            description:
              "sensitive goods wait in controlled storage until their outbound shipment is ready.",
          },
          {
            image: "/images/services/online-store.png",
            title: "Retail and E-Commerce",
            description:
              "stock for busy sales periods is held ready and released quickly when shelves need refilling.",
          },
          {
            image: "/images/services/cargo-ship.png",
            title: "Marine and Vessel Supply",
            description:
              "ship management companies in Sharjah gather spare parts and vessel stores in one place before loading.",
          },
        ]}
      />

      <FreeZoneFeatureSection
        eyebrow="Free Zone Storage "
        title="Free Zone Handling for Vessel Supplies and Cargo"
        description="Spares and stores often arrive from overseas and leave again for a vessel, so customs status matters at every step. OSS storage is in Hamriyah Free Zone and close to the SAIF Zone, which lets duty-efficient free zone handling form part of how shipping companies store and dispatch goods between port calls, instead of being arranged as a separate process."
      />

      {/* STATS */}
      <StatsSection
        title="Proven Success in Numbers"
        subtitle="The scale behind our shore-side support for shipping clients"
        stats={[
          {
            value: 260000,
            suffix: "+",
            unit: "sq ft",
            label: "Total Managed Footprint",
            description: "Of storage capacity in Sharjah.",
          },
          {
            value: 140,
            suffix: "+",
            unit: "Clients",
            label: "Enterprise Client Base",
            description: "Including shipping, trading and manufacturing firms.",
          },
          {
            value: 12000,
            suffix: "+",
            unit: "Pallets",
            label: "Monthly Freight Throughput",
            description: "Received, stored and sent out each month.",
          },
          {
            value: 24,
            suffix: "/7",
            label: "Facility Security",
            description: "CCTV monitoring and automatic fire suppression on site.",
          },
          {
            value: 2,
            unit: "Modes",
            label: "Route Coverage",
            description:
              "Sea and air options for moving vessel supplies and cargo out of Sharjah.",
          },
        ]}
      />

      {/* ABOUT */}
      <DualInfoSection
        items={[
          {
            title: "About Us",
            subtitle:
              "Supporting Shipping Operations in Sharjah Since 2006",
            description:
              "OSS has provided storage and logistics in the UAE since 2006 and works with shipping and ship management firms that need dependable space ashore for vessel supplies, spares and outbound cargo. \n\n Clients get dedicated account management, port-side dispatch planning, help with documentation, and a team used to fitting storage releases around vessel calls at Sharjah's ports and onward sea and air movements.",
          },
          {
            title: "Our Team",
            subtitle:
              "The People Handling Your Vessel Supplies",
            description:
              "Dispatch coordinators, documentation specialists and warehouse technicians receive, store and release vessel stores and cargo, prepare the paperwork, and schedule loading for movements through Sharjah's ports and airports.",
          },
        ]}
      />

      {/* FAQ */}
      <FAQSection
        eyebrow="FAQ"
        title="Questions from Ship Managers and Shipping Companies"
        faqs={[
          {
            question:
              "Can OSS act as a shore-side storage base for a shipping company in Sharjah?",
            answer:
              "Yes. OSS stores vessel supplies, spare parts and cargo in Hamriyah Free Zone and coordinates their dispatch by sea or air, so one partner handles both.",
          },
          {
            question:
              "Does OSS support ship management companies in Sharjah with vessel supply storage?",
            answer:
              "Yes. Ship managers use OSS warehousing to gather spares and stores for a vessel in one place, so they can be released together when the vessel is due.",
          },
          {
            question:
              "What paperwork does OSS help with when spares or stores leave storage?",
            answer:
              "OSS coordinates the export and customs documents needed for each release, which lowers the chance of items being held at the port or airport. Exact requirements depend on the goods and their destination.",
          },
          {
            question:
              "Can an urgent spare go by air while other stores go by sea?",
            answer:
              "Yes. Larger or less urgent consignments can be sent by sea and time-critical items by air, both arranged through OSS.",
          },
          {
            question: "What kinds of goods can shipping companies store with OSS?",
            answer:
              "Typical items are general cargo, industrial components, spare parts and palletized goods. Non-hazardous items follow standard handling, and specialized goods are reviewed under separate safety procedures.",
          },
          {
            question: "How can a ship manager see what is being held for each vessel?",
            answer:
              "Items are barcode-scanned in and out, and the WMS record shows what is in storage, what has been dispatched and its status after leaving the facility.",
          },
          {
            question:
              "Are storage terms available for both one-off and repeat vessel supply needs?",
            answer:
              "Yes. Monthly short-term agreements suit occasional consignments, while multi-year contracts suit ship managers supplying vessels on a regular cycle.",
          },
          {
            question:
              "How does the free zone location help shipping companies?",
            answer:
              "Storage in Hamriyah Free Zone, near the SAIF Zone, allows duty-efficient handling to be part of storing and dispatching vessel supplies rather than a separate step.",
          },
          {
            question:
              "Can space be increased when several vessel calls fall close together?",
            answer:
              "Yes. Storage capacity can be adjusted to the volume being held, subject to availability, so busier periods can be covered without switching provider.",
          },
          {
            question:
              "What standards apply to handling vessel supplies at OSS?",
            answer:
              "OSS works to international supply chain safety standards, with certified equipment operators, set documentation procedures and regular checks of the facility.",
          },
        ]}
      />

      {/* CTA */}
      <CTASection
        title="Keep Vessel Supplies Ready Ashore in Sharjah"
        description="If you need secure space for spares and stores, or storage combined with sea and air dispatch, OSS can support shipping companies and ship management companies in Sharjah from its Hamriyah Free Zone base. Contact the team to discuss your vessel schedule and request a quote."
        buttonText="Contact OSS for a Shipping Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Yard-for-Rent-in-Sharjah.webp"
        backgroundImageAlt="Storage Space in Sharjah by Open Yard Storage FZC"
      />
    </>
  );
}
