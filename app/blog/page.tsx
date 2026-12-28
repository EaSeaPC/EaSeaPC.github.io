import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { PostCard } from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on rendering, shaders, graphics engineering, and building things.",
  alternates: { canonical: "/blog/" },
  openGraph: {
    title: "Blog — Keshav Singh",
    description:
      "Notes on rendering, shaders, graphics engineering, and building things.",
    url: "/blog/",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="page">
      <PageIntro
        eyebrow="Writing"
        title="Blog"
        intro="Notes on rendering, shaders, and the engineering behind the projects."
      />
      <div className="wrap post-list">
        {posts.length > 0 ? (
          posts.map((post) => <PostCard key={post.slug} post={post} />)
        ) : (
          <p className="empty-state">The first post is on its way.</p>
        )}
      </div>
    </div>
  );
}
