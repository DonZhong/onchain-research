import "server-only";

export async function requestRpcQuantity(
  method: "eth_chainId" | "eth_blockNumber" | "eth_getBalance",
  params: string[] = [],
): Promise<bigint> {
  const rpcUrl =
    process.env.BASE_RPC_URL ?? "https://mainnet.base.org";

  const response = await fetch(rpcUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method,
      params,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error(`RPC HTTP error: ${response.status}`);
  }

  const data: unknown = await response.json();

  if (
    typeof data !== "object" ||
    data === null ||
    "error" in data ||
    !("result" in data) ||
    typeof data.result !== "string" ||
    !/^0x[0-9a-f]+$/i.test(data.result)
  ) {
    throw new Error("Invalid RPC response");
  }

  return BigInt(data.result);
}