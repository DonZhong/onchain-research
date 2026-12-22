import {
  LayoutDashboard,
  Wallet,
  ArrowLeftRight,
  Coins,
  Network,
  FileCode,
  Settings,
} from "lucide-react";

export const navigation = [
  {
    name: "总览",
    en: "Overview",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    name: "钱包分析",
    en: "Wallet Explorer",
    href: "/wallets",
    icon: Wallet,
  },
  {
    name: "交易记录",
    en: "Transactions",
    href: "/transactions",
    icon: ArrowLeftRight,
  },
  {
    name: "Token 分析",
    en: "Token Analytics",
    href: "/tokens",
    icon: Coins,
  },
  {
    name: "资金流向",
    en: "Fund Flow",
    href: "/fund-flow",
    icon: Network,
  },
  {
    name: "合约分析",
    en: "Contract Analyzer",
    href: "/contracts",
    icon: FileCode,
  },
  {
    name: "系统设置",
    en: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export function isActiveRoute(
  pathname: string,
  href: string
) {
  return href === "/"
    ? pathname === "/"
    : pathname === href ||
      pathname.startsWith(`${href}/`);
}