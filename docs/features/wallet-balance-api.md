# 钱包余额查询 API

## 关联需求

REQ-002

## 功能目标

查询指定钱包地址在 Base Mainnet 上的原生 ETH 余额。

## 接口设计

GET /api/wallets?address={walletAddress}

### 请求参数

- address：20 字节 EVM 地址，以 0x 开头。

### 返回字段

- address：钱包地址
- network：区块链网络
- chainId：网络 ID
- balanceWei：原始余额，字符串类型
- balanceEth：ETH 余额，字符串类型

### HTTP 状态码

- 200：查询成功
- 400：钱包地址格式错误
- 502：RPC 请求失败或网络 ID 不匹配

## 数据处理

调用 Base RPC 的 eth_getBalance 方法，查询最新区块状态。
使用 bigint 保存链上金额，并精确转换为 ETH。

## 验收标准

- [ ] 合法地址返回真实余额
- [ ] 非法地址返回 HTTP 400
- [ ] 金额转换保持精度
- [ ] RPC 异常返回 HTTP 502
- [ ] ESLint、TypeScript 和构建通过