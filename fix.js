const fs = require("fs");
const vm = require("vm");
const file = "admin/index.html";
let html = fs.readFileSync(file, "utf8");

// Remove leftover stray block right after openPanel if present
const strayStart = html.indexOf('} document.querySelectorAll(".panel-sec")');
if (strayStart !== -1) {
  const strayEndMarker = "toggleSidebar(false); }";
  const strayEnd = html.indexOf(strayEndMarker, strayStart);
  if (strayEnd !== -1) {
    html = html.slice(0, strayStart) + html.slice(strayEnd + strayEndMarker.length);
  }
}

// Also remove any stray '} document.querySelectorAll(".panel-sec")...' with newlines
const lines = html.split("\n");
const filtered = [];
let skipStray = false;
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  if (line.includes('} document.querySelectorAll(".panel-sec")') || line.includes('p.classList.remove("active"); el.classList.add("active");')) {
    skipStray = true;
    continue;
  }
  if (skipStray) {
    if (line.includes("toggleSidebar(false); }")) {
      skipStray = false;
    }
    continue;
  }
  filtered.push(line);
}
html = filtered.join("\n");

// Validate script block
const sStart = html.indexOf("<script");
const sEnd = html.lastIndexOf("</script>");
if (sStart !== -1 && sEnd !== -1) {
  const codeStart = html.indexOf(">", sStart) + 1;
  const jsCode = html.slice(codeStart, sEnd);
  new vm.Script(jsCode);
}

fs.writeFileSync(file, html);
console.log("CLEAN_AND_VALID");
