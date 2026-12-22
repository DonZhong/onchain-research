"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Blocks } from "lucide-react";
import {
  navigation,
  isActiveRoute,
} from "@/lib/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-white/[0.07] bg-[#0b101a] lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:border-b-0 lg:border-r">

      <Link
        href="/"
        className="flex h-20 items-center gap-3 border-b border-white/[0.07] px-6"
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400 text-slate-950">
          <Blocks size={23} />
        </div>

        <div>
          <div className="text-sm font-semibold">
            OnChain Research
          </div>

          <div className="mt-1 text-[10px] tracking-[0.18em] text-slate-500">
            OPEN SOURCE WEB3
          </div>
        </div>
      </Link>

      <div className="px-4 py-5 lg:pt-7">

        <div className="mb-4 hidden px-3 text-[10px] font-semibold tracking-[0.2em] text-slate-500 lg:block">
          WORKSPACE
        </div>

        <nav
          aria-label="工作区导航"
          className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible"
        >
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = isActiveRoute(
              pathname,
              item.href
            );

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex shrink-0 items-center gap-3 rounded-lg border px-3 py-3 transition-colors ${
                  active
                    ? "border-cyan-400/15 bg-cyan-400/10 text-cyan-300"
                    : "border-transparent text-slate-400 hover:bg-white/5 hover:text-slate-100"
                }`}
              >
                <Icon size={19} strokeWidth={1.7} />

                <div>
                  <div className="text-sm font-medium">
                    {item.name}
                  </div>
                  <div className="text-[10px] opacity-60">
                    {item.en}
                  </div>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto hidden border-t border-white/[0.07] p-5 lg:block">

        <div className="text-xs text-slate-500">
          NETWORK
        </div>

        <div className="mt-3 flex items-center gap-2 text-sm">
          <span className="h-2 w-2 rounded-full bg-slate-500" />
          Base
          <span className="ml-auto text-xs text-slate-500">
            未连接
          </span>
        </div>

        <div className="mt-5 text-xs text-slate-600">
          OnChain Research · v0.2-dev
        </div>

        <div className="mt-2 text-[10px] text-slate-600">
          Open Source · Local Workspace
        </div>
      </div>

    </aside>
  );
}