const featuredPosts = [
  {
    title: "我是怎么在腾讯云服务器上配置 AI 助手的",
    summary:
      "用 GPT 授权登录，尽量避开 API Token 计费，把一套个人 AI 工作流真正跑起来。",
    tag: "部署实录",
    href: "/posts/tencent-cloud-ai-assistant",
  },
  {
    title: "为什么我更喜欢先搭自己的博客，再谈全平台分发",
    summary: "内容有自己的地盘之后，节奏、样式、沉淀感都会完全不一样。",
    tag: "内容运营",
    href: "#",
  },
  {
    title: "2026 年我的数字工作台，博客、AI、自动化开始连成一体",
    summary: "不是堆工具，而是把输入、处理、输出做成一个长期可复用的系统。",
    tag: "个人系统",
    href: "#",
  },
];

export default function Home() {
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
              href="#posts"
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

        <section id="posts" className="mt-20 grid gap-6 md:grid-cols-3">
          {featuredPosts.map((post) => (
            <a
              key={post.title}
              href={post.href}
              className="rounded-3xl border border-stone-800 bg-stone-900/70 p-6 shadow-2xl shadow-black/20 transition hover:-translate-y-1 hover:border-emerald-400/40"
            >
              <span className="text-sm text-emerald-300">{post.tag}</span>
              <h2 className="mt-4 text-2xl font-semibold leading-9">{post.title}</h2>
              <p className="mt-4 text-sm leading-7 text-stone-400">{post.summary}</p>
            </a>
          ))}
        </section>
      </section>
    </main>
  );
}
