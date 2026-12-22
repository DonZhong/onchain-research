import ModulePlaceholder from "@/components/ui/ModulePlaceholder";

export default function ContractsPage() {
  return (
    <ModulePlaceholder
      title="Contract Analyzer"
      description="分析智能合约结构、权限和潜在风险。"
      features={[
        "智能合约地址查询",
        "合约源码查看",
        "ABI 接口分析",
        "管理员权限分析",
        "代理合约识别",
        "安全风险检测",
      ]}
    />
  );
}