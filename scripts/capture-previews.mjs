#!/usr/bin/env node
/** Refreshes hero/card screenshots in public/previews/ (requires network). */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public/previews");
const shots = [
  { file: "swiftwings.png", url: "https://swiftwingsjet.com/" },
  { file: "numero-hr.png", url: "https://kua-hr-go-website.vercel.app/ng" },
];

mkdirSync(outDir, { recursive: true });

for (const { file, url } of shots) {
  const api = `https://image.thum.io/get/width/800/crop/450/noanimate/${encodeURIComponent(url)}`;
  const res = await fetch(api);
  if (!res.ok) {
    console.error("Failed", file, res.status);
    process.exitCode = 1;
    continue;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(join(outDir, file), buf);
  console.log("Wrote", file);
}