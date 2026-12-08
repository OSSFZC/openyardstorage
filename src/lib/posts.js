
const time = (p) => new Date(p.publishedAt).getTime() || 0;

// Newest first by the date shown on the post (its publish date).
export const byNewest = (a, b) => time(b) - time(a);

// Every post (Sanity + the ones in src/data/localPosts.js), newest first.
// The Sanity client and the post texts load only when posts are asked for, so they
// stay out of the JavaScript every page downloads.
export async function fetchAllPosts() {
  const [{ client }, { localPosts }] = await Promise.all([import("../sanityClient"), import("../data/localPosts")]);
  let sanityPosts = [];
  try {
    sanityPosts = await client.fetch(`
      *[_type == "post"]{
        _id,
        title,
        slug,
        "publishedAt": coalesce(publishedAt, _createdAt),
        mainImage{ asset->{url} }
      }
    `);
  } catch (error) {
    console.error(error);
  }
  const localSlugs = new Set(localPosts.map((p) => p.slug.current));
  return [...localPosts, ...sanityPosts.filter((p) => !localSlugs.has(p.slug?.current))].sort(byNewest);
}

