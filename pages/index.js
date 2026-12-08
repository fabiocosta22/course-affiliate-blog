import Link from "next/link";
import Container from "../components/Container";
import { getAllPosts } from "../lib/notion";
import { getTopics } from "../lib/topics";
import { latestEditions } from "../lib/editions";
import { baseUrl } from "../components/Container";

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "CourseFinderHub",
  url: baseUrl,
};

export async function getStaticProps() {
  const posts = latestEditions(await getAllPosts());
  return {
    props: {
      posts,
      topics: getTopics(posts).map(({ name, label, href, count }) => ({
        name,
        label,
        href,
        count,
      })),
    },
    revalidate: 60,
  };
}

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

// The hero showcases the post ticked "Featured" in Notion, or the newest one.
function FeaturedPost({ post }) {
  return (
    <Link
      href={`/${post.slug}`}
      className="group grid overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl transition-all duration-300 hover:border-blue-300 hover:shadow-2xl lg:grid-cols-5"
    >
      {post.coverImage && (
        <div className="relative overflow-hidden lg:col-span-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.coverImage}
            alt={post.title}
            fetchPriority="high"
            className="aspect-video h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-col justify-center p-8 lg:col-span-2 lg:p-10">
        <div className="mb-4 flex flex-wrap items-center gap-3 text-sm">
          <span className="rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-1 font-semibold uppercase tracking-wide text-white">
            Featured
          </span>
          {post.date && (
            <time dateTime={post.date} className="text-gray-500">
              {formatDate(post.date)}
            </time>
          )}
        </div>
        <h2 className="mb-4 text-2xl font-extrabold tracking-tight text-gray-900 transition group-hover:text-blue-600 sm:text-3xl">
          {post.title}
        </h2>
        <p className="mb-6 text-lg text-gray-600">{post.description}</p>
        <span className="inline-flex w-fit items-center rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 font-semibold text-white shadow-lg transition group-hover:from-blue-700 group-hover:to-indigo-700">
          Read the guide
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="ml-2 h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </span>
      </div>
    </Link>
  );
}

export default function Home({ posts, topics }) {
  const featured = posts.find((post) => post.featured) || posts[0];
  const latest = posts.filter((post) => post !== featured);

  return (
    <Container
      title="CourseFinderHub – Discover the Best Online Courses"
      description="Curated lists of top-rated online courses from platforms like Udemy, Coursera, and more."
      jsonLd={[websiteJsonLd]}
    >
      {/* Hero: site intro plus the featured post */}
      <section className="relative overflow-hidden py-12 sm:py-16">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-blue-50 to-indigo-100"></div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
              Find the Best Online Courses,{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Boost Your Career
              </span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Course guides that compare ratings, time commitment and who each
              course is for, so you can choose faster and advance your career.
            </p>
          </div>
          {featured && <FeaturedPost post={featured} />}
        </div>
      </section>

      {/* Browse by topic */}
      <section className="bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-5 text-lg font-semibold text-gray-900">
            Browse by topic
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {topics.map((topic) => (
              <Link
                key={topic.name}
                href={topic.href}
                className="rounded-full border border-blue-200 bg-blue-50 px-5 py-2 text-sm font-medium text-blue-800 transition hover:border-blue-400 hover:bg-blue-100"
              >
                {topic.label}
                <span className="ml-2 text-blue-500">{topic.count}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Reviews */}
      <section id="latest" className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Latest Course Reviews
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-xl text-gray-500">
              Expert insights to help you make informed learning decisions
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {latest.map((post) => {
              const imageUrl = post.coverImage;

              return (
                <Link
                  key={post.slug}
                  href={`/${post.slug}`}
                  className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:border-blue-300 hover:shadow-xl"
                >
                  {imageUrl && (
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={imageUrl}
                        alt={post.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="mb-3 text-xl font-bold text-gray-900 transition group-hover:text-blue-600">
                      {post.title}
                    </h3>

                    {/* Category Tags */}
                    {post.categories?.length > 0 && (
                      <div className="mb-4 flex flex-wrap gap-2">
                        {post.categories.map((category) => (
                          <span
                            key={category}
                            className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800"
                          >
                            {category}
                          </span>
                        ))}
                      </div>
                    )}

                    <p className="mb-4 line-clamp-3 text-gray-600">
                      {post.description || "No description available"}
                    </p>
                    <div className="flex items-center justify-end text-sm text-gray-500">
                      <span className="flex items-center font-semibold text-blue-600">
                        Read review
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="ml-1 h-4 w-4"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Ready to Advance Your Career?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-xl text-blue-100">
            Compare the top-rated courses side by side and pick the one that
            fits your goals.
          </p>
          <div className="mt-10">
            <Link
              href="#latest"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-base font-semibold text-blue-600 shadow-lg transition-all duration-300 hover:scale-105 hover:bg-gray-50"
            >
              Browse All Courses
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="ml-2 h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </Container>
  );
}
