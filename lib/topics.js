// Notion "Category" values, as readers should see them.
const LABELS = {
  AI: "AI",
  Data: "Data Analytics",
  Security: "Cybersecurity",
  Web: "Web Development",
  Python: "Python",
  Free: "Free Courses",
};

// Categories that aren't real topics: "Course Reviews" is on every post, so
// its page would duplicate the home page.
const EXCLUDED = new Set(["Course Reviews"]);

// Old category URLs that should point somewhere else.
export const CATEGORY_REDIRECTS = {
  Begginer: "/categories/Web",
  "Course Reviews": "/",
};

export const topicLabel = (name) => LABELS[name] || name;
export const topicHref = (name) => `/categories/${encodeURIComponent(name)}`;
export const isTopic = (name) =>
  !EXCLUDED.has(name) && !CATEGORY_REDIRECTS[name];

// Topics with their posts, most populated first.
export function getTopics(posts) {
  const byName = {};
  for (const post of posts) {
    for (const name of post.categories.filter(isTopic)) {
      (byName[name] ??= []).push(post);
    }
  }
  return Object.entries(byName)
    .map(([name, topicPosts]) => ({
      name,
      label: topicLabel(name),
      href: topicHref(name),
      count: topicPosts.length,
      posts: topicPosts.map(({ title, slug }) => ({ title, slug })),
    }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

// The topic a post belongs to for breadcrumbs: its first real topic.
export function primaryTopic(post) {
  const name = post.categories.find(isTopic);
  return name ? { name, label: topicLabel(name), href: topicHref(name) } : null;
}
