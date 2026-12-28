import fs from "fs";
import path from "path";

const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]
  );

const exts = ["", ".js", ".jsx", ".css", ".json", "/index.js", "/index.jsx"];
const re = /(?:from\s+|import\s*\(|import\s+)['"](\.{1,2}\/[^'"]+)['"]/g;
let bad = 0;

for (const f of walk("src").filter((f) => /\.(js|jsx)$/.test(f))) {
  const src = fs.readFileSync(f, "utf8");
  for (const m of src.matchAll(re)) {
    const base = path.resolve(path.dirname(f), m[1]);
    const ok = exts.some((e) => {
      const p = base + e;
      return fs.existsSync(p) && fs.statSync(p).isFile();
    });
    if (!ok) {
      bad++;
      console.log(`${f}  ->  ${m[1]}`);
    }
  }
}
console.log(bad ? `\n${bad} broken import(s)` : "All imports resolve");