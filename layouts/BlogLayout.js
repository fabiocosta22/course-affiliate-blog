import Container from "../components/Container";

export default function BlogLayout({ children, post }) {
  return (
    <Container
      title={post.title}
      description={post.description}
      date={post.date}
      type="article"
      image={post.coverImage}
    >
      <article className="mx-auto w-full max-w-4xl">
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          {children}
        </div>
      </article>
    </Container>
  );
}
