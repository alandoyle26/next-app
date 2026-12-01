import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/lib/posts";

type PostPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return posts.map((post) => ({ id: post.id }));
}

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params;
  const post = getPost(id);

  if (!post) {
    notFound();
  }

  return (
    <>
      <h1>{post.title}</h1>
      <p>{post.summary}</p>
      <p>
        <Link href="/">← All posts</Link>
        {" · "}
        <Link href="/about">About</Link>
      </p>
    </>
  );
}
