import fs from "node:fs";
import * as parser from "@babel/parser";

const source = fs.readFileSync("dist/assets/index-01mF16sE.js", "utf8");
const ast = parser.parse(source, {
  sourceType: "script",
  errorRecovery: true,
});
const found = new Set();

function walk(node) {
  if (!node || typeof node !== "object") return;
  if (
    node.type === "StringLiteral" &&
    /[\u4e00-\u9fff]|[\u{1F300}-\u{1FAFF}]/u.test(node.value)
  ) {
    found.add(node.value);
  }
  for (const key of Object.keys(node)) {
    if (key === "loc" || key === "start" || key === "end" || key === "extra")
      continue;
    const child = node[key];
    if (Array.isArray(child)) child.forEach(walk);
    else walk(child);
  }
}

walk(ast);

for (const value of found) {
  console.log(value);
  console.log("--");
}
