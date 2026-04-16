import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MdxContent } from "@/components/mdx-content";
import { getAllPostsMeta, getPostBySlug } from "@/lib/posts";

type Params = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllPostsMeta().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;

  try {
    const post = getPostBySlug(slug);
    return {
      title: `${post.title} | 银杏谷`,
      description: post.description,
    };
  } catch {
    return {
      title: "文章不存在 | 银杏谷",
    };
  }
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;

  try {
    const post = getPostBySlug(slug);

    return (
      <main className="min-h-screen bg-stone-950 px-6 py-16 text-stone-100 sm:px-10 lg:px-16">
        <article className="article-content mx-auto max-w-3xl">
          <a href="/posts" className="text-sm text-emerald-300 transition hover:text-emerald-200">
            ← 返回文章列表
          </a>

          <div className="mt-8 space-y-6 border-b border-stone-800 pb-10">
            <span className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-sm text-emerald-300">
              {post.tag}
            </span>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              {post.title}
            </h1>
            <p className="text-base text-stone-400">发布于 {post.date} · 银杏谷</p>
            <p className="text-lg leading-8 text-stone-300">{post.description}</p>
            {post.coverImage ? (
              <div className="overflow-hidden rounded-3xl border border-stone-800 bg-stone-900">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="h-auto w-full object-cover"
                />
              </div>
            ) : null}
          </div>

          <MdxContent source={post.content} />
        </article>
      </main>
    );
  } catch {
    notFound();
  }
}
