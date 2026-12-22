import {
  Wallet,
  ArrowLeftRight,
  Coins,
  ShieldAlert,
} from "lucide-react";

import {
  metrics,
  activity,
  transactions,
} from "@/data/mock-data";

const metricIcons = [
  Wallet,
  ArrowLeftRight,
  Coins,
  ShieldAlert,
];

const panelClass =
  "rounded-xl border border-white/[0.07] bg-[#101724]";

export function MetricCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

      {metrics.map((metric, index) => {
        const Icon = metricIcons[index];

        return (
          <div
            key={metric.label}
            className={`${panelClass} p-5`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">
                {metric.label}
              </span>

              <Icon
                size={21}
                className="text-cyan-400"
              />
            </div>

            <div className="mt-5 text-3xl font-semibold tracking-tight">
              {metric.value}
            </div>

            <div
              className={`mt-3 text-xs ${
                index === 3
                  ? "text-amber-400"
                  : "text-emerald-400"
              }`}
            >
              {metric.change}
            </div>
          </div>
        );
      })}

    </div>
  );
}

export function ActivityChart() {
  return (
    <section className={`${panelClass} p-6`}>

      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-semibold">网络活动</h2>

          <p className="mt-1 text-xs text-slate-500">
            Network Activity · Demo
          </p>
        </div>

        <span className="text-xs text-slate-500">
          最近 7 天
        </span>
      </div>

      <div className="mt-8 grid grid-cols-7 gap-3">

        {activity.map((item) => (
          <div
            key={item.day}
            className="flex flex-col items-center gap-3"
          >
            <div className="flex h-44 w-full items-end justify-center border-b border-white/10">

              <div
                title={`${item.day}: ${item.value} (Demo)`}
                className="w-full max-w-12 rounded-t-md bg-gradient-to-t from-cyan-500/40 to-cyan-300"
                style={{ height: `${item.value}%` }}
              />

            </div>

            <span className="text-[11px] text-slate-500">
              {item.day}
            </span>
          </div>
        ))}

      </div>

    </section>
  );
}

export function SystemStatus() {
  const items = [
    ["前端服务", "页面预览"],
    ["区块链连接", "尚未接入"],
    ["数据库", "尚未接入"],
    ["智能合约", "本地开发"],
  ];

  return (
    <section className={`${panelClass} p-6`}>

      <h2 className="font-semibold">系统状态</h2>

      <p className="mt-1 text-xs text-slate-500">
        System Overview · Preview
      </p>

      <div className="mt-7 space-y-6">

        {items.map(([name, status]) => (
          <div
            key={name}
            className="flex items-center justify-between gap-2"
          >
            <span className="text-sm text-slate-400">
              {name}
            </span>

            <span className="text-xs text-slate-500">
              {status}
            </span>
          </div>
        ))}

      </div>

    </section>
  );
}

export function RecentTransactions() {
  return (
    <section className={`${panelClass} overflow-hidden`}>

      <div className="flex items-center justify-between border-b border-white/[0.07] p-5">

        <div>
          <h2 className="font-semibold">最近交易</h2>

          <p className="mt-1 text-xs text-slate-500">
            Recent Transactions · Demo
          </p>
        </div>

        <span className="text-xs text-amber-400">
          预览数据
        </span>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full min-w-[650px] text-left text-sm">

          <thead className="bg-white/[0.02] text-xs text-slate-500">

            <tr>
              {[
                "交易哈希",
                "发送方",
                "接收方",
                "Token",
                "金额",
                "状态",
              ].map((name) => (
                <th
                  key={name}
                  className="px-5 py-4 font-medium"
                >
                  {name}
                </th>
              ))}
            </tr>

          </thead>

          <tbody>

            {transactions.map((tx) => (
              <tr
                key={tx.hash}
                className="border-t border-white/[0.05] text-slate-300"
              >
                <td className="px-5 py-4 font-mono text-cyan-400">
                  {tx.hash}
                </td>

                <td className="px-5 py-4 font-mono text-xs">
                  {tx.from}
                </td>

                <td className="px-5 py-4 font-mono text-xs">
                  {tx.to}
                </td>

                <td className="px-5 py-4">
                  {tx.token}
                </td>

                <td className="px-5 py-4 font-medium">
                  {tx.amount}
                </td>

                <td className="px-5 py-4 text-emerald-400">
                  {tx.status}
                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </section>
  );
}