const insights = [
  {
    title: "价值观一致度高",
    reason: "对未来生活方式与家庭分工的回答相近",
    impact: "冲突频率低，能快速达成共识",
    evidence: "价值观一致性 84%，高于平台平均 71%",
  },
  {
    title: "金钱观存在节奏差异",
    reason: "预算透明度与储蓄目标期待不同",
    impact: "可能导致生活规划推进速度不一致",
    evidence: "财务透明度 58%，低于平均 66%",
  },
  {
    title: "沟通意愿较强",
    reason: "在冲突场景中倾向主动沟通",
    impact: "有利于快速修复关系裂痕",
    evidence: "沟通协作指数 79%",
  },
];

const dimensions = [
  { label: "价值观", score: 82, desc: "对人生目标与生活方式高度一致。" },
  { label: "金钱观", score: 61, desc: "预算优先级与消费节奏需对齐。" },
  { label: "沟通模式", score: 76, desc: "愿意讨论但缺少固定节奏。" },
  { label: "亲密与安全感", score: 70, desc: "安全感来源有差异，需明确边界。" },
  { label: "未来规划", score: 68, desc: "时间表与优先级需要同步。" },
];

const risks = [
  {
    title: "高风险：金钱观差异",
    desc: "在大额支出与储蓄比例上存在明显分歧。",
    hint: "建议先达成预算框架，再讨论细节。",
  },
  {
    title: "中风险：时间投入不匹配",
    desc: "一方希望高频互动，另一方更重视独处。",
    hint: "约定固定的“高质量时间”避免误解。",
  },
];

const actions = [
  {
    title: "建立月度共同预算会议",
    step: "每月 30 分钟对齐支出、储蓄与大额计划。",
    benefit: "降低财务冲突，增强安全感。",
  },
  {
    title: "约定每周一次深度沟通",
    step: "提前准备 1-2 个核心话题，避免碎片化争执。",
    benefit: "提高沟通效率，减少误读。",
  },
];

