const fs = require("fs");
const vm = require("vm");
const file = "admin/index.html";
let html = fs.readFileSync(file, "utf8");

const sStart = html.indexOf("<script");
const sEnd = html.lastIndexOf("</script>");
if (sStart === -1 || sEnd === -1) {
  console.error("NO_SCRIPT_TAG");
  process.exit(1);
}

const openTagEnd = html.indexOf(">", sStart) + 1;
let js = html.slice(openTagEnd, sEnd);

// Balance unclosed braces/parens at the end if a stray block cut off closing braces
let depth = 0;
let inStr = null;
let escaped = false;
for (let i = 0; i < js.length; i++) {
  const ch = js[i];
  if (escaped) { escaped = false; continue; }
  if (ch === "\\") { escaped = true; continue; }
  if (inStr) {
    if (ch === inStr) inStr = null;
    continue;
  }
  if (ch === '"' || ch === "'" || ch === "`") {
    inStr = ch;
    continue;
  }
  if (ch === "{") depth++;
  else if (ch === "}") depth--;
}

if (inStr) {
  js += inStr;
}
while (depth > 0) {
  js += "\n}";
  depth--;
}

// Validate script syntax
new vm.Script(js);

html = html.slice(0, openTagEnd) + js + html.slice(sEnd);
fs.writeFileSync(file, html);
console.log("FIXED_AND_VERIFIED_OK");
