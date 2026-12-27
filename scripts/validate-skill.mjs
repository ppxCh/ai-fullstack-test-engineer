#!/usr/bin/env node
import { readFile, readdir } from "node:fs/promises";
import { join, relative, resolve } from "node:path";

const root = resolve(new URL("..", import.meta.url).pathname);
const errors = [];
const markdown = [];
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if ([".git", "node_modules"].includes(entry.name)) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (entry.name.endsWith(".md")) markdown.push(full);
  }
}
await walk(root);
for (const file of markdown) {
  const body = await readFile(file, "utf8");
  const rel = relative(root, file);
  if (rel.startsWith("skills/") && !body.startsWith("---\n")) errors.push(rel + ": missing YAML frontmatter");
  for (const match of body.matchAll(/\]\(([^)]+)\)/g)) {
    const target = match[1].split("#")[0];
    if (!target || target.startsWith("http:") || target.startsWith("https:") || target.startsWith("mailto:") || target.startsWith("#")) continue;
    const resolved = resolve(join(root, rel, ".."), target);
    try { await readFile(resolved); } catch { errors.push(rel + ": broken local link " + target); }
  }
}
try {
  JSON.parse(await readFile(join(root, "evals/cases.json"), "utf8"));
} catch (error) { errors.push("evals/cases.json: invalid JSON (" + error.message + ")"); }
if (errors.length) {
  for (const error of errors) console.error("ERROR " + error);
  process.exitCode = 1;
} else {
  console.log("Skill validation passed: " + markdown.length + " Markdown files; eval JSON valid.");
}
