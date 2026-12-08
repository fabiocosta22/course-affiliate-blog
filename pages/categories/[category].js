import Container from "../../components/Container";
import Link from "next/link";
import { getAllPosts } from "../../lib/notion";
import { CATEGORY_REDIRECTS, getTopics, topicLabel } from "../../lib/topics";
import { latestEditions } from "../../lib/editions";

export async function getStaticPaths() {
  const posts = await getAllPosts();

  const paths = getTopics(posts).map((topic) => ({
    params: { category: topic.name },
  }));

  return {
    paths,
    // New categories added in Notion get a page without a redeploy.
    fallback: "blocking",
  };
}

export async function getStaticProps({ params }) {
  const category = params.category;
  if (CATEGORY_REDIRECTS[category]) {
    return {
      redirect: { destination: CATEGORY_REDIRECTS[category], permanent: true },
    };
  }

  const allPosts = latestEditions(await getAllPosts());

  const posts = allPosts.filter((post) => post.categories?.includes(category));

  if (posts.length === 0) {
    return { notFound: true, revalidate: 60 };
  }

  return {
    props: {
      category,
      label: topicLabel(category),
      posts,
      otherTopics: getTopics(allPosts)
        .filter((topic) => topic.name !== category)
        .map(({ name, label, href }) => ({ name, label, href })),
    },
    revalidate: 60,
  };
}

export default function CategoryPage({ label, posts, otherTopics }) {
  return (
    <Container
      title={`Best ${label} Course Guides – CourseFinderHub`}
      description={`Our guides to the best online ${label} courses, compared by rating, time commitment and who they're for.`}
    >
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="mb-6 text-center text-3xl font-bold">
          Best <span className="text-blue-600">{label}</span> Courses
        </h1>
        {posts.length === 0 ? (
          <p className="text-center text-gray-500">
            No posts found in this category.
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => {
              const imageUrl = post.coverImage;

              return (
                <Link
                  key={post.slug}
                  href={`/${post.slug}`}
                  className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-lg"
                >
                  {imageUrl && (
                    <img
                      src={imageUrl}
                      alt={post.title}
                      loading="lazy"
                      className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                  <div className="p-4">
                    <h3 className="mb-1 text-lg font-semibold transition group-hover:text-blue-600">
                      {post.title}
                    </h3>
                    <p className="mb-3 line-clamp-3 text-sm text-gray-600">
                      {post.description || "No description available"}
                    </p>
                    <div className="flex items-center justify-end text-xs text-gray-400">
                      <span className="font-medium text-blue-500">
                        Read more →
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {otherTopics.length > 0 && (
          <nav className="mt-16 border-t border-gray-200 pt-8 text-center">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">
              Other topics
            </h2>
            <div className="flex flex-wrap justify-center gap-2">
              {otherTopics.map((topic) => (
                <Link
                  key={topic.name}
                  href={topic.href}
                  className="rounded-full bg-blue-100 px-4 py-1.5 text-sm font-medium text-blue-800 hover:bg-blue-200"
                >
                  {topic.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </section>
    </Container>
  );
}
