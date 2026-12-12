import { mkdirSync, writeFileSync } from "node:fs";

// Revised: one lesson only, plainer voice, and a line to hold on to.
const entry = `Dear friend,

I know that hollow, slightly sick feeling. You didn't just lose money; you lost the version of tomorrow you'd already spent it on. I've sat there too, refreshing the chart like staring could undo a click.

Keep one lesson from this: before you buy anything, write down the price where you'll walk away. Decide while you're calm, because at 2 a.m. shame will happily decide for you, and it always says "chase it."

This mistake is tuition, not a verdict. Eat something, sleep, tell someone you trust. You're not behind; you're just at the expensive beginning, and you don't have to stay there.

Your friend`;

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entry, "utf8");
