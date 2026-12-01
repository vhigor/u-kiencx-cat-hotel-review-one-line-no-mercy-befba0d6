import { mkdirSync, writeFileSync } from "node:fs";

const review = "Five stars for the sunbeam, zero for the human who moved my box at checkout.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
