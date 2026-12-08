import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import CanonicalTag from "./components/CanonicalTag";
import WhatsAppButton from "./components/WhatsAppButton";
import TawkChat from "./components/TawkChat";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const HomePage = lazy(() => import("./pages/home/page"));
const OurStory = lazy(() => import("./pages/about/OurStory"));
const Founder = lazy(() => import("./pages/about/Founder"));
const VisionMission = lazy(() => import("./pages/about/VisionMission"));
const Inspiration = lazy(() => import("./pages/about/Inspiration"));
const YardForRentInSharjah = lazy(() => import("./pages/services/yard-for-rent-sharjah"));
const ContactUs = lazy(() => import("./pages/contact-us/Contact-us"));

const WeatherfordDrillingInternational = lazy(() => import("./pages/projects/weatherford-drilling-International"));
const Apache = lazy(() => import("./pages/projects/apache"));
const TrinidadDrilling = lazy(() => import("./pages/projects/trinidad-drilling"));

const WoodenCrating = lazy(() => import("./pages/services/wooden-crating"));
const TemperatureControlledWarehouse = lazy(() => import("./pages/services/temperature-controlled-warehouse"));
const StorageWarehouseForRent = lazy(() => import("./pages/services/storage-warehouse-for-rent"));
const ShipSpareClearance = lazy(() => import("./pages/services/ship-spare-clearance"));
const MedicalEquipmentHealthcareStorage = lazy(() => import("./pages/services/MedicalEquipmentHealthcareStorage"));
const LogisticsTransportSharjah = lazy(() => import("./pages/services/LogisticsTransportSharjah"));
const InventoryManagementSolutions = lazy(() => import("./pages/services/InventoryManagementSolutions"));
const InternationalTruckShipping = lazy(() => import("./pages/services/InternationalTruckShipping"));
const HealthCareStorageSolutions = lazy(() => import("./pages/services/HealthCareStorageSolutions"));
const FreightShippingService = lazy(() => import("./pages/services/FreightShippingService"));
const ContainerCrossStuffing = lazy(() => import("./pages/services/ContainerCrossStuffing"));
const BreakBulkCargoClearance = lazy(() => import("./pages/services/BreakBulkCargoClearance"));
const LashingRepackingServices = lazy(() => import("./pages/services/LashingRepackingServices"));
const ShippingLogisticManagement = lazy(() => import("./pages/services/ShippingLogisticManagement"));
const SmallStorageWarehouse = lazy(() => import("./pages/services/SmallStorageWarehouse"));
const HamriyahWarehouse = lazy(() => import("./pages/services/HamriyahWarehouse"));
const StorageSpaceSharjah = lazy(() => import("./pages/services/StorageSpaceSharjah"));
const StorageWarehouseDubai = lazy(() => import("./pages/services/StorageWarehouseDubai"));
const StorageSpaceDubai = lazy(() => import("./pages/services/StorageSpaceDubai"));
const StorageFacilityAbuDhabi = lazy(() => import("./pages/services/StorageFacilityAbuDhabi"));
const ChillerStorageWarehouse = lazy(() => import("./pages/services/ChillerStorageWarehouse"));
const FreightLogisticsTrucking = lazy(() => import("./pages/services/FreightLogisticsTrucking"));
const ForwardingFreightCompanies = lazy(() => import("./pages/services/ForwardingFreightCompanies"));
const InternationalShippingForwarder = lazy(() => import("./pages/services/InternationalShippingForwarder"));
const FreightForwardingCompaniesSharjah = lazy(() => import("./pages/services/FreightForwardingCompaniesSharjah"));
const CargoServiceDubai = lazy(() => import("./pages/services/CargoServiceDubai"));
const LogisticTruckCompanySharjah = lazy(() => import("./pages/services/LogisticTruckCompanySharjah"));
const ContainerFreightLogistics = lazy(() => import("./pages/services/ContainerFreightLogistics"));
const FreightLogisticsServices = lazy(() => import("./pages/services/FreightLogisticsServices"));
const FreightForwardingManagement = lazy(() => import("./pages/services/FreightForwardingManagement"));
const CustomsClearanceServices = lazy(() => import("./pages/services/CustomsClearanceServices"));
const HamriyahPortSharjah = lazy(() => import("./pages/services/HamriyahPortSharjah"));
const InternationalShippingAir = lazy(() => import("./pages/services/InternationalShippingAir"));
const ShippingCompaniesSharjah = lazy(() => import("./pages/services/ShippingCompaniesSharjah"));
const TransportLogisticSharjah = lazy(() => import("./pages/services/TransportLogisticSharjah"));
const WarehouseStorageSpace = lazy(() => import("./pages/services/WarehouseStorageSpace"));
const IndustryPage = lazy(() => import("./pages/industries-we-serve/IndustryPage"));
const LocationPage = lazy(() => import("./pages/locations/LocationPage"));
const ServicesPage = lazy(() => import("./pages/services"));
const BlogDetail = lazy(() => import("./pages/BlogDetail"));
const News = lazy(() => import("./pages/News"));
const Terms = lazy(() => import("./pages/Terms"));
const OpenYardStorage = lazy(() => import("./pages/home/openyardstorangefacility"));

const ThankYou = lazy(() => import("./pages/thank-you"));
const NotFound = lazy(() => import("./pages/NotFound"));

