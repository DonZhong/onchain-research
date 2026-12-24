import WalletBalanceSearch from "@/components/wallets/WalletBalanceSearch";

export default function WalletsPage() {
  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-2xl font-semibold">Wallet Explorer</h1>
        <p className="mt-2 text-sm text-slate-400">
          查询钱包地址在 Base 上的 ETH 余额。
        </p>
      </div>
      <WalletBalanceSearch />
    </div>
  );
}