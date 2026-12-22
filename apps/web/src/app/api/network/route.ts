import { connection } from "next/server";
import { requestRpcQuantity } from "@/lib/server/base-rpc";

export async function GET() {
  await connection();

  try {
    const [chainId, blockNumber] = await Promise.all([
      requestRpcQuantity("eth_chainId"),
      requestRpcQuantity("eth_blockNumber"),
    ]);

    if (chainId !== BigInt(8453)) {
      return Response.json(
        { error: "Unexpected chain ID" },
        { status: 502 },
      );
    }

    return Response.json(
      {
        network: "Base Mainnet",
        chainId: chainId.toString(),
        blockNumber: blockNumber.toString(),
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch {
    return Response.json(
      { error: "Failed to connect to Base RPC" },
      { status: 502 },
    );
  }
}