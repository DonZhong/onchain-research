import ModulePlaceholder from "@/components/ui/ModulePlaceholder";

export default function SettingsPage() {
  return (
    <ModulePlaceholder
      title="Settings"
      description="管理本地 Web3 研究工作台的运行配置。"
      features={[
        "区块链网络配置",
        "RPC 节点配置",
        "数据源管理",
        "数据库配置",
        "界面语言设置",
        "本地工作区配置",
      ]}
    />
  );
}