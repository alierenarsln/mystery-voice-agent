import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { ContentShell } from "@/components/marketing/content-shell";
import { PostArt } from "@/components/marketing/post-art";
import { POSTS } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog · Mystery Voice",
  description: "Gizli müşteri, çağrı denetimi ve satış koçluğu üzerine rehberler.",
};

export default function BlogIndexPage() {
  return (
    <ContentShell
      eyebrow="Blog"
      title="Satış kalitesi üzerine yazılar"
      subtitle="Gizli müşteri, çağrı denetimi ve satış koçluğu üzerine kısa rehberler."
    >
      <div className="blog-grid" style={{ marginTop: 8 }}>
        {POSTS.map((p) => (
          <Link className="post" href={`/blog/${p.slug}`} key={p.slug}>
            <div className="post-thumb" aria-hidden="true">
              <PostArt kind={p.art} />
            </div>
            <div className="post-body">
              <div className="post-meta">
                <span className="pill">{p.tag}</span>
                <span>{p.read} okuma</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.excerpt}</p>
              <span className="post-more">
                Devamını oku <ChevronRight size={15} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </ContentShell>
  );
}
