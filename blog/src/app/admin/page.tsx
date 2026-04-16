export default function AdminRedirectPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-950 px-6 text-stone-100">
      <div className="max-w-lg rounded-3xl border border-stone-800 bg-stone-900/70 p-8 text-center shadow-2xl shadow-black/20">
        <h1 className="text-2xl font-semibold">银杏谷后台</h1>
        <p className="mt-4 leading-8 text-stone-300">
          后台资源正在跳转。如果没有自动进入，请点击下面的入口。
        </p>
        <a
          href="/admin/index.html"
          className="mt-6 inline-flex rounded-full bg-emerald-400 px-6 py-3 font-medium text-stone-950 transition hover:bg-emerald-300"
        >
          进入 CMS 后台
        </a>
      </div>
    </main>
  );
}