// In the browser. The build also renders <AppContent> to HTML for every route
// (src/entry-server.jsx, scripts/prerender.js) so the page text is in the raw HTML.
export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export function AppContent() {
  return (
    <>
      <CanonicalTag />
      <Navbar />

      {/* Page Content. Every page except Home is its own JavaScript file, loaded when it is visited. */}
      <Suspense fallback={<div className="min-h-screen" />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about/our-story" element={<OurStory />} />
        <Route path="/about/Founder" element={<Founder />} />
        <Route path="/about/vision-mission" element={<VisionMission />} />
        <Route path="/about/inspiration" element={<Inspiration />} />
        <Route
          path="/services/yard-for-rent-sharjah"
          element={<YardForRentInSharjah />}
        />

        <Route path="/contact-us" element={<ContactUs />} />
        <Route
          path="/projects/weatherford-drilling-international"
          element={<WeatherfordDrillingInternational />}
        />
        <Route path="/projects/apache" element={<Apache />} />
        <Route
          path="/projects/trinidad-drilling"
          element={<TrinidadDrilling />}
        />
        <Route path="/services/wooden-crating" element={<WoodenCrating />} />
        <Route
          path="/services/temperature-controlled-warehouse"
          element={<TemperatureControlledWarehouse />}
        />
        <Route
          path="/services/storage-warehouse-for-rent"
          element={<StorageWarehouseForRent />}
        />
        <Route
          path="/services/ship-spare-clearance"
          element={<ShipSpareClearance />}
        />
        <Route
          path="/services/medical-equipment-healthcare-storage"
          element={<MedicalEquipmentHealthcareStorage />}
        />
        <Route
          path="/services/logistics-transport-sharjah"
          element={<LogisticsTransportSharjah />}
        />
        <Route
          path="/services/inventory-management-solutions"
          element={<InventoryManagementSolutions />}
        />
        <Route
          path="/services/international-truck-shipping"
          element={<InternationalTruckShipping />}
        />
        <Route
          path="/services/health-care-storage-solutions"
          element={<HealthCareStorageSolutions />}
        />
        <Route
          path="/services/freight-shipping-service"
          element={<FreightShippingService />}
        />
        <Route
          path="/services/container-cross-stuffing"
          element={<ContainerCrossStuffing />}
        />
        <Route
          path="/services/break-bulk-cargo-clearance"
          element={<BreakBulkCargoClearance />}
        />
        <Route
          path="/services/lashing-repacking-services"
          element={<LashingRepackingServices />}
        />

        <Route
          path="/services/shipping-logistic-management"
          element={<ShippingLogisticManagement />}
        />
        <Route
          path="/services/small-storage-warehouse-for-rent"
          element={<SmallStorageWarehouse />}
        />
        <Route
          path="/services/hamriyah-free-zone-warehouse-rent"
          element={<HamriyahWarehouse />}
        />
        <Route
          path="/services/storage-space-sharjah"
          element={<StorageSpaceSharjah />}
        />
        <Route
          path="/services/storage-warehouse-dubai"
          element={<StorageWarehouseDubai />}
        />
        <Route
          path="/services/storage-space-rent-dubai"
          element={<StorageSpaceDubai />}
        />
        <Route
          path="/services/storage-facility-abu-dhabi"
          element={<StorageFacilityAbuDhabi />}
        />
        <Route
          path="/services/chiller-storage-warehouse"
          element={<ChillerStorageWarehouse />}
        />
        <Route
          path="/services/freight-logistics-trucking"
          element={<FreightLogisticsTrucking />}
        />
        <Route
          path="/services/forwarding-freight-companies"
          element={<ForwardingFreightCompanies />}
        />
        <Route
          path="/services/international-shipping-forwarder"
          element={<InternationalShippingForwarder />}
        />
        <Route
          path="/services/freight-forwarding-companies-sharjah"
          element={<FreightForwardingCompaniesSharjah />}
        />
        <Route
          path="/services/cargo-service-dubai"
          element={<CargoServiceDubai />}
        />
        <Route
          path="/services/logistic-truck-company-sharjah"
          element={<LogisticTruckCompanySharjah />}
        />
        <Route
          path="/services/container-freight-logistics"
          element={<ContainerFreightLogistics />}
        />
        <Route
          path="/services/container-logistics-transport-sharjah"
          element={<Navigate to="/services/container-freight-logistics" replace />}
        />
        <Route
          path="/services/freight-logistics-services"
          element={<FreightLogisticsServices />}
        />
        <Route
          path="/services/freight-forwarding-management"
          element={<FreightForwardingManagement />}
        />
        <Route
          path="/services/hamriyah-port-sharjah"
          element={<HamriyahPortSharjah />}
        />
        <Route
          path="/services/international-shipping-air"
          element={<InternationalShippingAir />}
        />
        <Route
          path="/services/shipping-companies-sharjah"
          element={<ShippingCompaniesSharjah />}
        />
        <Route
          path="/services/transport-logistic-service-sharjah"
          element={<TransportLogisticSharjah />}
        />
        <Route
          path="/services/warehouse-storage-space-for-rent"
          element={<WarehouseStorageSpace />}
        />
                <Route path="/services/customs-clearance-services" element={<CustomsClearanceServices/>}/>

        <Route path="/industries/:slug" element={<IndustryPage />} />
        <Route path="/locations/:slug" element={<LocationPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/blogs/:slug" element={<BlogDetail />} />
        <Route path="/news" element={<News />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/open-yard-storage-facility" element={<OpenYardStorage />}/>
        <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>

      <Footer />
      <WhatsAppButton />
      <TawkChat />
    </>
  );
}
