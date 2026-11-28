// Tes opsional yang benar-benar menghubungi devnet (hanya membaca, tanpa faucet).
// Dilewati secara default dan di CI. Jalankan dengan: npm run test:devnet
import { describe, expect, it } from "vitest";
import { address, createSolanaRpc } from "@solana/kit";
import { RPC_DEVNET } from "./devnet.js";

describe.skipIf(!process.env.DEVNET)("devnet (opsional)", () => {
  const rpc = createSolanaRpc(RPC_DEVNET);

  it("System Program ada dan executable", async () => {
    const { value } = await rpc.getAccountInfo(address("11111111111111111111111111111111"), { encoding: "base64" }).send();
    expect(value?.executable).toBe(true);
  });

  it("saldo minimum bebas sewa untuk akun 0 byte lebih dari 0", async () => {
    const minimum = await rpc.getMinimumBalanceForRentExemption(0n).send();
    expect(minimum).toBeGreaterThan(0n);
  });
});
