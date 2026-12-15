// One exact Bitcoin price call for next Friday, one reason.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Bitcoin next Friday (Dec 25): $97,450 — spot ETF outflows and thin holiday liquidity leave leveraged longs with no bid.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
