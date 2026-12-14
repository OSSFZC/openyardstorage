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
import { FiTruck, FiClock, FiFileText, FiEye } from "react-icons/fi";

import useMeta from "../../hooks/useMeta";

export default function FreightLogisticsTrucking() {
  useMeta(
    "Freight Logistics Trucking in UAE | Openyard Storage FZC",
    "Openyard Storage FZC powers freight logistics trucking with dependable transport solutions that help businesses move cargo faster and smarter. Contact us today!",
  );

  return (
    <>
      {/* HERO */}
      <InnerHero
        eyebrow="Road Freight as Part of Your Wider Logistics Chain"
        title="Freight Logistics Trucking Services from Sharjah"
        subtitle="OSS provides freight logistics trucking that links each stage of a shipment by road, from port or airport collection to storage in Sharjah and onward delivery across the UAE, so the trucking leg is planned together with warehousing, customs paperwork and sea or air freight rather than booked on its own."
        buttonText="Request a Trucking Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Yard-for-Rent-in-Sharjah.webp"
      />

      <TrustedSlider
        title="Chosen by Companies That Need Road Freight Tied Into Their Supply Chain"
        description="Freight logistics trucking clients at OSS include trading houses receiving containers through Sharjah ports, manufacturers moving inputs and finished goods between sites, and import-export firms whose road deliveries depend on goods already held in OSS storage."
      />

      {/* PROBLEM SECTION */}
      <ChallengeSection
        // subtitle="Unraveling the Challenges of Freight Logistics Trucking"
        title="Where Freight Logistics Trucking Breaks Down Without Coordination"
        description="When the road leg is handled apart from the rest of the logistics chain, four gaps tend to appear:"
        // description2="Without clear logistics visibility and efficient planning, companies struggle with missed deadlines and operational inefficiencies. OSS FZC helps transform logistics operations with smart solutions designed for efficiency and reliability."
        rightTitle="Problem statement"
        rightBg="#C5F7FF"
        cards={[
          {
            icon: FiTruck,
            title: "Hand-Offs Between Port, Store and Truck",
            text: "Each hand-off between a port agent, a warehouse and a haulier is another chance for cargo to wait idle.",
          },
          {
            icon: FiClock,
            title: "Trucks That Don't Match Arrival Times",
            text: "When trucking is booked after cargo lands, collection slots rarely line up with vessel or flight arrivals.",
          },
          {
            icon: FiFileText,
            title: "Paperwork Split Across Providers",
            text: "Delivery notes, customs papers and transport documents held by different parties are easy to mismatch.",
          },
          {
            icon: FiEye,
            title: "No Single View of the Shipment",
            text: "Once freight passes from one provider to the next, nobody holds the full picture of where it is.",
          },
        ]}
      />

      <LeftalignedCards
        title="One Plan From Arrival to Final Delivery"
        description="Here is how OSS closes those gaps."
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "Storage and road dispatch in one place",
            description:
              "Goods are received, stored and loaded for delivery at the same OSS facility.",
          },
          {
            image: "/images/locations/schedule.png",
            title: "Trucking timed to the wider shipment",
            description:
              "Collections and deliveries are scheduled around port, airport and warehouse timings.",
          },
          {
            image: "/images/services/offer.webp",
            title: "Paperwork kept together",
            description:
              "Transport and customs documents for the road leg are prepared alongside the rest of the file.",
          },
          {
            image: "/images/services/online-test.png",
            title: "Status at every stage",
            description:
              "Cargo can be followed from warehouse release through to the delivery address.",
          },
        ]}
      />

      <FeatureSection
        eyebrow="Why OSS for Road Freight"
        title="Freight Logistics Trucking Connected to Warehousing and Freight Services"
        description="Most freight reaches its customer by truck at some point, even when it arrived by sea or air. OSS runs that road leg from the same operation that stores the goods, so a pallet received into an OSS warehouse in Hamriyah Free Zone can be picked, loaded and sent out without first being handed to an outside haulier.

