import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ContentShell, Prose } from "@/components/marketing/content-shell";
import { PostArt } from "@/components/marketing/post-art";
import { POSTS, getPost } from "@/lib/blog";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return { title: "Yazı bulunamadı · Mystery Voice" };
  return {
    title: `${post.title} · Mystery Voice`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  return (
    <ContentShell
      eyebrow={`${post.tag} · ${post.read} okuma · ${post.date}`}
      title={post.title}
      subtitle={post.excerpt}
    >
      <div className="post-banner" aria-hidden="true">
        <PostArt kind={post.art} />
      </div>

      <article className="content-article">
        <Prose blocks={post.blocks} />
      </article>

      <div className="content-cta-row">
        <Link className="login" href="/blog">
          <ArrowLeft size={15} /> Tüm yazılar
        </Link>
        <Link className="btn btn-primary btn-sm" href="/login">
          Demo İste
        </Link>
      </div>
    </ContentShell>
  );
}
