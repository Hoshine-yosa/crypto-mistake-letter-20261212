import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Dear friend,

I know that sick, hollow feeling: you did not just lose money, you lost the version of tomorrow you had already spent it on. I have been there, refreshing a chart as if staring could undo one click.

Here is the lesson worth keeping: never risk money you need to feel safe, and write your exit rule before you enter, while you are calm. Shame makes us chase; a rule made in daylight protects us at 2 a.m.

One bad trade is data, not a verdict on you. Rest, tell someone you trust, and come back smaller, steadier, and still curious. I am proud you told me.

Your friend`;

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entry, "utf8");
