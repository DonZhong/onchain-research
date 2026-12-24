"use client";

import { useState, type FormEvent } from "react";

interface WalletBalance {
  address: string;
  network: string;
  chainId: string;
  balanceWei: string;
  balanceEth: string;
}

type QueryState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: WalletBalance }
  | { status: "error"; message: string };

export default function WalletBalanceSearch() {
  const [address, setAddress] = useState("");
  const [query, setQuery] = useState<QueryState>({
    status: "idle",
  });

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    if (query.status === "loading") return;

    const walletAddress = address.trim();

    if (!/^0x[0-9a-fA-F]{40}$/.test(walletAddress)) {
      setQuery({
        status: "error",
        message: "请输入有效的钱包地址",
      });
      return;
    }

    setQuery({ status: "loading" });

    try {
      const response = await fetch(
        `/api/wallets?address=${encodeURIComponent(walletAddress)}`,
        { cache: "no-store" },
      );

      if (!response.ok) {
        setQuery({
          status: "error",
          message:
            response.status === 400
              ? "钱包地址格式错误"
              : "链上数据查询失败，请稍后重试",
        });
        return;
      }

      const data: WalletBalance = await response.json();

      setQuery({ status: "success", data });
    } catch {
      setQuery({
        status: "error",
        message: "网络连接失败，请重试",
      });
    }
  }

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-white/10 bg-[#101724] p-6">
        <form onSubmit={handleSubmit}>
          <label
            htmlFor="wallet-address"
            className="mb-3 block text-sm text-slate-400"
          >
            钱包地址
          </label>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="wallet-address"
              value={address}
              onChange={(event) => {
                setAddress(event.target.value);
                setQuery({ status: "idle" });
              }}
              placeholder="0x..."
              autoComplete="off"
              spellCheck={false}
              disabled={query.status === "loading"}
              className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#080c14] px-4 py-3 font-mono text-sm outline-none focus:border-cyan-400"
            />

            <button
              type="submit"
              disabled={query.status === "loading"}
              className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 disabled:opacity-50"
            >
              {query.status === "loading"
                ? "查询中..."
                : "查询余额"}
            </button>
          </div>
        </form>

        {query.status === "loading" && (
          <p role="status" className="mt-4 text-sm text-slate-400">
            正在读取 Base 网络数据...
          </p>
        )}

        {query.status === "error" && (
          <p role="alert" className="mt-4 text-sm text-red-400">
            {query.message}
          </p>
        )}
      </section>

      {query.status === "success" && (
        <section className="space-y-5 rounded-xl border border-white/10 bg-[#101724] p-6">
          <div>
            <p className="text-sm text-slate-400">
              ETH 余额
            </p>

            <p className="mt-2 break-all text-3xl font-semibold text-cyan-400">
              {query.data.balanceEth} ETH
            </p>
          </div>

          <dl className="space-y-4 border-t border-white/10 pt-5 text-sm">
            <div>
              <dt className="text-slate-400">钱包地址</dt>
              <dd className="mt-1 break-all font-mono">
                {query.data.address}
              </dd>
            </div>

            <div>
              <dt className="text-slate-400">网络</dt>
              <dd className="mt-1">{query.data.network}</dd>
            </div>

            <div>
              <dt className="text-slate-400">Wei 余额</dt>
              <dd className="mt-1 break-all font-mono">
                {query.data.balanceWei}
              </dd>
            </div>
          </dl>
        </section>
      )}
    </div>
  );
}