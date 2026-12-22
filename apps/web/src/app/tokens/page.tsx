import ModulePlaceholder from "@/components/ui/ModulePlaceholder";

export default function TokensPage() {
  return (
    <ModulePlaceholder
      title="Token Analytics"
      description="研究链上 Token 资产及其交易活动。"
      features={[
        "Token 合约查询",
        "Token 基础信息",
        "发行量分析",
        "持有者分布",
        "Token 转账记录",
        "资产活动分析",
      ]}
    />
  );
}