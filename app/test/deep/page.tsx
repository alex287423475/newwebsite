export default function DeepTestPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-6 pb-20 pt-10 sm:px-10 lg:px-16">
        <header className="flex flex-col gap-4">
          <span className="w-fit rounded-full border border-slate-200 bg-white px-4 py-1 text-xs font-medium text-slate-600">
            深度测评
          </span>
          <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
            10-15 分钟完成，获得更准确的关系分析
          </h1>
          <p className="max-w-2xl text-base text-slate-600">
            适合备婚或关系改善场景，深入分析价值观、金钱观、沟通方式等关键维度。
          </p>
        </header>

        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">步骤 1</p>
            <p className="mt-2">完善双方关系画像</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">步骤 2</p>
            <p className="mt-2">回答 35-45 个结构化问题</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">步骤 3</p>
            <p className="mt-2">查看画像、雷达与行动计划</p>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-sm font-semibold text-slate-900">
            关键维度覆盖
          </p>
          <ul className="mt-3 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
            <li>• 价值观与未来规划</li>
            <li>• 金钱观与消费习惯</li>
            <li>• 沟通模式与冲突处理</li>
            <li>• 亲密需求与边界感</li>
            <li>• 家庭与育儿观</li>
            <li>• 生活方式与节奏匹配</li>
          </ul>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">你将获得</p>
            <p className="mt-2">维度画像、风险雷达、行动建议与计划。</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">隐私保护</p>
            <p className="mt-2">匿名填写，可选择不保存答案。</p>
          </div>
        </section>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            className="flex h-12 items-center justify-center rounded-full bg-slate-900 px-6 text-sm font-medium text-white transition hover:bg-slate-800"
            href="#"
          >
            进入深度测评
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
