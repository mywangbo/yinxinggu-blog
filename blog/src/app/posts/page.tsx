import { getAllPostsMeta } from "@/lib/posts";

export default function PostsPage() {
  const posts = getAllPostsMeta();

  return (
    <main className="min-h-screen bg-stone-950 px-6 py-16 text-stone-100 sm:px-10 lg:px-16">
      <section className="mx-auto max-w-4xl">
        <div className="space-y-4 border-b border-stone-800 pb-8">
          <a href="/" className="text-sm text-emerald-300 transition hover:text-emerald-200">
            ← 返回首页
          </a>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">文章列表</h1>
          <p className="max-w-2xl text-lg leading-8 text-stone-300">
            这里收录银杏谷已经发布的文章。以后新增内容，只要把 MDX 文件放进 content/posts 目录就行。
          </p>
        </div>

        <div className="mt-10 grid gap-6">
          {posts.map((post) => (
            <a
              key={post.slug}
              href={`/posts/${post.slug}`}
              className="rounded-3xl border border-stone-800 bg-stone-900/70 p-6 transition hover:-translate-y-1 hover:border-emerald-400/40"
            >
              {post.coverImage ? (
                <div className="mb-5 overflow-hidden rounded-2xl border border-stone-800 bg-stone-950">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="h-56 w-full object-cover"
                  />
                </div>
              ) : null}
              <div className="flex flex-wrap items-center gap-3 text-sm text-stone-400">
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-emerald-300">
                  {post.tag}
                </span>
                <span>{post.date}</span>
              </div>
              <h2 className="mt-4 text-2xl font-semibold">{post.title}</h2>
              <p className="mt-3 leading-8 text-stone-300">{post.description}</p>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
