import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <h1>About</h1>
      <p>
        This is the about page. It exists so Storyboard can discover a second
        route and a navigation edge from the shared header.
      </p>
      <p>
        Back to <Link href="/">home</Link> or open{" "}
        <Link href="/posts/2">App Router basics</Link>.
      </p>
    </>
  );
}