Each trucking arrangement is set up around the cargo, how often it moves and where it is going, and it is planned together with the storage and freight services the shipment already uses. For businesses that bring goods in through Sharjah ports and distribute them inland on a regular basis, this keeps the road leg in step with the rest of the supply chain."
        features={[
          {
            image: "/images/services/tracking.png",
            title: "Scan-based shipment records",
            description:
              "Barcode and RFID scans record each handling step, from warehouse release to delivery.",
          },
          {
            image: "/images/services/logistic.png",
            title: "Coordinators who see the whole shipment",
            description:
              "The team arranging the truck also handles loading, documents and delivery timing.",
          },
          {
            image: "/images/services/track.webp",
            title: "Fast access to UAE road corridors",
            description:
              "Storage close to main highways shortens the run from warehouse to ports, airports and customers.",
          },
          {
            image: "/images/services/small.png",
            title: "Loads of any size",
            description:
              "Single parcels through to full truckloads can be moved.",
          },
          {
            image: "/images/services/stock.png",
            title: "One contract for storage and trucking",
            description:
              "Warehousing and road freight sit under a single agreement.",
          },
        ]}
      />

      {/* SERVICES */}
      <ServiceGridSection
        eyebrow="Our Services"
        title="Freight Logistics Trucking Offerings"
        services={[
          {
            title: "Inland Freight Movements",
            image: "/images/services/inland-transport.webp",
            alt: "Freight Logistics Trucking by Open Yard Storage FZC",
            description:
              "Road freight links ports, airports, warehouses and commercial sites across the UAE, so goods arriving by sea or air continue to their destination on a planned schedule.",
          },
          {
            title: "Storage-to-Customer Dispatch",
            image: "/images/services/dispatch.webp",
            alt: "Shipping Cargo Services Dubai by Open Yard Storage FZC",
            description:
              "Orders are picked from OSS storage and loaded onto outbound trucks by the same team, which removes the hand-off between a warehouse and a separate haulier.",
          },
          {
            title: "FTL and Shared Load Freight",
            image: "/images/services/import-export-customs.webp",
            alt: "Engineers checking import export papers by a container - freight logistics trucking from Sharjah",
            description:
              "Larger consignments can take a full truck, while smaller ones can share space with other cargo, so businesses pay for the capacity they actually use.",
          },
          {
            title: "Transport and Customs Paperwork",
            image: "/images/services/hs-code-classfication.webp",
            alt: "Freight Logistics Trucking by Open Yard Storage FZC",
            description:
              "Delivery notes, transport documents and any customs papers for the road leg are prepared with the rest of the shipment file to help avoid hold-ups.",
          },
          {
            title: "Delivery Tracking and Reports",
            image: "/images/services/shipment-tracking.webp",
            description:
              "Digital tracking shows where each consignment is, when it was delivered and how deliveries performed over time, giving clearer control of the supply chain.",
          },
          {
            title: "Planned Repeat Deliveries",
            image: "/images/services/schedule.webp",
            alt: "Cargo Service to Dubai by Open Yard Storage FZC",
            description:
              "Businesses with regular routes can agree fixed trucking schedules, which makes stock planning easier and reduces reliance on last-minute bookings.",
          },
        ]}
      />

      <FeatureSection
        eyebrow="Solutions"
        title="How Different Sectors Use Freight Trucking With OSS"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "General Trading and Export",
            description:
              "Imported commodities move from storage to buyers and export points on planned road runs.",
          },
          {
            image: "/images/services/truck.png",
            title: "Industrial Manufacturing",
            description:
              "Raw materials come in and finished goods go out by road, timed to production plans.",
          },
          {
            image: "/images/locations/factory.webp",
            title: "Healthcare and Pharmaceutical",
            description:
              "Time-sensitive stock moves from storage to delivery points with fewer hand-offs.",
          },
          {
            image: "/images/services/engineer.webp",
            title: "Retail and E-Commerce",
            description:
              "Stores and fulfilment points are restocked from warehouse inventory during busy sales periods.",
          },
          {
            image: "/images/locations/oil.png",
            title: "Oil and Gas Support",
            description:
              "Parts and equipment held in storage are trucked out quickly when project sites need them.",
          },
        ]}
      />

      <FreeZoneFeatureSection
        eyebrow="Free Zone Storage "
        title="Free Zone Storage Within Reach of the Road Network"
        description="Freight that moves between a free zone and the UAE mainland often needs customs steps completed before the truck can leave. Because OSS storage is close to both the SAIF Zone and Hamriyah Free Zone, those steps can be handled while the road shipment is being prepared, keeping duty-related handling efficient without adding a separate stage."
      />

      {/* STATS */}
      <StatsSection
        title="The Operation Behind Our Freight Trucking"
        subtitle="Road freight backed by large-scale storage, steady monthly throughput and a secure facility in Sharjah."
        stats={[
          {
            value: 260000,
            suffix: "+",
            unit: "sq ft",
            label: "Total Managed Footprint",
            description: "Managed storage space supplying outbound road freight.",
          },
          {
            value: 140,
            suffix: "+",
            unit: "Clients",
            label: "Enterprise Client Base",
            description: "Manufacturers, traders and exporters using OSS services.",
          },
          {
            value: 12000,
            suffix: "+",
            unit: "Pallets",
            label: "Monthly Freight Throughput",
            description: "Pallets handled and sent out each month.",
          },
          {
            value: 24,
            suffix: "/7",
            label: "Facility Security",
            description: "Round-the-clock CCTV and automatic fire suppression.",
          },
          {
            value: 1,
            unit: "Network",
            label: "Route Coverage",
            description:
              "Road links from Sharjah to UAE ports, airports and delivery points.",
          },
        ]}
      />

      {/* ABOUT + TEAM */}
      <DualInfoSection
        items={[
          {
            title: "About Us",
            subtitle: "Road Freight Grown From Warehousing Roots",
            description:
              "OSS has provided storage and logistics in the UAE since 2006 and added freight logistics trucking as part of a wider service that includes warehousing and sea and air freight. Quick document handling, warehouse-to-door coordination and planning for each route are part of how every road shipment is arranged. \n\n Trucking clients have a dedicated account manager, schedules that can be adjusted, and a logistics team used to arranging road deliveries to many locations in the UAE.",
          },
          {
            title: "Our Team",
            subtitle: "People Linking the Warehouse and the Road",
            description:
              "Freight trucking at OSS is handled by dispatch coordinators, documentation staff and warehouse technicians who prepare transport paperwork, load vehicles and set delivery times for road freight across the UAE.",
          },
        ]}
      />

      {/* FAQ */}
      <FAQSection
        eyebrow="FAQ"
        title="Questions About Freight Trucking and Logistics"
        faqs={[
          {
            question:
              "How does freight logistics trucking fit into OSS's other services?",
            answer:
              "Trucking is the road leg of the OSS logistics service. It is arranged alongside warehousing and sea and air freight, so goods can be collected, stored and delivered within the UAE through one provider.",
          },
          {
            question:
              "Can OSS collect cargo arriving at a port or airport and deliver it by road?",
            answer:
              "Road freight connects ports and airports with OSS storage and delivery points across the UAE. Share your cargo details with the team so the collection can be planned around the arrival.",
          },
          {
            question: "What paperwork does OSS handle for the trucking leg?",
            answer:
              "Transport documents and delivery paperwork are prepared as part of the shipment, together with any customs documents needed when goods move between a free zone and the mainland.",
          },
          {
            question:
              "Can goods stored with OSS be dispatched straight to customers?",
            answer:
              "Yes. Warehousing and road dispatch are covered by one contract, so stock can be picked and loaded at the OSS facility without arranging a separate haulier.",
          },
          {
            question: "Which goods are suitable for OSS freight trucking?",
            answer:
              "Typical loads include general trading commodities, industrial components and palletized commercial goods. Standard handling applies to non-hazardous cargo, while specialised items are handled under separate safety procedures.",
          },
          {
            question:
              "Is it possible to follow a road shipment after it leaves the warehouse?",
            answer:
              "Yes. Digital tracking records shipment status from warehouse release until the goods reach the delivery address.",
          },
          {
            question: "Can I book a full truckload as well as smaller shared loads?",
            answer:
              "Both are available. Full truckloads suit larger consignments, and part loads let smaller shipments share truck space so you pay only for what you use.",
          },
          {
            question:
              "Are fixed delivery schedules available for regular inland routes?",
            answer:
              "Yes. Businesses that deliver on the same routes regularly can agree a fixed schedule instead of booking each trip separately.",
          },
          {
            question: "What contract options apply to freight trucking?",
            answer:
              "OSS offers short-term monthly agreements for occasional road freight and multi-year contracts for businesses that truck goods on a recurring basis.",
          },
          {
            question: "How does OSS keep freight trucking safe and consistent?",
            answer:
              "Road shipments follow international supply chain safety standards, with certified drivers, set documentation procedures and regular vehicle checks.",
          },
        ]}
      />

      {/* CTA */}
      <CTASection
        title="Connect Storage and Road Freight With OSS Freight Logistics Trucking"
        description="OSS can handle the road leg on its own, or together with warehousing and sea and air freight in one arrangement. Share your cargo details and routes with the OSS team to receive a trucking schedule and quote."
        buttonText="Get a Freight Trucking Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Yard-for-Rent-in-Sharjah.webp"
      />
    </>
  );
}
