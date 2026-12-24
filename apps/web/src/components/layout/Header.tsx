"use client";

import { usePathname } from "next/navigation";
import { FlaskConical, Globe } from "lucide-react";
import {
  navigation,
  isActiveRoute,
} from "@/lib/navigation";

export default function Header() {
  const pathname = usePathname();

  const current = navigation.find((item) =>
    isActiveRoute(pathname, item.href)
  );

  return (
    <header className="flex min-h-20 items-center justify-between gap-4 border-b border-white/[0.07] bg-[#080c14] px-5 py-4 md:px-8">

      <div>
        <div className="text-xs text-slate-500">
          Workspace / {current?.en ?? "Page"}
        </div>

        <div className="mt-1 text-lg font-semibold">
          {current?.name ?? "OnChain Research"}
        </div>
      </div>

      <div className="flex items-center gap-3">

        <div className="hidden items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400 sm:flex">
          <Globe size={15} />
          Base
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-amber-400/20 bg-amber-400/10 px-3 py-2 text-xs text-amber-300">
          <FlaskConical size={14} />
          {pathname === "/wallets" ? "链上查询" : "演示模式"}
        </div>

      </div>

    </header>
  );
}