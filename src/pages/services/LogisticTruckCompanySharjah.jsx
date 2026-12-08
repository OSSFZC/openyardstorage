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
import {
  FiFileText,
  FiClock,
  FiDollarSign,
  FiTrendingUp,
} from "react-icons/fi";

import useMeta from "../../hooks/useMeta";
import { pageMeta } from "../../data/pageMeta";
import LeftalignedCards from "../../components/LeftalignedCards";
import CardsFeatures from "../../components/CardsFeatures";

export default function LogisticTruckCompanySharjah() {
  useMeta(pageMeta["/services/logistic-truck-company-sharjah"].title, pageMeta["/services/logistic-truck-company-sharjah"].description);

  return (
    <>
      {/* HERO */}
      <InnerHero
        eyebrow="Local Haulage Based in Hamriyah, Sharjah"
        title="Logistic Truck Company in Sharjah"
        subtitle="OSS is a logistic truck company in Sharjah that moves cargo by road from its base in Hamriyah Free Zone to ports, airports, factories and business premises across the emirates. Because road dispatch runs from the same site where goods are stored, Sharjah businesses can arrange storage and local haulage with one company instead of two."
        buttonText="Request a Trucking Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Yard-for-Rent-in-Sharjah.webp"
      />

      <TrustedSlider
        title="Trusted by Sharjah and UAE Businesses for Local Haulage"
        description="Customers using OSS as a logistic truck company include trading firms based in Sharjah's free zones, manufacturers making regular deliveries within the UAE, and importers who need goods moved from the port to their own premises or to their customers."
      />

      {/* PROBLEM SECTION */}
      <ChallengeSection
        // subtitle="Facing Delays and Complexities?"
        title="Why Businesses Need a Dedicated Logistic Truck Company in Sharjah"
        description="Companies moving goods around Sharjah and the wider UAE without a regular trucking partner often run into four issues:"
        // description2="Navigating the logistics landscape in Sharjah can be daunting, with its unique infrastructure challenges and regulatory hurdles. Traditional logistic companies often struggle to deliver on their promises, leaving you frustrated and incurring additional costs."
        rightTitle="Problem Statement"
        rightBg="#C5F7FF"
        cards={[
          {
            icon: FiClock,
            title: "Storage in one place, trucks from another",
            text: "When the warehouse and the haulier are separate firms, every local delivery needs two bookings and extra waiting.",
          },
          {
            icon: FiTrendingUp,
            title: "Delivery slots that keep changing",
            text: "Booking a different truck each time makes it hard to promise customers a reliable delivery window.",
          },
          {
            icon: FiFileText,
            title: "Paperwork for moves between emirates",
            text: "Goods leaving a free zone or travelling between emirates need correct documents, and mistakes hold trucks up.",
          },
          {
            icon: FiDollarSign,
            title: "No update after the truck leaves",
            text: "Once a local delivery is on its way, many businesses have no way to check its progress.",
          },
        ]}
      />

      <LeftalignedCards
        title="How OSS Handles Local Trucking in Sharjah"
        description="What changes when OSS runs your haulage:"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "Warehouse and truck on one site",
            description:
              "Goods are stored in Hamriyah and loaded for dispatch without leaving OSS hands.",
          },
          {
            image: "/images/locations/schedule.png",
            title: "A regular trucking partner",
            description:
              "Working with one coordinated team makes pickup and delivery times more predictable.",
          },
          {
            image: "/images/services/offer.webp",
            title: "Documents prepared before loading",
            description:
              "Delivery and route paperwork is ready before the truck sets off.",
          },
          {
            image: "/images/services/online-test.png",
            title: "Updates during the journey",
            description:
              "You can see when cargo leaves the warehouse and when it is delivered.",
          },
        ]}
      />
      {/* SOLUTIONS */}
      <FeatureSection
        eyebrow="What Sets OSS Apart"
        title="A Logistic Truck Company in Sharjah With Its Own Storage Base"
        description={`Many trucking firms in the UAE only move cargo; they do not store it. OSS does both. Goods held in an OSS warehouse in Hamriyah Free Zone can be loaded straight onto a truck, so there is no transfer to another company's vehicle and no extra wait between storage and delivery. This is the main difference between OSS and a standalone logistic truck company.

From Hamriyah, the E311 and E611 roads give quick access to the rest of Sharjah, Dubai and the northern emirates. Each trucking contract is set up around the cargo type, how often deliveries run and where they go, which matters most for businesses making regular deliveries inside the UAE.

What local customers get from OSS trucking and storage together:`}
        features={[
          {
            image: "/images/services/tracking.png",
            title: "Barcode and RFID records",
            description:
              "Each load is scanned as it is handled, from the warehouse floor to the delivery point.",
          },
          {
            image: "/images/services/logistic.png",
            title: "Local dispatch team",
            description:
              "Coordinators in Sharjah arrange loading, paperwork and delivery times for each truck.",
          },
          {
            image: "/images/services/track.webp",
            title: "Close to E311 and E611",
            description:
              "Quick road access from Hamriyah to destinations across Sharjah and the wider UAE.",
          },
          {
            image: "/images/services/truck.png",
            title: "Small or full loads",
            description:
              "From small parcels to a full truckload, local deliveries of different sizes are handled.",
          },
          {
            image: "/images/services/stock.png",
            title: "Storage and haulage, one agreement",
            description:
              "Warehousing and local trucking are covered in a single contract.",
          },
        ]}
      />

      {/* SERVICES */}
      <ServiceGridSection
        eyebrow="Services"
        title="Trucking Services From Our Sharjah Base"
        services={[
          {
            title: "Sharjah and Cross-Emirate Haulage",
            image: "/images/services/inland-transport.webp",
            description:
              "Planned road transport from Sharjah to warehouses, ports, airports and business locations in other emirates, with delivery times agreed before the truck leaves.",
          },
          {
            title: "Dispatch From Hamriyah Storage",
            image: "/images/services/dispatch.webp",
            description:
              "Stock kept in OSS storage is loaded and sent out by the same team, so local deliveries do not depend on a second logistics provider.",
          },
          {
            title: "FTL and LTL Within the UAE",
            image: "/images/services/cross-docking.webp",
            alt: "Warehouse Companies in UAE by Open Yard Storage FZC",
            description:
              "Send a full truck for larger orders or share space for smaller loads, and pay only for the truck capacity your goods need.",
          },
          {
            title: "Delivery and Route Paperwork",
            image: "/images/locations/fleet-reoute.webp",
            alt: "Logistic Truck Company in Sharjah by Open Yard Storage FZC",
            description:
              "Transport documents, delivery notes and any checkpoint paperwork are arranged before departure to help trucks keep moving.",
          },
          {
            title: "Local Delivery Tracking",
            image: "/images/services/shipment-tracking.webp",
            description:
              "Digital tracking shows where a load is, how the trip is progressing and when it has been delivered.",
          },
          {
            title: "Regular Route Schedules",
            image: "/images/services/schedule.webp",
            alt: "Cargo Service to Dubai by Open Yard Storage FZC",
            description:
              "Businesses supplying the same customers or sites on a regular basis can set fixed trucking days for predictable local distribution.",
          },
        ]}
      />
      <CardsFeatures
        eyebrow="Industries We Serve"
        title="Local Trucking for Five Business Sectors"
        features={[
          {
            image: "/images/services/warehouseicon.png",
            title: "General Trading and Export",
            description:
              "Traded goods move between storage, buyers and ports on regular road runs.",
          },
          {
            image: "/images/locations/factory.webp",
            title: "Industrial Manufacturing",
            description:
              "Factories receive parts and send out finished products on fixed local schedules.",
          },
          {
            image: "/images/industries/protection.webp",
            title: "Healthcare and Pharmaceutical",
            description:
              "Time-sensitive supplies travel directly from storage to their delivery points within the UAE.",
          },
          {
            image: "/images/services/online-store.png",
            title: "Retail and E-Commerce",
            description:
              "Shops and online sellers restock quickly from Sharjah storage during busy periods.",
          },
          {
            image: "/images/locations/oil.png",
            title: "Oil and Gas Support",
            description:
              "Urgent parts are trucked from storage to project sites to keep work on track.",
          },
        ]}
      />

      <FreeZoneFeatureSection
        eyebrow="Free Zone Storage "
        title="Trucking In and Out of Sharjah's Free Zones"
        description="Local haulage often starts or ends in a free zone, and customs steps can slow a truck down if they are left until the last minute. OSS storage is near the SAIF Zone and Hamriyah Free Zone, so customs handling for trucked goods is arranged while the load is being prepared, keeping duty-related steps efficient and part of the dispatch."
      />

      {/* STATS */}
      <StatsSection
        title="OSS in Numbers"
        stats={[
          {
            value: 260000,
            suffix: "+",
            unit: "sq ft",
            label: "Total Managed Footprint",
            description: "Of storage space behind our Sharjah trucking.",
          },
          {
            value: 140,
            suffix: "+",
            unit: "Clients",
            label: "Enterprise Client Base",
            description: "Manufacturing, trading and export businesses served.",
          },
          {
            value: 12000,
            suffix: "+",
            unit: "Pallets",
            label: "Monthly Freight Throughput",
            description: "Pallets received and dispatched every month.",
          },
          {
            value: 24,
            suffix: "/7",
            label: "Facility Security",
            description: "Camera monitoring and automatic fire suppression on site.",
          },
          {
            value: 1,
            unit: "Network",
            label: "Route Coverage",
            description:
              "Haulage routes from Hamriyah to business locations around the UAE.",
          },
        ]}
      />
      {/* ABOUT + TEAM */}
      <DualInfoSection
        items={[
          {
            title: "About Us",
            subtitle: "Sharjah Haulage Backed by Warehousing Experience",
            description:
              "OSS has been a storage and logistics provider in the UAE since 2006 and has grown into a logistic truck company in Sharjah next to its warehousing and sea and air freight services. Quick paperwork, coordination from warehouse to delivery point and planning for each route are standard on every trucking job. \n\n Local trucking clients work with a dedicated account manager, can adjust schedules as their needs change, and rely on a team that regularly arranges road transport to many UAE destinations.",
          },
          {
            title: "Our Team",
            subtitle: "Our Sharjah Dispatch and Warehouse Team",
            description:
              "Trucking at OSS is organised by dispatch coordinators, documentation specialists and warehouse technicians based in Sharjah, who prepare route paperwork, load vehicles and set delivery times for haulage across the UAE.",
          },
        ]}
      />

      {/* FAQ */}
      <FAQSection
        eyebrow="FAQ"
        title="Questions About Our Sharjah Trucking Service"
        faqs={[
          {
            question: "Is OSS a logistic truck company in Sharjah?",
            answer:
              "Yes. OSS arranges road transport from its storage base in Hamriyah Free Zone, Sharjah, for deliveries within the emirate and to other parts of the UAE, alongside its warehousing and sea and air freight services.",
          },
          {
            question: "Where does OSS trucking start from?",
            answer:
              "Road dispatch is coordinated from OSS storage in Hamriyah Free Zone, which has access to the E311 and E611 roads for onward travel across the UAE.",
          },
          {
            question:
              "Can OSS deliver to other emirates as well as within Sharjah?",
            answer:
              "Yes. Cross-emirate trucking connects Sharjah with warehouses, ports, airports and business locations elsewhere in the UAE.",
          },
          {
            question:
              "Do I need a separate warehouse if I use OSS for trucking?",
            answer:
              "No. Storage and local trucking can be covered by one contract, so goods are kept at OSS and loaded for delivery when you need them.",
          },
          {
            question: "What paperwork does OSS prepare for local deliveries?",
            answer:
              "Route documents, delivery notes and any checkpoint paperwork are prepared before the truck leaves, which helps avoid delays on the way.",
          },
          {
            question: "Can I set a regular delivery day for the same route?",
            answer:
              "Yes. Fixed schedules can be agreed for repeat routes, so you do not have to book a truck for each delivery.",
          },
          {
            question: "What kinds of cargo does OSS truck within the UAE?",
            answer:
              "OSS carries general trading goods, industrial components and palletized commercial cargo by road. Non-hazardous items are handled under standard procedures, and specialised cargo has its own safety procedures.",
          },
          {
            question: "How will I know when my delivery has arrived?",
            answer:
              "Digital tracking shows the status of each load from the moment it leaves the warehouse until delivery is confirmed.",
          },
          {
            question:
              "What contract lengths are available for trucking in Sharjah?",
            answer:
              "Short-term monthly agreements suit occasional deliveries, and multi-year contracts are available for businesses with ongoing trucking needs.",
          },
          {
            question:
              "What safety standards does OSS follow as a logistic truck company?",
            answer:
              "OSS works to international supply chain safety standards, with certified drivers, clear documentation procedures and routine checks on vehicles.",
          },
        ]}
      />

      {/* CTA */}
      <CTASection
        title="Arrange Local Haulage With a Logistic Truck Company in Sharjah"
        description="Use OSS for trucking only, or keep your goods in our Hamriyah storage and have them delivered from there. Tell the OSS team where your cargo needs to go to get a trucking schedule and quote."
        buttonText="Get a Sharjah Trucking Quote"
        buttonLink="/contact-us"
        backgroundImage="/images/services/Explore-More.webp"
      />
    </>
  );
}
