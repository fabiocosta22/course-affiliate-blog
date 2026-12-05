import { getAllPosts } from "../lib/notion";
import { baseUrl } from "../components/Container";
import { getTopics } from "../lib/topics";

const STATIC_PATHS = [
  "",
  "/ai",
  "/categories",
  "/legal/privacy",
  "/legal/terms",
  "/legal/affiliate",
];

const escape = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function entry(path, lastmod) {
  return [
    "  <url>",
    `    <loc>${escape(baseUrl + path)}</loc>`,
    lastmod ? `    <lastmod>${lastmod}</lastmod>` : null,
    "  </url>",
  ]
    .filter(Boolean)
    .join("\n");
}

export async function getServerSideProps({ res }) {
  const posts = await getAllPosts();

  const urls = [
    ...STATIC_PATHS.map((path) => entry(path)),
    ...posts.map((post) =>
      entry(`/${post.slug}`, (post.updated || post.date || "").slice(0, 10)),
    ),
    ...getTopics(posts).map((topic) => entry(topic.href)),
  ];

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=3600, stale-while-revalidate=86400",
  );
  res.write(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
  );
  res.end();

  return { props: {} };
}

export default function Sitemap() {
  return null;
}
