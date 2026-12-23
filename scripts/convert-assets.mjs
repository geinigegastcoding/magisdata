// Zet de bronbeelden om naar WebP in public/assets. Draai met `npm run convert:assets`.
// /assets/ wordt een jaar gecachet: geef een gewijzigd beeld daarom een nieuwe bestandsnaam.
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const sourceRoot = "scripts/source-assets/public-originals";

const jobs = [
  { source: `${sourceRoot}/magisdata-hero.png`, output: "public/assets/magisdata-hero.webp" }
];

await mkdir("public/assets", { recursive: true });

for (const job of jobs) {
  await sharp(job.source).webp({ quality: 82, effort: 5 }).toFile(job.output);
}

console.log(`${jobs.length} beeld(en) omgezet naar WebP.`);
