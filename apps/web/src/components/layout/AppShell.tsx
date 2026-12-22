import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({
  children,
}: AppShellProps) {
  return (
    <div className="min-h-screen bg-[#080c14] text-slate-100">

      <div className="flex min-h-screen flex-col lg:flex-row">

        <Sidebar />

        <div className="min-w-0 flex-1">

          <Header />

          <main className="mx-auto max-w-[1600px] p-5 md:p-8">
            {children}
          </main>

        </div>

      </div>

    </div>
  );
}