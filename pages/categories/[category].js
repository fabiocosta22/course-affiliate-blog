import Container from "../../components/Container";
import Link from "next/link";
import { getAllPosts } from "../../lib/notion";
import { formatDate } from "../../lib/format";

export async function getStaticPaths() {
  const posts = await getAllPosts();

  // Collect all unique categories
  const categoriesSet = new Set();
  posts.forEach((post) => {
    post.categories?.forEach((cat) => categoriesSet.add(cat));
  });

  const paths = [...categoriesSet].map((category) => ({
    params: { category },
  }));

  return {
    paths,
    // New categories added in Notion get a page without a redeploy.
    fallback: "blocking",
  };
}

export async function getStaticProps({ params }) {
  const allPosts = await getAllPosts();
  const category = params.category;

  const posts = allPosts.filter((post) => post.categories?.includes(category));

  if (posts.length === 0) {
    return { notFound: true, revalidate: 60 };
  }

  return {
    props: {
      category,
      posts,
    },
    revalidate: 60,
  };
}

export default function CategoryPage({ category, posts }) {
  return (
    <Container
      title={`Courses tagged with "${category}" – CourseFinderHub`}
      description={`Browse top-rated online courses in ${category}`}
    >
      <section className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="mb-6 text-center text-3xl font-bold">
          Courses in <span className="text-blue-600">{category}</span>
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
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span>{formatDate(post.date, { month: "short" })}</span>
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
      </section>
    </Container>
  );
}
