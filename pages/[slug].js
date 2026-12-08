import BlogLayout from "../layouts/BlogLayout";
import { getAllPosts, getBlocksDeep } from "../lib/notion";
import { formatDate } from "../lib/format";
import { RenderBlocks } from "../components/ContentBlocks";
import Link from "next/link";
import { PostContext, withSubIds } from "../lib/affiliate";
import { isTopic, primaryTopic, topicHref, topicLabel } from "../lib/topics";
import GuideSignup from "../components/GuideSignup";
import { newerEdition as findNewerEdition } from "../lib/editions";

export default function Post({ post, blocks, relatedPosts, newerEdition }) {
  const {
    title,
    description,
    coverImage: imageUrl,
    ctaUrl,
    ctaLabel,
    categories,
    readingTime,
  } = post;
  const ctaLink = ctaUrl || "#";
  const ctaHref = (placement) =>
    withSubIds(ctaLink, { slug: post.slug, placement });
  const topic = primaryTopic(post);
  const topics = categories.filter(isTopic);
  const updated = formatDate(post.updated || post.date);

  return (
    <BlogLayout post={post}>
      <article className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm">
          <ol className="flex space-x-2 text-gray-500">
            <li>
              <Link href="/" className="hover:text-blue-600">
                Home
              </Link>
            </li>
            <li>/</li>
            {topic && (
              <>
                <li>
                  <Link href={topic.href} className="hover:text-blue-600">
                    {topic.label}
                  </Link>
                </li>
                <li>/</li>
              </>
            )}
            <li className="max-w-xs truncate font-medium text-gray-900 sm:max-w-md">
              {title}
            </li>
          </ol>
        </nav>

        {newerEdition && (
          <Link
            href={`/${newerEdition.slug}`}
            className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-amber-300 bg-amber-50 px-5 py-4 text-amber-900 transition hover:bg-amber-100"
          >
            <span>
              <strong>There&apos;s a newer edition of this guide:</strong>{" "}
              {newerEdition.title}
            </span>
            <span className="shrink-0 font-semibold">Read it →</span>
          </Link>
        )}

        {/* Category Tag & Meta */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          {topics.map((name) => (
            <Link
              key={name}
              href={topicHref(name)}
              className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800 hover:bg-blue-200"
            >
              {topicLabel(name)}
            </Link>
          ))}
          {readingTime && (
            <>
              <span className="text-sm text-gray-500">
                {readingTime} min read
              </span>
              <span className="text-sm text-gray-500">•</span>
            </>
          )}
          {updated && (
            <span className="text-sm text-gray-500">Updated {updated}</span>
          )}
        </div>

        {/* Hero Section */}
        <header className="mb-8 text-center">
          <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
            {title}
          </h1>

          {description && (
            <p className="mx-auto mb-6 max-w-3xl text-lg text-gray-600">
              {description}
            </p>
          )}

          {/* Primary CTA */}
          {ctaLink !== "#" && (
            <div className="mb-8">
              <a
                href={ctaHref("cta-top")}
                target="_blank"
                rel="noopener sponsored"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl"
              >
                <span>🚀 {ctaLabel || "Enroll Now"}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
              <p className="mt-2 text-sm text-gray-500">
                * This post contains affiliate links. We may earn a commission
                at no extra cost to you.
              </p>
            </div>
          )}
        </header>

        {/* Hero Image */}
        {imageUrl && (
          <div className="relative mb-12 overflow-hidden rounded-2xl shadow-xl">
            <img
              src={imageUrl}
              alt={title}
              className="h-64 w-full object-cover sm:h-80 md:h-96"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        )}

        {/* Main Content */}
        <div className="prose prose-lg prose-blue mx-auto max-w-none">
          <PostContext.Provider value={{ slug: post.slug }}>
            <RenderBlocks blocks={blocks} />
          </PostContext.Provider>
        </div>

        {/* Bottom CTA Section */}
        {ctaLink !== "#" && (
          <div className="mt-16 rounded-2xl bg-gradient-to-r from-gray-50 to-blue-50 p-8 text-center">
            <h3 className="mb-4 text-2xl font-bold text-gray-900">
              Ready to Start Your Learning Journey?
            </h3>
            <p className="mx-auto mb-6 max-w-2xl text-gray-600">
              Take the next step in your career with one of these carefully
              selected courses. Your future self will thank you!
            </p>
            <a
              href={ctaHref("cta-bottom")}
              target="_blank"
              rel="noopener sponsored"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-green-600 to-emerald-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-green-700 hover:to-emerald-700 hover:shadow-xl"
            >
              <span>🎯 Start Learning Today</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
          </div>
        )}

        <GuideSignup />

        {/* Related Posts */}
        {relatedPosts?.length > 0 && (
          <div className="mt-20 border-t border-gray-200 pt-10">
            <h3 className="mb-8 text-2xl font-bold text-gray-900">
              Related Courses & Guides
            </h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/${post.slug}`}
                  className="group block h-full rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-md"
                >
                  <h4 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600">
                    {post.title}
                  </h4>
                  <div className="mt-3 flex items-center text-sm font-medium text-blue-600">
                    <span>Read more</span>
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
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Author/Disclaimer */}
        <div className="mt-16 border-t border-gray-200 pt-8 text-center">
          <div className="rounded-lg bg-yellow-50 p-6">
            <h4 className="mb-2 font-semibold text-gray-900">⚠️ Disclaimer</h4>
            <p className="text-sm text-gray-600">
              We may earn a commission when you enroll in courses through our
              affiliate links, at no additional cost to you. All recommendations
              are based on research and genuine value to our readers.
            </p>
          </div>
        </div>
      </article>
    </BlogLayout>
  );
}

function countWords(blocks) {
  return blocks.reduce((total, block) => {
    const value = block[block.type] || {};
    const richText = [
      ...(value.rich_text || []),
      ...(value.cells || []).flat(),
    ];
    const text = richText.map((t) => t.plain_text).join(" ");
    const own = text.split(/\s+/).filter(Boolean).length;
    return total + own + countWords(value.children || []);
  }, 0);
}

const estimateReadingTime = (blocks) =>
  Math.max(1, Math.round(countWords(blocks) / 230));

export const getStaticPaths = async () => {
  const posts = await getAllPosts();
  return {
    paths: posts.map((post) => ({ params: { slug: post.slug } })),
    fallback: "blocking",
  };
};

export const getStaticProps = async ({ params }) => {
  const posts = await getAllPosts();
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) {
    return { notFound: true, revalidate: 60 };
  }

  const blocks = await getBlocksDeep(post.id);
  post.readingTime ??= estimateReadingTime(blocks);

  // Only link related posts that are published (unpublished ones would 404).
  const relatedPosts = post.relatedIds
    .map((id) => posts.find((p) => p.id === id))
    .filter(Boolean)
    .map(({ id, title, slug }) => ({ id, title, slug }));

  // Point dated guides (…-2025, …-2026) at the newest published edition.
  const newest = findNewerEdition(post, posts);
  const newerEdition = newest
    ? { slug: newest.slug, title: newest.title }
    : null;

  return {
    props: { post, blocks, relatedPosts, newerEdition },
    revalidate: 60,
  };
};
