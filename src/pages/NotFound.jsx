import { useEffect } from "react";
import { Link } from "react-router-dom";

// Shown for any address the site doesn't have. On Vercel the same address also
// returns HTTP 404 (dist/404.html, written by scripts/prerender.js).
export default function NotFound() {
  useEffect(() => {
    document.title = "Page Not Found | OSS FZC";
    let robots = document.querySelector("meta[name='robots']");
    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.appendChild(robots);
    }
    robots.content = "noindex";
    return () => robots.remove();
  }, []);

  return (
    <section className="flex items-center justify-center min-h-[80vh] bg-gray-900 px-6 pt-40 pb-20">
      <div className="text-center max-w-xl">
        <p className="text-red-500 font-semibold tracking-wide mb-3">404</p>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Page not found
        </h1>
        <p className="text-lg text-gray-300 mb-8">
          The page you are looking for has moved or no longer exists.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg"
          >
            Back to Home
          </Link>
          <Link
            to="/services"
            className="inline-block border border-white text-white hover:bg-white hover:text-gray-900 px-6 py-3 rounded-lg"
          >
            View Our Services
          </Link>
        </div>
      </div>
    </section>
  );
}
