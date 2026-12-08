import { useEffect, useState } from "react";
import { fetchAllPosts } from "../lib/posts";
import { Link } from "react-router-dom";

export default function News() {
  const [allBlogs, setAllBlogs] = useState(null); // null while loading
  const [currentPage, setCurrentPage] = useState(1);

  const blogsPerPage = 6;

  // All posts (Sanity + src/data/localPosts.js), newest first; paged here in the browser.
  useEffect(() => {
    fetchAllPosts().then(setAllBlogs);
  }, []);

  const totalPages = Math.ceil((allBlogs?.length || 0) / blogsPerPage);
  const blogs = (allBlogs || []).slice((currentPage - 1) * blogsPerPage, currentPage * blogsPerPage);

  return (
    <main>
      {/* HERO */}
      <section className="bg-gray-700 py-32 text-center">
        <h1 className="text-4xl font-bold text-white/80">News & Blogs</h1>
        <p className="mt-2 text-sm opacity-80 text-white/80">
          Latest updates, insights & logistics trends
        </p>
      </section>

      {/* BLOG GRID */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">

          {blogs.length === 0 ? (
            <p className="text-center">{allBlogs ? "No blogs found" : "Loading..."}</p>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogs.map((blog) => {
                  const date = new Date(blog.publishedAt);

                  return (
                    <Link
                      key={blog._id}
                      to={`/blogs/${blog.slug?.current}`}
                      className="group"
                    >
                      <div className="rounded-xl overflow-hidden">
                        <img
                          src={blog.mainImage?.asset?.url || "/images/services/Yard-for-Rent-in-Sharjah.webp"}
                          alt={blog.title}
                          className="h-[250px] w-full object-cover group-hover:scale-105 transition"
                        />
                      </div>

                      <div className="mt-4">
                        <p className="text-xs text-gray-600">
                          {date.toDateString()}
                        </p>

                        <h3 className="mt-2 font-semibold text-gray-800 group-hover:text-red-600">
                          {blog.title}
                        </h3>
                      </div>
                    </Link>
                  );
                })}
              </div>

              {/* ✅ Pagination */}
              <div className="flex justify-center mt-10 gap-2 flex-wrap">
                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index + 1)}
                    className={`px-4 py-2 rounded ${
                      currentPage === index + 1
                        ? "bg-red-600 text-white"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>

              {/* ✅ Prev / Next */}
              <div className="flex justify-center mt-6 gap-4">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                  className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
                >
                  Prev
                </button>

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                  className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
