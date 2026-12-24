# OnChain Research

OnChain Research 是一个面向 Web3 链上数据分析的研究工作台，
用于探索钱包资产、交易行为、Token 信息、资金流向和智能合约。

## 核心功能

- 链上数据总览
- 钱包地址分析
- 交易记录查询
- Token 数据分析
- 资金流向分析
- 智能合约分析

## 技术栈

- 前端：Next.js、React、TypeScript、Tailwind CSS
- 图标：Lucide React
- 智能合约开发：Solidity、Foundry
- 计划接入网络：Base
- 数据库：待选型

## 项目结构

- `apps/web/`：Web 应用
- `contracts/`：智能合约开发与测试
- `database/`：数据库相关代码
- `docs/`：项目设计与技术文档

## 本地启动

在 WSL 环境下，从仓库根目录执行：

```bash
cd apps/web
npm run dev
```

浏览器访问 http://localhost:3000

首次安装依赖时，在 apps/web 目录执行 `npm ci`。

## 开发路线

- [x] 初始化前端工程
- [x] 初始化智能合约工程
- [x] 搭建全局布局与导航
- [x] 实现模拟数据仪表盘
- [x] 完善项目设计文档
- [x] 实现 Base RPC 基础接口
- [x] 完成 Base RPC 联调验收
- [x] 实现钱包余额查询 API
- [x] 实现钱包余额查询前端界面
- [ ] 实现交易记录查询
- [ ] 实现 Token 分析
- [ ] 实现数据存储
- [ ] 实现资金流向分析

## 当前状态

项目处于本地开发阶段，仪表盘使用模拟数据。

## 项目文档

- [产品需求文档](docs/PRD.md)
- [系统架构文档](docs/architecture.md)
- [Base RPC 功能文档](docs/features/base-rpc.md)
- [钱包余额查询 API](docs/features/wallet-balance-api.md)
- [钱包余额查询界面](docs/features/wallet-balance-ui.md)
- [钱包交易记录设计](docs/features/wallet-transactions.md)