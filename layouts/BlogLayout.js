import Container, { baseUrl, absolute } from "../components/Container";
import { primaryTopic } from "../lib/topics";

const publisher = {
  "@type": "Organization",
  name: "CourseFinderHub",
  url: baseUrl,
  logo: { "@type": "ImageObject", url: `${baseUrl}/site.png` },
};

export default function BlogLayout({ children, post }) {
  const url = `${baseUrl}/${post.slug}`;
  const topic = primaryTopic(post);
  const crumbs = [
    { name: "Home", item: baseUrl },
    ...(topic ? [{ name: topic.label, item: baseUrl + topic.href }] : []),
    { name: post.title, item: url },
  ];
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.description || undefined,
      image: post.coverImage ? [absolute(post.coverImage)] : undefined,
      datePublished: post.date || undefined,
      dateModified: post.updated || post.date || undefined,
      author: {
        "@type": "Organization",
        name: "CourseFinderHub",
        url: baseUrl,
      },
      publisher,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((crumb, i) => ({
        "@type": "ListItem",
        position: i + 1,
        ...crumb,
      })),
    },
  ];

  return (
    <Container
      title={post.title}
      description={post.description}
      date={post.date}
      type="article"
      image={post.coverImage}
      jsonLd={jsonLd}
    >
      <article className="mx-auto w-full max-w-4xl">
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          {children}
        </div>
      </article>
    </Container>
  );
}
