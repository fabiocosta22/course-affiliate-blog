// Yearly guides share a slug apart from the year: best-ai-courses-2025,
// best-ai-courses-2026, best-ai-courses-2027.

// "best-ai-courses-2026" -> ["best-ai-courses", 2026]; other slugs -> [slug, null]
export function edition(slug) {
  const m = slug.match(/^(.*)-(20\d\d)$/);
  return m ? [m[1], Number(m[2])] : [slug, null];
}

// The newest published edition of the same guide, if newer than this post.
export function newerEdition(post, posts) {
  const [base, year] = edition(post.slug);
  if (!year) return null;
  return (
    posts
      .filter((p) => {
        const [b, y] = edition(p.slug);
        return b === base && y > year;
      })
      .sort((a, b) => edition(b.slug)[1] - edition(a.slug)[1])[0] || null
  );
}

// Listings show only the newest edition of each guide; older ones stay
// reachable (and link forward) but don't crowd the home and topic pages.
export function latestEditions(posts) {
  return posts.filter((post) => !newerEdition(post, posts));
}
