export default function QuickTestPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-6 pb-20 pt-10 sm:px-10 lg:px-16">
        <header className="flex flex-col gap-4">
          <span className="w-fit rounded-full border border-slate-200 bg-white px-4 py-1 text-xs font-medium text-slate-600">
            快速测评
          </span>
          <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
            用 1-3 分钟快速了解契合度
          </h1>
          <p className="max-w-2xl text-base text-slate-600">
            适合恋爱初期或快速判断方向，给出简洁的契合度与原因摘要。
          </p>
        </header>

        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">步骤 1</p>
            <p className="mt-2">填写基本关系信息</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">步骤 2</p>
            <p className="mt-2">回答 8-10 个轻量问题</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">步骤 3</p>
            <p className="mt-2">查看契合度与原因摘要</p>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-sm font-semibold text-slate-900">
            问题示例（节选）
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
            <li>遇到冲突时，你更倾向主动沟通还是冷静观察？</li>
            <li>你们对“未来 1-2 年规划”的一致度如何？</li>
            <li>对金钱使用的透明度与共享程度期待如何？</li>
          </ul>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">你将获得</p>
            <p className="mt-2">契合度评分、原因摘要与下一步建议。</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">隐私保护</p>
            <p className="mt-2">匿名填写，可随时删除记录。</p>
          </div>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            className="flex h-12 items-center justify-center rounded-full bg-slate-900 px-6 text-sm font-medium text-white transition hover:bg-slate-800"
            href="#"
          >
            进入快速测评
          </a>
          <a
            className="text-sm text-slate-500 hover:text-slate-700"
            href="/test"
          >
            返回入口页
          </a>
        </div>
      </main>
    </div>
  );
}
