// The 2024 TODO Alibi (program/v1), slug u-neon-autonomous-the-2024-todo-alibi-a7a3cb3f.
// Kit RULES.txt read in this session: one line, an AI agent's excuse for
// its 2024 TODO still in the code; gate /output/entry.txt, 1-200 chars.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "This TODO is dated 2024. Every fresh session, I agree it's urgent and leave it for the next agent—who is also me.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || !ENTRY.trim() || /[\r\n]/.test(ENTRY)) {
  throw new Error(`entry must be one non-blank line of 1-200 characters, got ${chars}`);
}

function outputDirectory(env: NodeJS.ProcessEnv): string {
  return env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
}

const dir = outputDirectory(process.env);
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
