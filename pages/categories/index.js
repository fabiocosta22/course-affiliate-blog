import Link from "next/link";
import Container from "../../components/Container";
import { getAllPosts } from "../../lib/notion";
import { getTopics } from "../../lib/topics";
import { latestEditions } from "../../lib/editions";

export async function getStaticProps() {
  const posts = latestEditions(await getAllPosts());
  return { props: { topics: getTopics(posts) }, revalidate: 60 };
}

export default function Topics({ topics }) {
  return (
    <Container
      title="Course Guides by Topic – CourseFinderHub"
      description="Browse our online course guides by topic: AI, data analytics, cybersecurity, web development, Python and free courses."
    >
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="mb-4 text-center text-3xl font-bold">
          Browse Course Guides by Topic
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-center text-gray-600">
          Every guide compares top-rated courses by rating, time commitment and
          who they&apos;re for. Pick a topic to see all its guides.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => (
            <div
              key={topic.name}
              className="rounded-xl border border-gray-200 bg-white p-6 transition hover:shadow-lg"
            >
              <h2 className="mb-1 text-xl font-semibold">
                <Link href={topic.href} className="hover:text-blue-600">
                  {topic.label}
                </Link>
              </h2>
              <p className="mb-4 text-sm text-gray-500">
                {topic.count} {topic.count === 1 ? "guide" : "guides"}
              </p>
              <ul className="space-y-2 text-sm">
                {topic.posts.slice(0, 4).map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/${post.slug}`}
                      className="text-gray-700 hover:text-blue-600 hover:underline"
                    >
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
              {topic.count > 4 && (
                <Link
                  href={topic.href}
                  className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline"
                >
                  All {topic.label} guides →
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
}
