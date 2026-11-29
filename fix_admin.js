const fs = require("fs");
const vm = require("vm");
const f = "admin/index.html";
let h = fs.readFileSync(f, "utf8");

// 1. Remove any stray debug/probe blocks added earlier
h = h.replace(/window\.addEventListener\("error"[\s\S]*?<\/script>/m, (m) => m.replace(/window\.addEventListener\("error"[\s\S]*?}\);\s*/g, ""));
h = h.replace(/document\.addEventListener\("click"[\s\S]*?<\/script>/m, (m) => m.replace(/document\.addEventListener\("click"[\s\S]*?<\/script>/, "</script>"));

// 2. Move any panel-* sections that ended up inside <script> out before <script>
const extraIds = ["ownerhub", "inactiveusers", "topbuyer", "tickets"];
let extracted = "";
for (const id of extraIds) {
  const openStr = `<section id="panel-${id}"`;
  const closeStr = `</section>`;
  const sIdx = h.indexOf(openStr);
  if (sIdx !== -1) {
    const eIdx = h.indexOf(closeStr, sIdx);
    if (eIdx !== -1) {
      extracted += "\n" + h.slice(sIdx, eIdx + closeStr.length) + "\n";
      h = h.slice(0, sIdx) + h.slice(eIdx + closeStr.length);
    }
  }
}

// 3. Ensure all 4 sections exist cleanly
const templates = {
  ownerhub: `<section id="panel-ownerhub" class="panel-sec"><div class="card"><h3>Owner Hub &amp; Users</h3><p style="color:#64748b;font-size:13px;margin:6px 0 14px;">Store owners, staff access, and customer overview.</p><div class="grid-2"><div class="stat-box"><div class="stat-lbl">OWNER ACCOUNT</div><div class="stat-val" style="font-size:18px;">Primary Admin</div></div><div class="stat-box"><div class="stat-lbl">PLATFORM STATUS</div><div class="stat-val" style="font-size:18px;">Live</div></div></div></div></section>`,
  inactiveusers: `<section id="panel-inactiveusers" class="panel-sec"><div class="card"><h3>Inactive &amp; Gift/Sale</h3><p style="color:#64748b;font-size:13px;margin:6px 0 14px;">Re-engage inactive buyers with gift or sale offers.</p><div class="tbl-wrap"><table><thead><tr><th>USER</th><th>LAST ACTIVE</th><th>STATUS</th></tr></thead><tbody><tr><td colspan="3" style="text-align:center;color:#64748b;">No inactive users flagged yet</td></tr></tbody></table></div></div></section>`,
  topbuyer: `<section id="panel-topbuyer" class="panel-sec"><div class="card"><h3>Monthly Top Buyer</h3><p style="color:#64748b;font-size:13px;margin:6px 0 14px;">Top spending customers of the current month.</p><div class="tbl-wrap"><table><thead><tr><th>RANK</th><th>BUYER</th><th>ORDERS</th><th>TOTAL SPENT</th></tr></thead><tbody><tr><td colspan="4" style="text-align:center;color:#64748b;">No monthly buyer data yet</td></tr></tbody></table></div></div></section>`,
  tickets: `<section id="panel-tickets" class="panel-sec"><div class="card"><h3>Support Tickets</h3><p style="color:#64748b;font-size:13px;margin:6px 0 14px;">Customer helpdesk tickets and issue resolution queue.</p><div class="tbl-wrap"><table><thead><tr><th>TICKET ID</th><th>SUBJECT</th><th>PRIORITY</th><th>STATUS</th></tr></thead><tbody><tr><td colspan="4" style="text-align:center;color:#64748b;">No open support tickets</td></tr></tbody></table></div></div></section>`
};

for (const id of extraIds) {
  if (!h.includes(`id="panel-${id}"`)) {
    extracted += "\n" + templates[id] + "\n";
  }
}

const mainClose = h.lastIndexOf("</main>");
if (mainClose !== -1 && extracted.trim()) {
  h = h.slice(0, mainClose) + extracted + h.slice(mainClose);
} else {
  const lastScr = h.lastIndexOf("<script");
  if (lastScr !== -1 && extracted.trim()) {
    h = h.slice(0, lastScr) + extracted + h.slice(lastScr);
  }
}

// 4. Fix openPanel cleanly
const fnStart = h.indexOf("function openPanel(");
if (fnStart !== -1) {
  let braceCount = 0;
  let started = false;
  let fnEnd = -1;
  for (let i = fnStart; i < h.length; i++) {
    if (h[i] === "{") { braceCount++; started = true; }
    else if (h[i] === "}") {
      braceCount--;
      if (started && braceCount === 0) { fnEnd = i + 1; break; }
    }
  }
  if (fnEnd !== -1) {
    const cleanOpenPanel = `function openPanel(name, btn) {
      const el = document.getElementById("panel-" + name);
      if (!el) {
        if (typeof showToast === "function") showToast("Panel (" + name + ") not found");
        if (typeof toggleSidebar === "function") toggleSidebar(false);
        return;
      }
      document.querySelectorAll(".panel-sec").forEach(p => {
        p.classList.remove("active");
        p.style.display = "none";
      });
      el.classList.add("active");
      el.style.display = "block";
      if (btn) {
        document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
        btn.classList.add("active");
      }
      if (typeof toggleSidebar === "function") toggleSidebar(false);
    }`;
    h = h.slice(0, fnStart) + cleanOpenPanel + h.slice(fnEnd);
  }
}

// 5. Ensure credentials: "include" on login and dashboard fetch
h = h.split('fetch(API_BASE + "/api/admin/login", {').join('fetch(API_BASE + "/api/admin/login", {\n        credentials: "include",');
h = h.split('fetch(`${API_BASE}/api/admin/dashboard`)').join('fetch(`${API_BASE}/api/admin/dashboard`, { credentials: "include" })');

// 6. Show exact backend error on product add
h = h.split('"Error adding product"').join('data.error || "Error adding product"');
h = h.split("'Error adding product'").join('data.error || "Error adding product"');

// Validate all scripts before saving
const scripts = [...h.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
for (let i = 0; i < scripts.length; i++) {
  new vm.Script(scripts[i][1]);
}

fs.writeFileSync(f, h);
console.log("ALL_FIXED_AND_VALIDATED");
