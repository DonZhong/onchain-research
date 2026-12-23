import { connection } from "next/server";
import { requestRpcQuantity } from "@/lib/server/base-rpc";

function formatWei(wei: bigint): string {
  const weiPerEth = BigInt("1000000000000000000");

  const whole = wei / weiPerEth;

  const fraction = (wei % weiPerEth)
    .toString()
    .padStart(18, "0")
    .replace(/0+$/, "");

  return fraction
    ? `${whole}.${fraction}`
    : whole.toString();
}

export async function GET(request: Request) {
  await connection();

  const address = new URL(request.url)
    .searchParams.get("address")
    ?.trim();

  if (!address || !/^0x[0-9a-fA-F]{40}$/.test(address)) {
    return Response.json(
      { error: "Invalid wallet address" },
      { status: 400 },
    );
  }

  const normalizedAddress = address.toLowerCase();

  try {
    const [chainId, balanceWei] = await Promise.all([
      requestRpcQuantity("eth_chainId"),
      requestRpcQuantity("eth_getBalance", [
        normalizedAddress,
        "latest",
      ]),
    ]);

    if (chainId !== BigInt(8453)) {
      return Response.json(
        { error: "Unexpected chain ID" },
        { status: 502 },
      );
    }

    return Response.json(
      {
        address: normalizedAddress,
        network: "Base Mainnet",
        chainId: chainId.toString(),
        balanceWei: balanceWei.toString(),
        balanceEth: formatWei(balanceWei),
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch {
    return Response.json(
      { error: "Failed to query wallet balance" },
      { status: 502 },
    );
  }
}