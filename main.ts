// Lists the bounty posts recorded next to this script.
// Built only on Node's standard library; it never reaches the network.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const folder = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(folder, "POSTS.json"), "utf8");

let parsed: unknown;
try {
  parsed = JSON.parse(text);
} catch {
  console.error("POSTS.json could not be parsed as JSON");
  process.exit(1);
}

const posts =
  parsed !== null && typeof parsed === "object" && "posts" in parsed
    ? (parsed as { posts: unknown }).posts
    : undefined;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error("POSTS.json must hold between 1 and 4 post URLs");
  process.exit(1);
}

const alreadySeen = new Set<string>();
for (const item of posts) {
  if (typeof item !== "string" || item.trim() === "") {
    console.error("each post entry has to be a non-empty string");
    process.exit(1);
  }
  let url: URL;
  try {
    url = new URL(item);
  } catch {
    console.error(`this entry is not a URL: ${item}`);
    process.exit(1);
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    console.error(`only http or https links are accepted: ${item}`);
    process.exit(1);
  }
  if (alreadySeen.has(item)) {
    console.error(`the same post appears twice: ${item}`);
    process.exit(1);
  }
  alreadySeen.add(item);
}

posts.forEach((link, position) => {
  console.log(`${position + 1}. ${link}`);
});
const remaining = 4 - posts.length;
console.log(
  `total: ${posts.length} ${posts.length === 1 ? "post" : "posts"}` +
    (remaining > 0 ? ` (${remaining} more to reach four)` : " (full set)"),
);
