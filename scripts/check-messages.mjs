/**
 * Checks that every language in messages/ matches the English copy:
 * the same namespaces and keys, the same array lengths (lib/merge-copy.ts
 * lines copy up with layouts by position), and in every message the same
 * {arguments} and <tags>, so no translation drops a link or a value.
 *
 *   node scripts/check-messages.mjs
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../messages/", import.meta.url));
const SOURCE = "en";

/** The argument names and tag names an ICU message uses. */
function parts(message) {
  const args = new Set();
  const tags = new Set();
  let i = 0;

  function text(stopAtBrace) {
    while (i < message.length) {
      const c = message[i];
      if (c === "'" && (message[i + 1] === "{" || message[i + 1] === "}")) {
        // Quoted literal: up to the next apostrophe.
        const end = message.indexOf("'", i + 1);
        i = end === -1 ? message.length : end + 1;
      } else if (c === "{") {
        i++;
        argument();
      } else if (c === "}" && stopAtBrace) {
        return;
      } else if (c === "<") {
        const match = /^<\/?([A-Za-z][\w-]*)\s*\/?>/.exec(message.slice(i));
        if (match) {
          tags.add(match[1]);
          i += match[0].length;
        } else i++;
      } else i++;
    }
  }

  function argument() {
    const head = /^\s*([^\s,}]+)\s*([,}])/.exec(message.slice(i));
    if (!head) throw new Error(`bad argument at ${i}`);
    args.add(head[1]);
    i += head[0].length;
    if (head[2] === "}") return;
    const type = /^\s*(\w+)\s*([,}])/.exec(message.slice(i));
    if (!type) throw new Error(`bad argument type at ${i}`);
    i += type[0].length;
    if (type[2] === "}") return;
    if (!["plural", "select", "selectordinal"].includes(type[1])) {
      // A style such as {n, number, ::currency/USD}: skip to the brace.
      i = message.indexOf("}", i) + 1;
      return;
    }
    // Branches: `key {message}` until the closing brace.
    for (;;) {
      const branch = /^\s*(offset:\d+\s*)?([^\s{}]+)?\s*/.exec(
        message.slice(i),
      );
      i += branch[0].length;
      if (message[i] === "}") {
        i++;
        return;
      }
      if (message[i] !== "{") throw new Error(`bad branch at ${i}`);
      i++;
      text(true);
      i++;
    }
  }

  text(false);
  return { args: [...args].sort(), tags: [...tags].sort() };
}

const read = (locale, file) =>
  JSON.parse(readFileSync(join(ROOT, locale, file), "utf8"));

// Differences a language may have on purpose, by "Namespace.key.path".
const ALLOWED = {
  // English needs a separate text node for the space before the link.
  "Press.intro": { args: true },
};
// Read as plain data through lib/merge-copy.ts, never formatted, so their
// braces are literal text ("{Date}" in an example SMS).
const RAW = new Set(["ShowcaseWorkflows", "SolutionContent"]);
// {name} is the brand in Latin letters; Hebrew writes הייפר instead.
const OPTIONAL_ARGS = new Set(["name"]);

const problems = [];

function compare(locale, path, en, other) {
  const where = `${locale}: ${path}`;
  if (Array.isArray(en)) {
    if (!Array.isArray(other)) return problems.push(`${where} is not a list`);
    if (en.length !== other.length)
      problems.push(`${where} has ${other.length} items, en ${en.length}`);
    en.forEach((v, i) => compare(locale, `${path}[${i}]`, v, other[i]));
  } else if (en !== null && typeof en === "object") {
    if (other === null || typeof other !== "object" || Array.isArray(other))
      return problems.push(`${where} is not an object`);
    for (const key of Object.keys(en)) {
      if (!(key in other)) problems.push(`${where}.${key} is missing`);
      else compare(locale, `${path}.${key}`, en[key], other[key]);
    }
    for (const key of Object.keys(other))
      if (!(key in en)) problems.push(`${where}.${key} is not in en`);
  } else if (typeof en === "string") {
    if (typeof other !== "string")
      return problems.push(`${where} is not a string`);
    if (RAW.has(path.split(".")[0])) return;
    const allowed = ALLOWED[path.replace(/\[\d+\]/g, "")] ?? {};
    let a, b;
    try {
      a = parts(en);
      b = parts(other);
    } catch (error) {
      return problems.push(`${where}: ${error.message}`);
    }
    const required = a.args.filter((arg) => !OPTIONAL_ARGS.has(arg));
    const missing = required.filter((arg) => !b.args.includes(arg));
    const extra = b.args.filter((arg) => !a.args.includes(arg));
    if (!allowed.args && (missing.length || extra.length))
      problems.push(`${where} uses {${b.args}}, en {${a.args}}`);
    // A line break (<br>) is the language's own layout, not part of the copy.
    const tags = (list) => list.filter((tag) => tag !== "br").join();
    if (!allowed.tags && tags(a.tags) !== tags(b.tags))
      problems.push(`${where} uses <${b.tags}>, en <${a.tags}>`);
  } else if (typeof en !== typeof other) {
    problems.push(`${where} is a ${typeof other}, en a ${typeof en}`);
  }
}

const namespaces = (locale) =>
  readdirSync(join(ROOT, locale))
    .filter((f) => f.endsWith(".json"))
    .sort();

const locales = readdirSync(ROOT, { withFileTypes: true })
  .filter((d) => d.isDirectory() && d.name !== SOURCE)
  .map((d) => d.name);

for (const locale of locales) {
  const files = namespaces(locale);
  for (const file of namespaces(SOURCE)) {
    if (!files.includes(file)) {
      problems.push(`${locale}: ${file} is missing`);
      continue;
    }
    compare(locale, file.slice(0, -5), read(SOURCE, file), read(locale, file));
  }
  for (const file of files)
    if (!namespaces(SOURCE).includes(file))
      problems.push(`${locale}: ${file} is not in en`);
}

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} problem(s) in messages/`);
  process.exit(1);
}
console.log(`messages/: ${locales.join(", ")} match en`);
