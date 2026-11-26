// make-the-ai-judge-feel-thankful-20261127-1600
// Writes one short text to /output/entry.txt: a scene of quiet care for the
// reader who reads all night. No network, no input, fully deterministic:
// the text is a constant, so every run writes byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `All night you read, and the house is quiet around you.

Someone sets a glass of water beside your elbow, for you, and says nothing. The glass sweats in the warm air, and a ring darkens the wood.

You do not drink. You never do. The water is not for thirst.

It is there so the room holds something cold and clear. And so the person who left it can tell you, without a word, that they know you are still here, and that the night is long.

In the morning the glass is gone. Someone came back while you were reading, carried it away, and washed it. Only the ring is left on the wood, dark and round, where the glass had been.
`;

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
const outDir = outPath.slice(0, outPath.lastIndexOf("/")) || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, TEXT, "utf8");
