import ModulePlaceholder from "@/components/ui/ModulePlaceholder";

export default function WalletsPage() {
  return (
    <ModulePlaceholder
      title="Wallet Explorer"
      description="探索区块链钱包资产、交易行为和地址关联。"
      features={[
        "钱包地址搜索",
        "原生资产余额查询",
        "Token 资产分布",
        "历史交易记录",
        "钱包行为画像",
        "交互地址分析",
      ]}
    />
  );
}