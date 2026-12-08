import { lazy } from "react";
import { useParams } from "react-router-dom";
import IndustryTemplate from "../../components/IndustryTemplate";
import NotFound from "../NotFound";

// Each industry's content is its own file in src/data/industries/, loaded only when
// that industry page is visited (instead of all 18 in one download). The <Suspense>
// in App.jsx covers the moment while it loads; the build's prerender waits for it.
const files = import.meta.glob(["../../data/industries/*.js", "!../../data/industries/index.js"]);
const pages = Object.fromEntries(
  Object.entries(files).map(([file, load]) => [
    file.match(/([^/]+)\.js$/)[1],
    lazy(() => load().then((m) => ({ default: () => <IndustryTemplate data={m.default} /> }))),
  ]),
);

export default function IndustryPage() {
  const { slug } = useParams();
  const Page = Object.hasOwn(pages, slug) ? pages[slug] : null;
  return Page ? <Page /> : <NotFound />;
}
