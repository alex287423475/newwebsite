export default function TestEntryPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 pb-20 pt-10 sm:px-10 lg:px-16">
        <header className="flex flex-col gap-4">
          <span className="w-fit rounded-full border border-slate-200 bg-white px-4 py-1 text-xs font-medium text-slate-600">
            选择测评入口
          </span>
          <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
            先快速了解方向，再决定是否深入
          </h1>
          <p className="max-w-2xl text-base text-slate-600">
            快速测评适合恋爱初期与初筛，深度测评更适合备婚或关系改善。
          </p>
        </header>

        <section className="grid gap-4 lg:grid-cols-2">
          <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6">
            <div>
              <p className="text-lg font-semibold text-slate-900">快速测评</p>
              <p className="mt-2 text-sm text-slate-600">
                1-3 分钟完成 · 适合初步判断是否契合
              </p>
            </div>
            <ul className="text-sm text-slate-600">
              <li>• 8-10 个轻量问题</li>
              <li>• 输出契合度与简单原因摘要</li>
              <li>• 适合单人快速了解</li>
            </ul>
            <a
              className="mt-auto flex h-11 items-center justify-center rounded-full bg-slate-900 text-sm font-medium text-white transition hover:bg-slate-800"
              href="/test/quick"
            >
              开始快速测评
            </a>
          </div>

          <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6">
            <div>
              <p className="text-lg font-semibold text-slate-900">深度测评</p>
              <p className="mt-2 text-sm text-slate-600">
                10-15 分钟完成 · 适合深入理解差异与行动建议
              </p>
            </div>
            <ul className="text-sm text-slate-600">
              <li>• 35-45 个结构化问题</li>
              <li>• 输出维度画像、风险雷达与建议</li>
              <li>• 支持双人填写与对比</li>
            </ul>
            <a
              className="mt-auto flex h-11 items-center justify-center rounded-full border border-slate-300 text-sm font-medium text-slate-700 transition hover:border-slate-400"
              href="/test/deep"
            >
              开始深度测评
            </a>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
          <p className="font-semibold text-slate-900">隐私说明</p>
          <p className="mt-2">
            所有测评默认匿名，数据仅自己可见，可随时删除记录。
          </p>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <a className="text-sm text-slate-500 hover:text-slate-700" href="/">
            返回首页
          </a>
          <a
            className="text-sm text-slate-500 hover:text-slate-700"
            href="/test-analysis"
          >
            查看测试分析页示例
          </a>
        </div>
      </main>
    </div>
  );
}
