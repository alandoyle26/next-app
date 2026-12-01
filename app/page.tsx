import Link from "next/link";
import { posts } from "@/lib/posts";

export default function HomePage() {
  return (
    <>
      <h1>Sample posts</h1>
      <p>A tiny App Router + TypeScript app for Storyboard to analyze.</p>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/posts/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
