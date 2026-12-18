import { readFileSync } from "node:fs";

const posts: string[] = JSON.parse(
  readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"),
);

console.log(`Boost X quote posts (${posts.length}):`);
for (const [index, url] of posts.entries()) {
  console.log(`${index + 1}. ${url}`);
}
