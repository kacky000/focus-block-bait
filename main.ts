import { mkdirSync, writeFileSync } from "node:fs";

// One office joke, one line, 200 characters at most.
const LIMIT = 200;
const text = "I blocked 2 to 4 as \"Focus Time\" on my calendar, which is how my coworkers learned exactly when I'm free.";

if ([...text].length > LIMIT) throw new Error(`entry is ${[...text].length} chars, limit ${LIMIT}`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, text);