export default function TestAnalysisPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-24 pt-10 sm:px-10 lg:px-16">
        <header className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="w-fit rounded-full border border-slate-200 bg-white px-4 py-1 text-xs font-medium text-slate-600">
              测试分析页
            </span>
            <span className="text-xs text-slate-500">首次结果 · 结果仅自己可见</span>
          </div>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-3">
              <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
                你们的契合度为 78 分（B+）
              </h1>
              <p className="max-w-2xl text-base text-slate-600">
                整体契合度较高，优势集中在价值观与沟通意愿，重点关注
                金钱观与时间投入的节奏差异。
              </p>
              <div className="flex flex-wrap gap-2 text-sm text-slate-500">
                <span className="rounded-full border border-slate-200 bg-white px-3 py-1">
                  匿名可保存
                </span>
                <span className="rounded-full border border-slate-200 bg-white px-3 py-1">
                  随时删除
                </span>
                <span className="rounded-full border border-slate-200 bg-white px-3 py-1">
                  仅本人可见
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                className="flex h-11 items-center justify-center rounded-full bg-slate-900 px-6 text-sm font-medium text-white transition hover:bg-slate-800"
                href="/plan"
              >
                加入行动计划
              </a>
              <a
                className="flex h-11 items-center justify-center rounded-full border border-slate-300 px-6 text-sm font-medium text-slate-700 transition hover:border-slate-400"
                href="/test"
              >
                复测或补充信息
              </a>
            </div>
          </div>
          <div className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-6 lg:grid-cols-[1.1fr_1fr]">
            <div className="flex flex-col gap-4">
              <div className="rounded-2xl bg-slate-50 p-6">
                <p className="text-sm font-semibold text-slate-900">总分与等级</p>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="text-4xl font-semibold text-slate-900">78</span>
                  <span className="text-sm text-slate-500">契合度 · B+</span>
                </div>
                <p className="mt-3 text-sm text-slate-600">
                  评分区间：70-84 表示整体匹配度良好，仍有 1-2 个关键差异点。
                </p>
              </div>
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-sm text-slate-500">
                雷达图（文字替代）：价值观 82 / 金钱观 61 / 沟通 76 /
                亲密 70 / 未来规划 68
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="rounded-2xl bg-slate-50 p-6 text-sm text-slate-600">
                <p className="font-semibold text-slate-900">变化趋势（复测）</p>
                <p className="mt-2">
                  本次较上次提升 4 分，沟通模式 ↑，金钱观 ↓。
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-6 text-sm text-slate-600">
                <p className="font-semibold text-slate-900">补充信息提示</p>
                <p className="mt-2">
                  补充双方工作节奏与消费规划，将提高建议准确度。
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-6 text-sm text-slate-600">
                <p className="font-semibold text-slate-900">评分依据摘要</p>
                <ul className="mt-3 list-disc space-y-2 pl-4">
                  <li>价值观一致性高于 80%</li>
                  <li>财务透明度低于平均值</li>
                  <li>沟通协作指数保持稳定</li>
                </ul>
              </div>
            </div>
          </div>
        </header>

        <section className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-semibold text-slate-900">关键洞察</h2>
            <p className="text-slate-600">
              重点关注影响最大的差异点，并提供可解释的依据。
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {insights.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600"
              >
                <p className="text-base font-semibold text-slate-900">
                  {item.title}
                </p>
                <p>原因：{item.reason}</p>
                <p>影响：{item.impact}</p>
                <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500">
                  依据：{item.evidence}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-semibold text-slate-900">维度画像</h2>
            <p className="text-slate-600">
              展开查看每个维度的解释与改善方向。
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {dimensions.map((item) => (
              <details
                key={item.label}
                className="group rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between text-base font-semibold text-slate-900">
                  <span>{item.label}</span>
                  <span className="text-sm text-slate-500">{item.score}</span>
                </summary>
                <p className="mt-3">{item.desc}</p>
                <p className="mt-2 text-xs text-slate-500">
                  说明：评分仅供参考，建议结合实际体验。
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-semibold text-slate-900">风险提示</h2>
            <p className="text-slate-600">
              风险以提示为主，避免焦虑，重点给出下一步动作。
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {risks.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900"
              >
                <p className="text-base font-semibold">{item.title}</p>
                <p className="mt-2 text-amber-800">{item.desc}</p>
                <p className="mt-3 rounded-lg bg-white/70 px-3 py-2 text-xs text-amber-700">
                  {item.hint}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-semibold text-slate-900">行动建议</h2>
            <p className="text-slate-600">
              每条建议包含具体做法、预期收益与开始入口。
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {actions.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600"
              >
                <p className="text-base font-semibold text-slate-900">
                  {item.title}
                </p>
                <p>具体做法：{item.step}</p>
                <p>预计收益：{item.benefit}</p>
                <a
                  className="mt-auto inline-flex h-10 items-center justify-center rounded-full bg-slate-900 px-4 text-xs font-medium text-white transition hover:bg-slate-800"
                  href="/plan"
                >
                  开始行动
                </a>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold text-slate-900">准备开始改善计划？</p>
              <p className="mt-1 text-sm text-slate-600">
                支持保存、匿名、随时删除。
              </p>
            </div>
            <a
              className="flex h-11 items-center justify-center rounded-full bg-slate-900 px-6 text-sm font-medium text-white transition hover:bg-slate-800"
              href="/plan"
            >
              加入行动计划
            </a>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">方法论与限制</p>
            <p className="mt-2">
              基于关系心理学量表与行为研究，结果为参考建议。
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">隐私与数据</p>
            <p className="mt-2">
              仅本人可见，可随时删除，不用于营销分析。
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">数据管理入口</p>
            <p className="mt-2">可导出、删除或关闭保存。</p>
            <a className="mt-3 inline-flex text-sm text-slate-500" href="/data">
              进入数据管理
            </a>
          </div>
        </section>

        <footer className="flex flex-col gap-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>结果仅供参考，请结合实际体验判断。</span>
          <div className="flex gap-4">
            <a className="hover:text-slate-700" href="/test">
              返回测评入口
            </a>
            <a className="hover:text-slate-700" href="/">
              返回首页
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
