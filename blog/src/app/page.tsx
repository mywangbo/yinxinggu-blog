import { getAllPostsMeta } from "@/lib/posts";

export default function Home() {
  const latestPosts = getAllPostsMeta().slice(0, 3);

  return (
    <main className="min-h-screen bg-stone-950 text-stone-100">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-20 sm:px-10 lg:px-16">
        <div className="max-w-3xl space-y-8">
          <span className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-sm text-emerald-300">
            yinxinggu.com · Next.js Blog
          </span>
          <div className="space-y-5">
            <h1 className="text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">
              银杏谷
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-stone-300 sm:text-xl">
              这里会记录技术部署、AI 工作流、内容创作和一些认真生活的痕迹。
              先把站搭起来，再慢慢把想说的话放进来。
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="/posts"
              className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-6 py-3 font-medium text-stone-950 transition hover:bg-emerald-300"
            >
              看看文章
            </a>
            <a
              href="mailto:hello@yinxinggu.com"
              className="inline-flex items-center justify-center rounded-full border border-stone-700 px-6 py-3 font-medium text-stone-100 transition hover:border-stone-500 hover:bg-stone-900"
            >
              联系我
            </a>
          </div>
        </div>

        <section id="posts" className="mt-20 space-y-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-emerald-300/80">Latest posts</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight">最新文章</h2>
            </div>
            <a href="/posts" className="text-sm text-stone-400 transition hover:text-emerald-300">
              查看全部 →
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {latestPosts.map((post) => (
              <a
                key={post.title}
                href={`/posts/${post.slug}`}
                className="rounded-3xl border border-stone-800 bg-stone-900/70 p-6 shadow-2xl shadow-black/20 transition hover:-translate-y-1 hover:border-emerald-400/40"
              >
                {post.coverImage ? (
                  <div className="mb-5 overflow-hidden rounded-2xl border border-stone-800 bg-stone-950">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="h-44 w-full object-cover"
                    />
                  </div>
                ) : null}
                <div className="flex flex-wrap items-center gap-3 text-sm text-stone-400">
                  <span className="text-emerald-300">{post.tag}</span>
                  <span>{post.date}</span>
                </div>
                <h2 className="mt-4 text-2xl font-semibold leading-9">{post.title}</h2>
                <p className="mt-4 text-sm leading-7 text-stone-400">{post.description}</p>
              </a>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
