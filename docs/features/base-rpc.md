# Base RPC 接入

## 关联需求

REQ-001

## 功能目标

连接 Base Mainnet，获取网络 ID 和最新区块高度。

## 实现文件

- apps/web/src/lib/server/base-rpc.ts
- apps/web/src/app/api/network/route.ts

## API 设计

GET /api/network

成功响应字段：

- network：网络名称
- chainId：网络 ID
- blockNumber：最新区块高度

RPC 请求失败时返回 HTTP 502。

## 技术设计

通过服务端 fetch 发送 JSON-RPC 请求。
使用 bigint 处理链上整数，返回时转换为字符串。
RPC 请求超时时间为 10 秒。

## 验收标准

- [x] 接口返回 HTTP 200
- [x] chainId 为 8453
- [x] 返回真实区块高度
- [x] ESLint 检查通过
- [x] TypeScript 检查通过
- [x] 生产构建通过