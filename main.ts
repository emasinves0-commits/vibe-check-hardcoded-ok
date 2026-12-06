// Vibe Check entry — writes the one-line vibe to /output/entry.txt.
// The line names the one artifact every lived-in codebase seems to
// grow: a health check that stopped checking anything years ago.
import { mkdirSync, writeFileSync } from "node:fs";

const vibeLine =
  "Our /health endpoint has returned a hardcoded OK since 2022; the vibe is a hotel clerk smiling at guests while the basement quietly floods behind him.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", vibeLine, "utf8");
