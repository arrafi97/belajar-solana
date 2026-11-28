// Menjalankan vitest dengan variabel lingkungan tertentu, agar bisa dipakai
// di semua sistem operasi (termasuk Windows). Contoh: node scripts/vitest-env.mjs LATIHAN
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const [nama, ...sisa] = process.argv.slice(2);
const require = createRequire(import.meta.url);
const vitest = join(dirname(require.resolve("vitest/package.json")), "vitest.mjs");
const hasil = spawnSync(process.execPath, [vitest, "run", ...sisa], {
  stdio: "inherit",
  env: { ...process.env, [nama]: "1" },
});
process.exit(hasil.status ?? 1);
