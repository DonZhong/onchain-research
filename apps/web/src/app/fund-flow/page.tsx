import ModulePlaceholder from "@/components/ui/ModulePlaceholder";

export default function FundFlowPage() {
  return (
    <ModulePlaceholder
      title="Fund Flow"
      description="分析链上资金流动及地址之间的交互关系。"
      features={[
        "资金流入分析",
        "资金流出分析",
        "大额交易识别",
        "地址关系网络",
        "资金流向图",
        "历史资金活动",
      ]}
    />
  );
}