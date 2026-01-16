export default function Home() {
  const featureCards = [
    {
      title: "匹配评估",
      desc: "用轻量问题快速判断契合度，先看大方向是否一致。",
    },
    {
      title: "维度画像",
      desc: "价值观、金钱观、沟通模式一目了然，找到差异点。",
    },
    {
      title: "风险雷达",
      desc: "提前识别潜在冲突，避免在关键问题上反复拉扯。",
    },
    {
      title: "AI 建议",
      desc: "基于你们的回答给出可执行的改善建议。",
    },
    {
      title: "成长计划",
      desc: "把建议落成行动清单，帮助关系稳步推进。",
    },
  ];

  const faqs = [
    {
      q: "需要双方都填写吗？",
      a: "支持单人快速测评与双方深度测评，两种入口都可使用。",
    },
    {
      q: "结果会不会被他人看到？",
      a: "默认匿名，仅自己可见，可随时删除记录。",
    },
    {
      q: "测评依据是什么？",
      a: "基于关系心理学量表与行为研究进行结构化评估。",
    },
    {
      q: "为什么要先做快速测评？",
      a: "快速测评用于初筛方向，深度测评提供更细致建议。",
    },
  ];

  return (
    <div className="bg-slate-50 text-slate-900">
      <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-20 px-6 pb-24 pt-10 sm:px-10 lg:px-16">
        <header className="flex flex-col gap-10">
          <div className="flex flex-col gap-6">
            <span className="w-fit rounded-full border border-slate-200 bg-white px-4 py-1 text-xs font-medium text-slate-600">
              AI + 可解释评估 + 可执行建议
            </span>
            <h1 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
              用 AI 做一份清晰、可信的恋爱契合度测评
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-slate-600">
              先用 1-3 分钟快速了解合不合适，再用深度测评看到价值观、
              金钱观与沟通模式的关键差异，给出可执行的改善建议。
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              className="flex h-12 items-center justify-center rounded-full bg-slate-900 px-6 text-sm font-medium text-white transition hover:bg-slate-800"
              href="/test/quick"
            >
              快速测评（1-3 分钟）
            </a>
            <a
              className="flex h-12 items-center justify-center rounded-full border border-slate-300 px-6 text-sm font-medium text-slate-700 transition hover:border-slate-400"
              href="/test/deep"
            >
              深度测评（更准确）
            </a>
            <a
              className="flex h-12 items-center justify-center rounded-full border border-slate-300 px-6 text-sm font-medium text-slate-700 transition hover:border-slate-400"
              href="/test-analysis"
            >
              查看测试分析页
            </a>
            <span className="text-sm text-slate-500">
              无需注册 · 匿名可删除 · 仅自己可见
            </span>
          </div>
          <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:grid-cols-3">
            <div className="text-sm text-slate-600">
              <p className="font-medium text-slate-900">恋爱初期</p>
              <p>快速判断适配度与潜在隐患。</p>
            </div>
            <div className="text-sm text-slate-600">
              <p className="font-medium text-slate-900">备婚阶段</p>
              <p>重点关注价值观与现实议题冲突。</p>
            </div>
            <div className="text-sm text-slate-600">
              <p className="font-medium text-slate-900">关系摩擦</p>
              <p>获取可执行的沟通与改善建议。</p>
            </div>
          </div>
        </header>

        <section className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-semibold text-slate-900">
              价值主张 → 功能亮点
            </h2>
            <p className="text-slate-600">
              从匹配评估到成长计划，帮助你们看见差异、理解原因并行动。
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featureCards.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600"
              >
                <p className="text-base font-semibold text-slate-900">
                  {item.title}
                </p>
                <p className="mt-2">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-semibold text-slate-900">示例报告</h2>
            <p className="text-slate-600">
              结果保持中性，重点展示评分依据与可执行建议。
            </p>
          </div>
          <div className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-6 lg:grid-cols-[1.1fr_1fr]">
            <div className="flex flex-col gap-6">
              <div className="rounded-2xl bg-slate-50 p-6">
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-semibold text-slate-900">
                    78
                  </span>
                  <span className="text-sm text-slate-500">契合度</span>
                </div>
                <p className="mt-4 text-sm text-slate-600">
                  优势：价值观一致、沟通意愿高。
                </p>
                <p className="text-sm text-slate-600">
                  风险：时间安排与金钱观存在差异。
                </p>
              </div>
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-sm text-slate-500">
                雷达图预览（价值观 / 金钱观 / 沟通 / 亲密 / 未来规划）
              </div>
            </div>
            <div className="flex flex-col gap-6">
              <div className="rounded-2xl bg-slate-50 p-6 text-sm text-slate-600">
                <p className="font-semibold text-slate-900">评分依据示例</p>
                <ul className="mt-3 list-disc pl-4">
                  <li>对未来规划一致度高，冲突风险低。</li>
                  <li>消费习惯与储蓄目标存在差异。</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-slate-50 p-6 text-sm text-slate-600">
                <p className="font-semibold text-slate-900">AI 建议摘要</p>
                <p className="mt-3">
                  建议设置“每月共同预算会议”，并用低冲突方式讨论节奏与
                  期待。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-6" id="quick-test">
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-semibold text-slate-900">
              入口对比与重复 CTA
            </h2>
            <p className="text-slate-600">
              快速测评适合先了解方向，深度测评用于获得更准确建议。
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-base font-semibold text-slate-900">快速测评</p>
              <p className="text-sm text-slate-600">
                1-3 分钟完成，适合恋爱初期与快速判断。
              </p>
              <a
                className="mt-auto flex h-11 items-center justify-center rounded-full bg-slate-900 text-sm font-medium text-white transition hover:bg-slate-800"
                href="/test/quick"
              >
                立即开始
              </a>
            </div>
            <div
              className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6"
              id="deep-test"
            >
              <p className="text-base font-semibold text-slate-900">深度测评</p>
              <p className="text-sm text-slate-600">
                10-15 分钟完成，适合备婚与关系改善阶段。
              </p>
              <a
                className="mt-auto flex h-11 items-center justify-center rounded-full border border-slate-300 text-sm font-medium text-slate-700 transition hover:border-slate-400"
                href="/test/deep"
              >
                获取更准确结果
              </a>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">隐私承诺</p>
            <p className="mt-2">
              所有结果默认匿名，仅本人可见，可随时删除记录。
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
              <p className="font-semibold text-slate-900">方法论原则</p>
              <p className="mt-2">
                结合关系心理学量表与行为研究，强调可解释性与可操作性。
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
              <p className="font-semibold text-slate-900">数据使用说明</p>
              <p className="mt-2">
                不用于营销分析，可选择不保存答案与记录。
              </p>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold text-slate-900">FAQ</h2>
            <p className="text-slate-600">解答常见疑问，降低开始门槛。</p>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {faqs.map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600"
              >
                <p className="font-semibold text-slate-900">{item.q}</p>
                <p className="mt-2">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
          <p className="font-semibold text-slate-900">适用人群与场景</p>
          <p className="mt-2">
            恋爱初期评估、备婚价值观对齐、关系摩擦与沟通改善、长期关系
            复盘。
          </p>
        </section>
      </main>
    </div>
  );
}
