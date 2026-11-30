#!/usr/bin/env node
const fs = require("fs");
const vm = require("vm");

console.log("🚀 Starting ZAMJO Complete Master Sync & Repair...");

// =========================================================================
// 1. FIX SERVER (server/server.js) - Demo products cleanup, Live Admin Sync,
//    Theme/Sale/Category/Banner/Coupon routes, No-Cache Storefront Home
// =========================================================================
if (fs.existsSync("server/server.js")) {
  let srv = fs.readFileSync("server/server.js", "utf8");

  // Ensure /api/store/home sends no-cache headers
  srv = srv.replace(
    /app\.get\(['"]\/api\/store\/home['"],\s*async\s*\(req,\s*res\)\s*=>\s*\{/,
    `app.get("/api/store/home", async (req, res) => {
  res.set("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");`
  );

  // Remove old ZAMJO_MASTER_ROUTES block if re-running
  srv = srv.replace(/\/\* ZAMJO_MASTER_ROUTES_START \*\/[\s\S]*?\/\* ZAMJO_MASTER_ROUTES_END \*\//g, "");

  const masterRoutes = `
/* ZAMJO_MASTER_ROUTES_START */
(async function initZamjoMasterTables() {
  try {
    await pool.query(\`
      CREATE TABLE IF NOT EXISTS zamjo_store_config (
        key TEXT PRIMARY KEY,
        value JSONB NOT NULL,
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS zamjo_sales (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        discount_percent NUMERIC DEFAULT 10,
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    \`);
    // Clean out seeded demo/placeholder products automatically on boot
    await pool.query(\`
      DELETE FROM products
      WHERE LOWER(title) LIKE '%demo%'
         OR LOWER(title) LIKE '%sample%'
         OR LOWER(title) LIKE '%test product%'
         OR LOWER(sku) LIKE 'demo%'
    \`).catch(() => {});
  } catch (e) {
    console.error("ZAMJO master table init note:", e.message);
  }
})();

// Admin Live Overview Endpoint (Products, Orders, Customers, Sales, Theme)
app.get("/api/admin/live-sync", async (req, res) => {
  res.set("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  try {
    const [prods, orders, users, sales, cfg] = await Promise.all([
      pool.query("SELECT * FROM products ORDER BY id DESC").catch(() => ({ rows: [] })),
      pool.query("SELECT * FROM orders ORDER BY id DESC LIMIT 100").catch(() => ({ rows: [] })),
      pool.query("SELECT id, name, phone, email, created_at FROM users ORDER BY id DESC LIMIT 100").catch(() => ({ rows: [] })),
      pool.query("SELECT * FROM zamjo_sales ORDER BY id DESC").catch(() => ({ rows: [] })),
      pool.query("SELECT key, value FROM zamjo_store_config").catch(() => ({ rows: [] }))
    ]);
    const configMap = {};
    for (const r of cfg.rows) configMap[r.key] = r.value;
    res.json({
      ok: true,
      products: prods.rows,
      orders: orders.rows,
      customers: users.rows,
      sales: sales.rows,
      config: configMap
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Purge all demo/test products on demand
app.post("/api/admin/purge-demo-products", async (req, res) => {
  try {
    const r = await pool.query(\`
      DELETE FROM products
      WHERE LOWER(title) LIKE '%demo%'
         OR LOWER(title) LIKE '%sample%'
         OR LOWER(title) LIKE '%test%'
         OR LOWER(sku) LIKE 'demo%'
    \`);
    res.json({ ok: true, deleted: r.rowCount || 0 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Theme & Splash Settings (Save & Read)
app.put("/api/admin/theme-settings", async (req, res) => {
  try {
    const payload = req.body || {};
    await pool.query(
      "INSERT INTO zamjo_store_config (key, value, updated_at) VALUES ('theme', $1::jsonb, NOW()) ON CONFLICT (key) DO UPDATE SET value = $1::jsonb, updated_at = NOW()",
      [JSON.stringify(payload)]
    );
    res.json({ ok: true, theme: payload });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Sales Campaign Launch & List
app.post("/api/admin/sales", async (req, res) => {
  try {
    const { title, discount_percent, is_active } = req.body || {};
    if (is_active !== false) {
      await pool.query("UPDATE zamjo_sales SET is_active = FALSE");
    }
    const r = await pool.query(
      "INSERT INTO zamjo_sales (title, discount_percent, is_active) VALUES ($1, $2, $3) RETURNING *",
      [title || "ZAMJO Mega Loot Sale", Number(discount_percent) || 15, is_active !== false]
    );
    res.json({ ok: true, sale: r.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Public Storefront Live Config + Active Sale Endpoint
app.get("/api/store/live-extras", async (req, res) => {
  res.set("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  try {
    const [sales, cfg, prods] = await Promise.all([
      pool.query("SELECT * FROM zamjo_sales WHERE is_active = TRUE ORDER BY id DESC LIMIT 1").catch(() => ({ rows: [] })),
      pool.query("SELECT key, value FROM zamjo_store_config").catch(() => ({ rows: [] })),
      pool.query("SELECT * FROM products ORDER BY id DESC").catch(() => ({ rows: [] }))
    ]);
    const configMap = {};
    for (const r of cfg.rows) configMap[r.key] = r.value;
    res.json({
      ok: true,
      activeSale: sales.rows[0] || null,
      theme: configMap.theme || null,
      products: prods.rows
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
/* ZAMJO_MASTER_ROUTES_END */
`;

  if (srv.includes("app.listen(")) {
    srv = srv.replace(/app\.listen\(/, masterRoutes + "\napp.listen(");
  } else {
    srv += "\n" + masterRoutes;
  }
  fs.writeFileSync("server/server.js", srv);
  console.log("✅ server/server.js updated with live sync, theme, sales & demo-product cleanup.");
}

// =========================================================================
// 2. FIX ADMIN PANEL (admin/index.html) - Unlimited Photos, Description,
//    Live Customer/Order/Product Sync, Theme & Sales Persistence
// =========================================================================
if (fs.existsSync("admin/index.html")) {
  let adm = fs.readFileSync("admin/index.html", "utf8");

  // Clean previous injected helper blocks
  adm = adm.replace(/<script>\s*\/\* ZAMJO_ADMIN_MASTER_FIX \*\/[\s\S]*?<\/script>\s*/g, "");

  // Ensure description & unlimited gallery photo picker exist in product form
  if (!adm.includes("id=\"prod-multi-img\"")) {
    const prodBox = `
<div style="margin:10px 0">
  <label style="font-size:11px;font-weight:800;display:block;margin-bottom:4px">PRODUCT DESCRIPTION & HIGHLIGHTS</label>
  <textarea id="prod-desc" rows="3" placeholder="Enter full product details, material, size, warranty..." style="width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:10px;box-sizing:border-box"></textarea>
</div>
<div style="margin:10px 0">
  <label style="font-size:11px;font-weight:800;display:block;margin-bottom:4px">UNLIMITED PRODUCT PHOTOS (CHOOSE AS MANY AS YOU WANT)</label>
  <input id="prod-img" type="hidden">
  <input id="prod-multi-img" type="file" accept="image/*" multiple style="display:none" onchange="onMultiImgs(this)">
  <div onclick="document.getElementById('prod-multi-img').click()" style="border:2px dashed #2563eb;padding:14px;border-radius:12px;text-align:center;background:#eff6ff;cursor:pointer">
    <div style="font-size:22px">📸</div>
    <b style="color:#1d4ed8;font-size:12px">TAP TO ADD MULTIPLE GALLERY PHOTOS</b>
    <div id="prod-multi-prev" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px"></div>
  </div>
</div>`;
    adm = adm.replace(
      /(<div[^>]*>\s*<label[^>]*>\s*SELECT PRODUCT PHOTO[\s\S]*?<\/div>\s*<\/div>)/i,
      prodBox
    );
  }

  const adminMasterScript = `
<script>
/* ZAMJO_ADMIN_MASTER_FIX */
(function(){
  const API_BASE = (location.hostname.includes("localhost") || location.hostname === "127.0.0.1")
    ? ""
    : (localStorage.getItem("zamjo_api_base") || "https://zamjo-platform.onrender.com");

  window.__ZAMJO_MULTI_IMGS = [];

  window.showToast = function(msg) {
    let t = document.getElementById("zamjo-toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "zamjo-toast";
      t.style.cssText = "position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#0f172a;color:#fff;padding:10px 18px;border-radius:999px;font-size:13px;font-weight:700;z-index:2147483647;box-shadow:0 8px 24px rgba(0,0,0,.35);";
      document.body.appendChild(t);
    }
    t.textContent = String(msg || "");
    t.style.opacity = "1";
    clearTimeout(window.__zToastT);
    window.__zToastT = setTimeout(() => { t.style.opacity = "0"; }, 3200);
  };

  async function apiReq(path, method, body) {
    const tok = sessionStorage.getItem("zamjo_admin_jwt") || localStorage.getItem("zamjo_admin_jwt") || "";
    const headers = Object.assign({ "Content-Type": "application/json" }, tok ? { Authorization: "Bearer " + tok } : {});
    const res = await fetch(API_BASE + path, {
      method: method || "GET",
      credentials: "include",
      headers,
      body: body ? JSON.stringify(body) : undefined
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || ("HTTP " + res.status));
    return data;
  }

  function compressImg(file) {
    return new Promise((resolve) => {
      const r = new FileReader();
      r.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const c = document.createElement("canvas");
          const maxW = 720;
          const sc = img.width > maxW ? maxW / img.width : 1;
          c.width = Math.round(img.width * sc);
          c.height = Math.round(img.height * sc);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL("image/jpeg", 0.78));
        };
        img.onerror = () => resolve(e.target.result);
        img.src = e.target.result;
      };
      r.readAsDataURL(file);
    });
  }

  window.onMultiImgs = async function(inp) {
    const files = Array.from(inp.files || []);
    if (!files.length) return;
    window.showToast("Processing " + files.length + " photos...");
    const out = [];
    for (const f of files) out.push(await compressImg(f));
    window.__ZAMJO_MULTI_IMGS = out;
    const hid = document.getElementById("prod-img");
    if (hid) hid.value = out[0] || "";
    const prev = document.getElementById("prod-multi-prev");
    if (prev) {
      prev.innerHTML = out.map((src, idx) =>
        "<img src='" + src + "' title='Photo " + (idx + 1) + "' style='width:54px;height:54px;object-fit:cover;border-radius:8px;border:2px solid #2563eb'>"
      ).join("");
    }
    window.showToast(out.length + " photos ready!");
  };

  window.addNewProduct = async function() {
    const title = (document.getElementById("prod-title")?.value || "").trim();
    const price = parseFloat(document.getElementById("prod-price")?.value || "0");
    const mrp = parseFloat(document.getElementById("prod-mrp")?.value || String(price || 0));
    const cat = (document.getElementById("prod-cat")?.value || "General").trim();
    const desc = (document.getElementById("prod-desc")?.value || "").trim();
    const imgs = window.__ZAMJO_MULTI_IMGS.length
      ? window.__ZAMJO_MULTI_IMGS
      : ((document.getElementById("prod-img")?.value || "") ? [document.getElementById("prod-img").value] : []);
    if (!title || !price) return window.showToast("Product name aur selling price daalo");
    window.showToast("Publishing live product...");
    try {
      await apiReq("/api/admin/products", "POST", {
        title,
        sku: "ZAM-" + Date.now().toString().slice(-6),
        category_name: cat,
        description: desc,
        base_cost: price,
        mrp: mrp || price,
        stock: 100,
        image_url: imgs[0] || null,
        gallery_images: imgs
      });
      window.__ZAMJO_MULTI_IMGS = [];
      const prev = document.getElementById("prod-multi-prev");
      if (prev) prev.innerHTML = "";
      window.showToast("Published Live (" + imgs.length + " photos)!");
      window.syncLiveData();
    } catch (e) {
      window.showToast("Error: " + e.message);
    }
  };

  window.saveThemeSplashSettings = async function() {
    const inputs = document.querySelectorAll("#panel-theme input, #panel-theme textarea");
    const splash_tag = (document.getElementById("theme-tag")?.value || inputs[0]?.value || "").trim();
    const headline = (document.getElementById("theme-title")?.value || inputs[1]?.value || "").trim();
    try {
      await apiReq("/api/admin/theme-settings", "PUT", { splash_tag, headline });
      localStorage.setItem("zamjo_theme_cfg", JSON.stringify({ splash_tag, headline }));
      window.showToast("Theme & Splash Live on Customer Panel!");
    } catch (e) {
      window.showToast("Theme Error: " + e.message);
    }
  };

  window.createSaleCampaign = async function() {
    const inputs = document.querySelectorAll("#panel-sales input");
    const title = (document.getElementById("sale-name")?.value || inputs[0]?.value || "ZAMJO Loot Sale").trim();
    const discount_percent = parseFloat(document.getElementById("sale-pct")?.value || inputs[1]?.value || "20") || 20;
    try {
      await apiReq("/api/admin/sales", "POST", { title, discount_percent, is_active: true });
      window.showToast("Sale '" + title + "' (" + discount_percent + "% OFF) Live!");
    } catch (e) {
      window.showToast("Sale Error: " + e.message);
    }
  };

  window.purgeDemoProducts = async function() {
    try {
      const r = await apiReq("/api/admin/purge-demo-products", "POST", {});
      window.showToast("Removed " + (r.deleted || 0) + " demo products!");
      window.syncLiveData();
    } catch (e) {
      window.showToast("Cleanup Error: " + e.message);
    }
  };

  // Pull live customer orders, users, products & config into Admin Panel
  window.syncLiveData = async function() {
    try {
      const data = await apiReq("/api/admin/live-sync?t=" + Date.now(), "GET");
      window.__ZAMJO_ADMIN_DATA__ = data;

      // Update live counters if elements exist
      const setTxt = (sel, val) => { const el = document.querySelector(sel); if (el) el.textContent = String(val); };
      setTxt("#stat-products, [data-stat='products']", (data.products || []).length);
      setTxt("#stat-orders, [data-stat='orders']", (data.orders || []).length);
      setTxt("#stat-customers, [data-stat='customers']", (data.customers || []).length);

      // Populate products table if present
      const prodTbody = document.querySelector("#panel-products tbody, #products-tbody");
      if (prodTbody && Array.isArray(data.products)) {
        prodTbody.innerHTML = data.products.length
          ? data.products.map(p => \`
              <tr>
                <td><img src="\${p.image_url || ""}" style="width:38px;height:38px;object-fit:cover;border-radius:6px;background:#f1f5f9"></td>
                <td><b>\${p.title || ""}</b><div style="font-size:11px;color:#64748b">\${(p.description || "").slice(0, 45)}</div></td>
                <td>\${p.category_name || "General"}</td>
                <td>₹\${p.selling_price || p.base_cost || 0}</td>
                <td>\${p.stock ?? 100}</td>
              </tr>\`).join("")
          : "<tr><td colspan='5' style='text-align:center;padding:14px;color:#64748b'>No live products yet. Add your first product above!</td></tr>";
      }

      // Populate orders table if present
      const ordTbody = document.querySelector("#panel-orders tbody, #orders-tbody");
      if (ordTbody && Array.isArray(data.orders)) {
        ordTbody.innerHTML = data.orders.length
          ? data.orders.map(o => \`
              <tr>
                <td>#\${o.id}</td>
                <td>\${o.customer_name || o.phone || "Customer"}</td>
                <td>₹\${o.total_amount || o.amount || 0}</td>
                <td>\${o.payment_status || o.status || "Pending"}</td>
              </tr>\`).join("")
          : "<tr><td colspan='4' style='text-align:center;padding:14px;color:#64748b'>No customer orders yet</td></tr>";
      }

      // Populate customers table if present
      const custTbody = document.querySelector("#panel-customers tbody, #customers-tbody");
      if (custTbody && Array.isArray(data.customers)) {
        custTbody.innerHTML = data.customers.length
          ? data.customers.map(u => \`
              <tr>
                <td>\${u.name || "User"}</td>
                <td>\${u.phone || "-"}</td>
                <td>\${new Date(u.created_at || Date.now()).toLocaleDateString()}</td>
              </tr>\`).join("")
          : "<tr><td colspan='3' style='text-align:center;padding:14px;color:#64748b'>No registered customers yet</td></tr>";
      }

      // Restore theme inputs from live DB config
      if (data.config && data.config.theme) {
        const inputs = document.querySelectorAll("#panel-theme input, #panel-theme textarea");
        if (inputs[0] && data.config.theme.splash_tag) inputs[0].value = data.config.theme.splash_tag;
        if (inputs[1] && data.config.theme.headline) inputs[1].value = data.config.theme.headline;
      }
    } catch (_) {}
  };

  window.addEventListener("DOMContentLoaded", () => {
    window.syncLiveData();
    setInterval(window.syncLiveData, 12000);
  });
})();
</script>
`;

  adm = adm.replace("</body>", adminMasterScript + "\n</body>");

  const scripts = [...adm.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
  for (let i = 0; i < scripts.length; i++) {
    new vm.Script(scripts[i][1]);
  }
  fs.writeFileSync("admin/index.html", adm);
  console.log("✅ admin/index.html syntax verified & wired to live backend.");
}

// =========================================================================
// 3. FIX CUSTOMER STOREFRONT (storefront/index.html) - Create Free Account,
//    Shopsy-Style Live Sale Banner, Theme Sync, Demo Product Removal
// =========================================================================
if (fs.existsSync("storefront/index.html")) {
  let sf = fs.readFileSync("storefront/index.html", "utf8");

  sf = sf.replace(/<script>\s*\/\* ZAMJO_STOREFRONT_MASTER \*\/[\s\S]*?<\/script>\s*/g, "");

  const storefrontMasterScript = `
<script>
/* ZAMJO_STOREFRONT_MASTER */
(function(){
  function openRegisterModal() {
    let m = document.getElementById("zamjo-reg-modal");
    if (!m) {
      m = document.createElement("div");
      m.id = "zamjo-reg-modal";
      m.style.cssText = "position:fixed;inset:0;background:rgba(15,23,42,.75);z-index:2147483647;display:flex;align-items:flex-end;justify-content:center;";
      m.innerHTML = \`
        <div style="background:#fff;width:100%;max-width:450px;border-radius:22px 22px 0 0;padding:22px 18px 28px;box-sizing:border-box;box-shadow:0 -12px 32px rgba(0,0,0,.3)">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
            <strong style="font-size:18px;color:#0f172a">Create Free ZAMJO Account</strong>
            <button type="button" id="zreg-x" style="border:none;background:#f1f5f9;width:32px;height:32px;border-radius:99px;font-weight:800;font-size:16px">✕</button>
          </div>
          <input id="zreg-name" type="text" placeholder="Enter Full Name" style="width:100%;padding:11px;margin-bottom:9px;border:1px solid #cbd5e1;border-radius:10px;box-sizing:border-box;font-size:14px">
          <input id="zreg-phone" type="tel" maxlength="10" placeholder="Enter 10-digit Mobile Number" style="width:100%;padding:11px;margin-bottom:9px;border:1px solid #cbd5e1;border-radius:10px;box-sizing:border-box;font-size:14px">
          <input id="zreg-pass" type="password" placeholder="Create Password (min 4 chars)" style="width:100%;padding:11px;margin-bottom:11px;border:1px solid #cbd5e1;border-radius:10px;box-sizing:border-box;font-size:14px">
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:10px;margin-bottom:11px;font-size:12px;color:#334155">
            <label style="display:block;margin-bottom:5px"><input id="zreg-c1" type="checkbox" checked> 🤖 I am not a robot</label>
            <label style="display:block;margin-bottom:5px"><input id="zreg-c2" type="checkbox" checked> 🔞 I confirm I am 18+ years old</label>
            <label style="display:block"><input id="zreg-c3" type="checkbox" checked> Accept Terms & Conditions</label>
          </div>
          <div id="zreg-msg" style="font-size:12px;font-weight:700;color:#dc2626;margin-bottom:9px;min-height:16px"></div>
          <button type="button" id="zreg-go" style="width:100%;padding:13px;background:#facc15;color:#0f172a;border:none;border-radius:12px;font-weight:800;font-size:15px;cursor:pointer">Create Account & Login →</button>
        </div>\`;
      document.body.appendChild(m);
      m.querySelector("#zreg-x").onclick = () => { m.style.display = "none"; };
      m.querySelector("#zreg-go").onclick = async () => {
        const name = m.querySelector("#zreg-name").value.trim();
        const phone = m.querySelector("#zreg-phone").value.replace(/\D/g, "");
        const password = m.querySelector("#zreg-pass").value.trim();
        const human_verified = m.querySelector("#zreg-c1").checked;
        const age_18_plus = m.querySelector("#zreg-c2").checked;
        const terms_accepted = m.querySelector("#zreg-c3").checked;
        const msg = m.querySelector("#zreg-msg");
        if (!name || phone.length !== 10 || password.length < 4) {
          msg.style.color = "#dc2626";
          msg.textContent = "Please enter valid Name, 10-digit Mobile & Password";
          return;
        }
        if (!human_verified || !age_18_plus || !terms_accepted) {
          msg.style.color = "#dc2626";
          msg.textContent = "Please check all 3 verification boxes";
          return;
        }
        msg.style.color = "#0369a1";
        msg.textContent = "Creating your ZAMJO account...";
        try {
          const r = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ name, phone, password, human_verified, age_18_plus, terms_accepted })
          });
          const d = await r.json().catch(() => ({}));
          if (!r.ok) throw new Error(d.error || "Registration failed");
          msg.style.color = "#15803d";
          msg.textContent = "Account Created! Logging in...";
          setTimeout(() => location.reload(), 550);
        } catch (err) {
          msg.style.color = "#dc2626";
          msg.textContent = err.message;
        }
      };
    }
    m.style.display = "flex";
  }

  // Intercept any click on "Create Free Account"
  document.addEventListener("click", function(ev) {
    const el = ev.target.closest("a, button, span, div");
    if (!el) return;
    const t = (el.textContent || "").trim().toLowerCase();
    if (t === "create free account" || t.includes("create free account")) {
      ev.preventDefault();
      ev.stopPropagation();
      openRegisterModal();
    }
  }, true);

  // Sync Admin Theme, Shopsy-Style Live Sale & Hide Any Demo Cards
  async function syncStorefrontLive() {
    try {
      // Hide any hardcoded demo product cards on screen
      document.querySelectorAll("[data-product-card], .product-card, .card").forEach(card => {
        if (/\b(demo|sample|test product)\b/i.test(card.textContent || "")) {
          card.style.display = "none";
        }
      });

      const r = await fetch("/api/store/live-extras?t=" + Date.now(), { cache: "no-store" });
      if (!r.ok) return;
      const d = await r.json();

      // Update top marquee & hero headline if Admin saved Theme & Splash
      if (d.theme) {
        if (d.theme.splash_tag) {
          document.querySelectorAll("*").forEach(el => {
            if (el.children.length === 0 && /GRAND FAMILY SALE LIVE|MEGA SHOPPING FEST/i.test(el.textContent || "")) {
              el.textContent = d.theme.splash_tag.toUpperCase();
            }
          });
        }
        if (d.theme.headline) {
          document.querySelectorAll("h1, h2, .hero-title").forEach(el => {
            if (/Family Budget Deals|ZAMJO GRAND/i.test(el.textContent || "")) {
              el.textContent = d.theme.headline;
            }
          });
        }
      }

      // Update Shopsy-Style Flash Sale Strip from Admin's active sale
      if (d.activeSale) {
        const sTitle = d.activeSale.title || "ZAMJO LOOT SALE";
        const sPct = (d.activeSale.discount_percent || 20) + "% Extra Off";
        document.querySelectorAll("*").forEach(el => {
          if (el.children.length === 0) {
            const txt = el.textContent || "";
            if (txt.includes("FLASH SALE LIVE") || txt.includes("ZAMJO GRAND FAMILY SALE")) {
              el.textContent = "⚡ FLASH SALE LIVE • " + sTitle.toUpperCase();
            } else if (txt.includes("5.00% Extra Off")) {
              el.textContent = txt.replace("5.00% Extra Off", sPct);
            }
          }
        });
      }
    } catch (_) {}
  }

  window.addEventListener("DOMContentLoaded", () => {
    syncStorefrontLive();
    setInterval(syncStorefrontLive, 10000);
  });
})();
</script>
`;

  sf = sf.replace("</body>", storefrontMasterScript + "\n</body>");
  fs.writeFileSync("storefront/index.html", sf);
  console.log("✅ storefront/index.html updated with Create Account modal, Shopsy Sale & Theme sync.");
}

console.log("🎉 ALL ZAMJO MASTER FIXES APPLIED SUCCESSFULLY!");
