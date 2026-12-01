export type Post = {
  id: string;
  title: string;
  summary: string;
};

export const posts: Post[] = [
  {
    id: "1",
    title: "Hello Storyboard",
    summary:
      "A sample post so Storyboard can discover a home → post navigation edge.",
  },
  {
    id: "2",
    title: "App Router basics",
    summary:
      "This tiny Next.js app uses the App Router, TypeScript, and Link-based routing.",
  },
  {
    id: "3",
    title: "Dynamic routes",
    summary:
      "Posts live under /posts/[id] so the analyzer can see a dynamic screen.",
  },
];

export function getPost(id: string): Post | undefined {
  return posts.find((post) => post.id === id);
}
