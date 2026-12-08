import { lazy } from "react";
import { useParams } from "react-router-dom";
import LocationTemplate from "../../components/LocationTemplate";
import NotFound from "../NotFound";

// Each location's content loads only when that page is visited (not all five at
// once). Address -> data file in src/data/locations/.
const files = {
  "shipping-companies-in-sharjah": () => import("../../data/locations/shipping-sharjah"),
  "hamriyah-port-sharjah": () => import("../../data/locations/hamriyah-port-sharjah"),
  "cargo-service-to-dubai": () => import("../../data/locations/cargo-dubai"),
  "storage-facility-in-abu-dhabi": () => import("../../data/locations/storage-abu-dhabi"),
  "storage-facility-in-sharjah": () => import("../../data/locations/storage-sharjah"),
};
const pages = Object.fromEntries(
  Object.entries(files).map(([slug, load]) => [
    slug,
    lazy(() => load().then((m) => ({ default: () => <LocationTemplate data={m.default} /> }))),
  ]),
);

export default function LocationPage() {
  const { slug } = useParams();
  const Page = Object.hasOwn(pages, slug) ? pages[slug] : null;
  return Page ? <Page /> : <NotFound />;
}
