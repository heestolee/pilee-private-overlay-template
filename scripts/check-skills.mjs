#!/usr/bin/env node
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const skillRoot = join(process.cwd(), "pi", "skills");
const errors = [];

function isDir(path) {
  try { return statSync(path).isDirectory(); } catch { return false; }
}

for (const name of readdirSync(skillRoot).sort()) {
  const dir = join(skillRoot, name);
  if (!isDir(dir)) continue;
  const file = join(dir, "SKILL.md");
  let text = "";
  try {
    text = readFileSync(file, "utf8");
  } catch {
    errors.push(`${name}: missing SKILL.md`);
    continue;
  }
  const match = text.match(/^---\n([\s\S]*?)\n---/);
  if (!match) {
    errors.push(`${name}: missing YAML frontmatter`);
    continue;
  }
  const frontmatter = match[1];
  const skillName = frontmatter.match(/^name:\s*([^\n]+)$/m)?.[1]?.trim();
  const description = frontmatter.match(/^description:\s*([^\n]+)$/m)?.[1]?.trim();
  if (skillName !== name) errors.push(`${name}: frontmatter name must be ${name}, got ${skillName || "<missing>"}`);
  if (!description) errors.push(`${name}: missing description`);
  if (description && description.length > 1024) errors.push(`${name}: description too long`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log("skill frontmatter ok");
