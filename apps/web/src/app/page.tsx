import {
  MetricCards,
  ActivityChart,
  SystemStatus,
  RecentTransactions,
} from "@/components/dashboard/DashboardWidgets";

export default function Home() {
  return (
    <div className="space-y-7">

      <div className="flex flex-wrap items-center justify-between gap-3">

        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Overview
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            探索链上活动，分析钱包行为与资金流向。
          </p>
        </div>

        <span className="rounded-lg border border-white/10 px-4 py-2 text-xs text-slate-400">
          Base Network · Preview
        </span>

      </div>

      <MetricCards />

      <div className="grid gap-5 xl:grid-cols-3">

        <div className="xl:col-span-2">
          <ActivityChart />
        </div>

        <SystemStatus />

      </div>

      <RecentTransactions />

      <footer className="pb-5 text-center text-xs text-slate-600">
        OnChain Research · Open Source ·
        All displayed blockchain data is illustrative.
      </footer>

    </div>
  );
}