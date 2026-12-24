# 钱包余额查询界面

## 关联需求

REQ-002

## 页面路由

/wallets

## 功能设计

- 输入 EVM 钱包地址
- 校验地址格式
- 调用 GET /api/wallets 接口
- 展示网络、钱包地址、ETH 和 Wei 余额
- 处理加载、成功和失败状态

## 组件设计

- WalletsPage：页面布局
- WalletBalanceSearch：查询表单及结果展示

## 验收标准

- [x] 合法地址能够查询真实余额
- [x] 非法地址显示错误提示
- [ ] 查询期间显示加载状态
- [ ] RPC 异常显示错误提示
- [ ] ETH 金额保持原始精度
- [ ] 钱包页面明确标识链上查询
- [ ] ESLint、TypeScript 和构建通过