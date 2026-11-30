module.exports = function mountZamjoBusinessEngine(app, pool) {
  (async function initTables() {
    try {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS zamjo_store_config (key TEXT PRIMARY KEY, value JSONB NOT NULL, updated_at TIMESTAMPTZ DEFAULT NOW());
        CREATE TABLE IF NOT EXISTS zamjo_sales (id SERIAL PRIMARY KEY, title TEXT NOT NULL, campaign_type TEXT DEFAULT 'flash', discount_percent NUMERIC DEFAULT 10, sale_stock_limit INT DEFAULT 100, buyer_limit INT DEFAULT 2, is_active BOOLEAN DEFAULT TRUE, created_at TIMESTAMPTZ DEFAULT NOW());
        CREATE TABLE IF NOT EXISTS zamjo_categories (id SERIAL PRIMARY KEY, name TEXT NOT NULL, icon TEXT DEFAULT '🛍️', description TEXT, is_active BOOLEAN DEFAULT TRUE, created_at TIMESTAMPTZ DEFAULT NOW());
        CREATE TABLE IF NOT EXISTS zamjo_banners (id SERIAL PRIMARY KEY, title TEXT NOT NULL, subtitle TEXT, image_url TEXT, banner_type TEXT DEFAULT 'main', is_active BOOLEAN DEFAULT TRUE, created_at TIMESTAMPTZ DEFAULT NOW());
        CREATE TABLE IF NOT EXISTS zamjo_coupons (id SERIAL PRIMARY KEY, code TEXT UNIQUE NOT NULL, discount_type TEXT DEFAULT 'flat', discount_value NUMERIC NOT NULL, min_order NUMERIC DEFAULT 199, max_discount NUMERIC DEFAULT 500, is_active BOOLEAN DEFAULT TRUE, created_at TIMESTAMPTZ DEFAULT NOW());
        CREATE TABLE IF NOT EXISTS zamjo_scheduled_stock (id SERIAL PRIMARY KEY, product_id INT, product_title TEXT, incoming_qty INT NOT NULL, supplier_name TEXT, expected_at TIMESTAMPTZ, status TEXT DEFAULT 'scheduled', verified_by TEXT, created_at TIMESTAMPTZ DEFAULT NOW());
        CREATE TABLE IF NOT EXISTS zamjo_stock_ledger (id SERIAL PRIMARY KEY, product_id INT, product_title TEXT, change_type TEXT NOT NULL, qty_delta INT NOT NULL, reason TEXT, actor TEXT DEFAULT 'Owner', created_at TIMESTAMPTZ DEFAULT NOW());
        CREATE TABLE IF NOT EXISTS zamjo_expenses (id SERIAL PRIMARY KEY, category TEXT NOT NULL, amount NUMERIC NOT NULL, description TEXT, payment_method TEXT DEFAULT 'UPI', created_at TIMESTAMPTZ DEFAULT NOW());
        CREATE TABLE IF NOT EXISTS zamjo_suppliers (id SERIAL PRIMARY KEY, name TEXT NOT NULL, platform TEXT, contact TEXT, last_price NUMERIC DEFAULT 0, prev_price NUMERIC DEFAULT 0, availability TEXT DEFAULT 'In Stock', updated_at TIMESTAMPTZ DEFAULT NOW());
        CREATE TABLE IF NOT EXISTS zamjo_returns (id SERIAL PRIMARY KEY, order_id TEXT, customer_name TEXT, reason TEXT, refund_amount NUMERIC DEFAULT 0, status TEXT DEFAULT 'Pending', created_at TIMESTAMPTZ DEFAULT NOW());
        CREATE TABLE IF NOT EXISTS zamjo_reviews (id SERIAL PRIMARY KEY, product_title TEXT, customer_name TEXT, rating INT DEFAULT 5, comment TEXT, reply TEXT, created_at TIMESTAMPTZ DEFAULT NOW());
        CREATE TABLE IF NOT EXISTS zamjo_tickets (id SERIAL PRIMARY KEY, customer_name TEXT, issue_type TEXT, message TEXT, reply TEXT, status TEXT DEFAULT 'Open', created_at TIMESTAMPTZ DEFAULT NOW());
        CREATE TABLE IF NOT EXISTS zamjo_webhook_logs (id SERIAL PRIMARY KEY, source TEXT DEFAULT 'Papa Phone MacroDroid', amount NUMERIC DEFAULT 0, utr TEXT, raw_text TEXT, status TEXT DEFAULT 'verified', created_at TIMESTAMPTZ DEFAULT NOW());
        CREATE TABLE IF NOT EXISTS zamjo_audit_logs (id SERIAL PRIMARY KEY, actor TEXT DEFAULT 'Owner', action TEXT NOT NULL, target TEXT, details JSONB, created_at TIMESTAMPTZ DEFAULT NOW());
      `);
      const alters = [
        "ALTER TABLE products ADD COLUMN IF NOT EXISTS description TEXT",
        "ALTER TABLE products ADD COLUMN IF NOT EXISTS mrp NUMERIC DEFAULT 0",
        "ALTER TABLE products ADD COLUMN IF NOT EXISTS purchase_price NUMERIC DEFAULT 0",
        "ALTER TABLE products ADD COLUMN IF NOT EXISTS packing_cost NUMERIC DEFAULT 20",
        "ALTER TABLE products ADD COLUMN IF NOT EXISTS shipping_cost NUMERIC DEFAULT 65",
        "ALTER TABLE products ADD COLUMN IF NOT EXISTS other_cost NUMERIC DEFAULT 5",
        "ALTER TABLE products ADD COLUMN IF NOT EXISTS gallery_images JSONB DEFAULT '[]'::jsonb",
        "ALTER TABLE products ADD COLUMN IF NOT EXISTS supplier_name TEXT",
        "ALTER TABLE products ADD COLUMN IF NOT EXISTS return_days INT DEFAULT 7",
        "ALTER TABLE products ADD COLUMN IF NOT EXISTS min_stock INT DEFAULT 5"
      ];
      for (const q of alters) await pool.query(q).catch(() => {});
      await pool.query("DELETE FROM products WHERE LOWER(title) LIKE '%demo%' OR LOWER(title) LIKE '%sample%' OR LOWER(title) LIKE '%test product%'").catch(() => {});
      await pool.query("INSERT INTO zamjo_store_config (key, value) VALUES ($1, $2::jsonb) ON CONFLICT (key) DO NOTHING", ["upi_webhook", JSON.stringify({ webhook_url: "https://zamjo-platform.onrender.com/api/payments/upi-webhook", secret: "ZAMJO_SEC_9841_UPI", upi_id: "9873958438@mbk", merchant_name: "ZAMJO STORE", auto_verify: true })]).catch(() => {});
    } catch (e) { console.error("ZAMJO init:", e.message); }
  })();

  async function audit(actor, action, target, details) {
    await pool.query("INSERT INTO zamjo_audit_logs (actor, action, target, details) VALUES ($1,$2,$3,$4::jsonb)", [actor || "Owner", action, target || "", JSON.stringify(details || {})]).catch(() => {});
  }

  const prefixes = ["/api/admin/v2", "/api/v2"];
  for (const pre of prefixes) {
    app.use(pre, (req, res, next) => {
      res.set("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
      next();
    });

    app.get(pre + "/overview", async (req, res) => {
      try {
        const [prods, orders, users, cats, bans, coups, sales, sched, ledger, exps, sups, rets, revs, tix, wh, cfg, aud] = await Promise.all([
          pool.query("SELECT * FROM products ORDER BY id DESC").catch(() => ({ rows: [] })),
          pool.query("SELECT * FROM orders ORDER BY id DESC LIMIT 200").catch(() => ({ rows: [] })),
          pool.query("SELECT id, name, phone, email, created_at FROM users ORDER BY id DESC LIMIT 200").catch(() => ({ rows: [] })),
          pool.query("SELECT * FROM zamjo_categories ORDER BY id DESC").catch(() => ({ rows: [] })),
          pool.query("SELECT * FROM zamjo_banners ORDER BY id DESC").catch(() => ({ rows: [] })),
          pool.query("SELECT * FROM zamjo_coupons ORDER BY id DESC").catch(() => ({ rows: [] })),
          pool.query("SELECT * FROM zamjo_sales ORDER BY id DESC").catch(() => ({ rows: [] })),
          pool.query("SELECT * FROM zamjo_scheduled_stock ORDER BY id DESC").catch(() => ({ rows: [] })),
          pool.query("SELECT * FROM zamjo_stock_ledger ORDER BY id DESC LIMIT 100").catch(() => ({ rows: [] })),
          pool.query("SELECT * FROM zamjo_expenses ORDER BY id DESC LIMIT 100").catch(() => ({ rows: [] })),
          pool.query("SELECT * FROM zamjo_suppliers ORDER BY id DESC").catch(() => ({ rows: [] })),
          pool.query("SELECT * FROM zamjo_returns ORDER BY id DESC").catch(() => ({ rows: [] })),
          pool.query("SELECT * FROM zamjo_reviews ORDER BY id DESC").catch(() => ({ rows: [] })),
          pool.query("SELECT * FROM zamjo_tickets ORDER BY id DESC").catch(() => ({ rows: [] })),
          pool.query("SELECT * FROM zamjo_webhook_logs ORDER BY id DESC LIMIT 50").catch(() => ({ rows: [] })),
          pool.query("SELECT key, value FROM zamjo_store_config").catch(() => ({ rows: [] })),
          pool.query("SELECT * FROM zamjo_audit_logs ORDER BY id DESC LIMIT 50").catch(() => ({ rows: [] }))
        ]);

        const config = {};
        for (const r of cfg.rows) config[r.key] = r.value;
        const grossSales = orders.rows.reduce((s, o) => s + Number(o.total_amount || o.amount || 0), 0);
        const totalExpenses = exps.rows.reduce((s, e) => s + Number(e.amount || 0), 0);
        const lowStock = prods.rows.filter(p => Number(p.stock || 0) > 0 && Number(p.stock || 0) <= Number(p.min_stock || 5));
        const outStock = prods.rows.filter(p => Number(p.stock || 0) <= 0);

        const riskAlerts = [];
        for (const p of prods.rows) {
          const sp = Number(p.selling_price || p.base_cost || 0);
          const tc = Number(p.purchase_price || 0) + Number(p.packing_cost || 0) + Number(p.shipping_cost || 0) + Number(p.other_cost || 0);
          if (tc > 0 && sp < tc) {
            riskAlerts.push({ level: "HIGH", problem: "Selling price below cost", target: p.title, impact: "₹" + (tc - sp).toFixed(2) + " loss/unit", fix: "Raise price above ₹" + tc });
          } else if (Number(p.stock || 0) <= Number(p.min_stock || 5)) {
            riskAlerts.push({ level: "WARN", problem: "Low / Out of stock", target: p.title, impact: (p.stock || 0) + " units left", fix: "Schedule incoming restock" });
          }
        }

        res.json({
          ok: true,
          kpis: {
            totalOrders: orders.rows.length,
            grossSales,
            totalExpenses,
            netProfit: grossSales - totalExpenses,
            totalProducts: prods.rows.length,
            lowStockCount: lowStock.length,
            outOfStockCount: outStock.length,
            totalCustomers: users.rows.length
          },
          products: prods.rows,
          orders: orders.rows,
          customers: users.rows,
          categories: cats.rows,
          banners: bans.rows,
          coupons: coups.rows,
          sales: sales.rows,
          scheduledStock: sched.rows,
          stockLedger: ledger.rows,
          expenses: exps.rows,
          suppliers: sups.rows,
          returns: rets.rows,
          reviews: revs.rows,
          tickets: tix.rows,
          webhookLogs: wh.rows,
          auditLogs: aud.rows,
          riskAlerts,
          config
        });
      } catch (err) { res.status(500).json({ error: err.message }); }
    });

    app.post(pre + "/products", async (req, res) => {
      try {
        const b = req.body || {};
        const title = String(b.title || "").trim();
        const sp = Number(b.selling_price || b.base_cost || 0);
        const mrp = Number(b.mrp || sp);
        const tc = Number(b.purchase_price || 0) + Number(b.packing_cost || 0) + Number(b.shipping_cost || 0) + Number(b.other_cost || 0);
        if (!title || sp <= 0) return res.status(400).json({ error: "Product name & selling price required" });
        if (mrp > 0 && sp > mrp) return res.status(400).json({ error: "Selling price cannot exceed MRP" });
        if (tc > 0 && sp < tc && !b.override_loss) return res.status(400).json({ error: "LOSS ALERT: Selling ₹" + sp + " < Total Cost ₹" + tc + ". Enter override reason!" });
        const gallery = Array.isArray(b.gallery_images) ? b.gallery_images : [];
        const mainImg = b.image_url || gallery[0] || null;
        const stock = Number(b.stock ?? 50);

        const ins = await pool.query(
          "INSERT INTO products (title, sku, category_name, description, base_cost, mrp, stock, purchase_price, packing_cost, shipping_cost, other_cost, image_url, gallery_images, supplier_name, return_days, min_stock) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13::jsonb,$14,$15,$16) RETURNING *",
          [title, "ZAM-" + Date.now().toString().slice(-6), b.category_name || "General", b.description || "", sp, mrp, stock, Number(b.purchase_price||0), Number(b.packing_cost||0), Number(b.shipping_cost||0), Number(b.other_cost||0), mainImg, JSON.stringify(gallery), b.supplier_name || "", Number(b.return_days||7), Number(b.min_stock||5)]
        ).catch(() => pool.query("INSERT INTO products (title, sku, category_name, description, selling_price, mrp, stock, image_url) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *", [title, "ZAM-" + Date.now().toString().slice(-6), b.category_name || "General", b.description || "", sp, mrp, stock, mainImg]));

        await pool.query("INSERT INTO zamjo_stock_ledger (product_id, product_title, change_type, qty_delta, reason) VALUES ($1,$2,'NEW_PRODUCT',$3,'Published live')", [ins.rows[0].id, title, stock]).catch(() => {});
        await audit("Owner", "ADD_PRODUCT", title, { sp, photos: gallery.length });
        res.json({ ok: true, product: ins.rows[0] });
      } catch (err) { res.status(500).json({ error: err.message }); }
    });

    app.delete(pre + "/products/:id", async (req, res) => {
      try {
        await pool.query("DELETE FROM products WHERE id = $1", [req.params.id]);
        await audit("Owner", "DELETE_PRODUCT", "ID #" + req.params.id, {});
        res.json({ ok: true });
      } catch (err) { res.status(500).json({ error: err.message }); }
    });

    
    app.post(pre + "/wipe-all-demo", async (req, res) => {
      try {
        await pool.query("DELETE FROM products").catch(() => {});
        await pool.query("DELETE FROM zamjo_sales").catch(() => {});
        await pool.query("DELETE FROM zamjo_banners").catch(() => {});
        await pool.query("DELETE FROM zamjo_coupons").catch(() => {});
        await pool.query("DELETE FROM zamjo_categories").catch(() => {});
        await pool.query("DELETE FROM zamjo_stock_ledger").catch(() => {});
        await pool.query("DELETE FROM deals").catch(() => {});
        await pool.query("DELETE FROM flash_sales").catch(() => {});
        await audit("Owner", "WIPE_ALL_STORE_DEMO", "Full Store Reset", {});
        res.json({ ok: true, message: "All demo products, deals, banners & sales wiped clean!" });
      } catch (err) { res.status(500).json({ error: err.message }); }
    });

    app.post(pre + "/purge-demo", async (req, res) => {
      try {
        const r = await pool.query("DELETE FROM products WHERE LOWER(title) LIKE '%demo%' OR LOWER(title) LIKE '%sample%' OR LOWER(title) LIKE '%test%'");
        await audit("Owner", "PURGE_DEMO", "Catalog", { deleted: r.rowCount || 0 });
        res.json({ ok: true, deleted: r.rowCount || 0 });
      } catch (err) { res.status(500).json({ error: err.message }); }
    });

    app.post(pre + "/categories", async (req, res) => {
      try {
        const { name, icon, description } = req.body || {};
        const r = await pool.query("INSERT INTO zamjo_categories (name, icon, description) VALUES ($1,$2,$3) RETURNING *", [name, icon || "🛍️", description || ""]);
        await audit("Owner", "ADD_CATEGORY", name, {});
        res.json({ ok: true, category: r.rows[0] });
      } catch (err) { res.status(500).json({ error: err.message }); }
    });

    app.post(pre + "/banners", async (req, res) => {
      try {
        const { title, subtitle, image_url, banner_type } = req.body || {};
        const r = await pool.query("INSERT INTO zamjo_banners (title, subtitle, image_url, banner_type) VALUES ($1,$2,$3,$4) RETURNING *", [title, subtitle || "", image_url || "", banner_type || "main"]);
        await audit("Owner", "ADD_BANNER", title, {});
        res.json({ ok: true, banner: r.rows[0] });
      } catch (err) { res.status(500).json({ error: err.message }); }
    });

    app.post(pre + "/coupons", async (req, res) => {
      try {
        const { code, discount_type, discount_value, min_order, max_discount } = req.body || {};
        const r = await pool.query(
          "INSERT INTO zamjo_coupons (code, discount_type, discount_value, min_order, max_discount) VALUES ($1,$2,$3,$4,$5) ON CONFLICT (code) DO UPDATE SET discount_value=$3, min_order=$4 RETURNING *",
          [String(code || "").toUpperCase(), discount_type || "flat", Number(discount_value) || 50, Number(min_order) || 199, Number(max_discount) || 500]
        );
        await audit("Owner", "SAVE_COUPON", code, { discount_value });
        res.json({ ok: true, coupon: r.rows[0] });
      } catch (err) { res.status(500).json({ error: err.message }); }
    });

    app.post(pre + "/sales", async (req, res) => {
      try {
        const { title, campaign_type, discount_percent, sale_stock_limit } = req.body || {};
        await pool.query("UPDATE zamjo_sales SET is_active = FALSE");
        const r = await pool.query("INSERT INTO zamjo_sales (title, campaign_type, discount_percent, sale_stock_limit, is_active) VALUES ($1,$2,$3,$4,TRUE) RETURNING *", [title || "ZAMJO Loot Sale", campaign_type || "flash", Number(discount_percent) || 20, Number(sale_stock_limit) || 100]);
        await audit("Owner", "LAUNCH_SALE", title, { discount_percent });
        res.json({ ok: true, sale: r.rows[0] });
      } catch (err) { res.status(500).json({ error: err.message }); }
    });

    app.post(pre + "/stock/adjust", async (req, res) => {
      try {
        const { product_id, qty_delta, reason } = req.body || {};
        const delta = parseInt(qty_delta, 10) || 0;
        if (!product_id || !delta || !reason) return res.status(400).json({ error: "Product, qty & reason required" });
        const p = await pool.query("UPDATE products SET stock = GREATEST(0, COALESCE(stock,0) + $1) WHERE id = $2 RETURNING *", [delta, product_id]);
        await pool.query("INSERT INTO zamjo_stock_ledger (product_id, product_title, change_type, qty_delta, reason) VALUES ($1,$2,'MANUAL_ADJUST',$3,$4)", [product_id, p.rows[0]?.title || ("#" + product_id), delta, reason]);
        await audit("Owner", "STOCK_ADJUST", p.rows[0]?.title || ("#" + product_id), { delta, reason });
        res.json({ ok: true });
      } catch (err) { res.status(500).json({ error: err.message }); }
    });

    app.post(pre + "/scheduled-stock", async (req, res) => {
      try {
        const { product_id, product_title, incoming_qty, supplier_name, expected_at } = req.body || {};
        const r = await pool.query("INSERT INTO zamjo_scheduled_stock (product_id, product_title, incoming_qty, supplier_name, expected_at) VALUES ($1,$2,$3,$4,$5) RETURNING *", [product_id || null, product_title || "Product", Number(incoming_qty) || 0, supplier_name || "", expected_at || new Date().toISOString()]);
        res.json({ ok: true, item: r.rows[0] });
      } catch (err) { res.status(500).json({ error: err.message }); }
    });

    app.post(pre + "/scheduled-stock/:id/verify", async (req, res) => {
      try {
        const s = await pool.query("UPDATE zamjo_scheduled_stock SET status='verified', verified_by='Owner' WHERE id=$1 AND status='scheduled' RETURNING *", [req.params.id]);
        const item = s.rows[0];
        if (!item) return res.status(400).json({ error: "Already verified" });
        if (item.product_id) await pool.query("UPDATE products SET stock = COALESCE(stock,0) + $1 WHERE id = $2", [item.incoming_qty, item.product_id]);
        await pool.query("INSERT INTO zamjo_stock_ledger (product_id, product_title, change_type, qty_delta, reason) VALUES ($1,$2,'RESTOCK_VERIFIED',$3,'Verified batch')", [item.product_id, item.product_title, item.incoming_qty]);
        res.json({ ok: true });
      } catch (err) { res.status(500).json({ error: err.message }); }
    });

    app.put(pre + "/config/:key", async (req, res) => {
      try {
        await pool.query("INSERT INTO zamjo_store_config (key, value, updated_at) VALUES ($1,$2::jsonb,NOW()) ON CONFLICT (key) DO UPDATE SET value=$2::jsonb, updated_at=NOW()", [req.params.key, JSON.stringify(req.body || {})]);
        await audit("Owner", "UPDATE_CONFIG", req.params.key, req.body || {});
        res.json({ ok: true });
      } catch (err) { res.status(500).json({ error: err.message }); }
    });

    app.post(pre + "/webhook/test", async (req, res) => {
      try {
        const { amount, utr, source, raw_text } = req.body || {};
        const r = await pool.query("INSERT INTO zamjo_webhook_logs (source, amount, utr, raw_text, status) VALUES ($1,$2,$3,$4,'verified') RETURNING *", [source || "Papa Phone MacroDroid", Number(amount) || 399, utr || ("UTR" + Date.now().toString().slice(-8)), raw_text || "₹399 UPI Verified"]);
        res.json({ ok: true, log: r.rows[0] });
      } catch (err) { res.status(500).json({ error: err.message }); }
    });

    app.post(pre + "/expenses", async (req, res) => {
      try {
        const { category, amount, description, payment_method } = req.body || {};
        await pool.query("INSERT INTO zamjo_expenses (category, amount, description, payment_method) VALUES ($1,$2,$3,$4)", [category || "Operations", Number(amount) || 0, description || "", payment_method || "UPI"]);
        res.json({ ok: true });
      } catch (err) { res.status(500).json({ error: err.message }); }
    });

    app.post(pre + "/suppliers", async (req, res) => {
      try {
        const { name, platform, contact, last_price } = req.body || {};
        await pool.query("INSERT INTO zamjo_suppliers (name, platform, contact, last_price, prev_price) VALUES ($1,$2,$3,$4,$4)", [name, platform || "Wholesale", contact || "", Number(last_price) || 0]);
        res.json({ ok: true });
      } catch (err) { res.status(500).json({ error: err.message }); }
    });

    app.put(pre + "/orders/:id/status", async (req, res) => {
      try {
        await pool.query("UPDATE orders SET status = $1 WHERE id = $2", [req.body.status, req.params.id]);
        await audit("Owner", "ORDER_STATUS", "Order #" + req.params.id, req.body);
        res.json({ ok: true });
      } catch (err) { res.status(500).json({ error: err.message }); }
    });

    app.post(pre + "/returns", async (req, res) => {
      try {
        const { order_id, customer_name, reason, refund_amount, status } = req.body || {};
        await pool.query("INSERT INTO zamjo_returns (order_id, customer_name, reason, refund_amount, status) VALUES ($1,$2,$3,$4,$5)", [order_id, customer_name || "Customer", reason || "", Number(refund_amount) || 0, status || "Approved"]);
        res.json({ ok: true });
      } catch (err) { res.status(500).json({ error: err.message }); }
    });

    app.post(pre + "/tickets", async (req, res) => {
      try {
        const { customer_name, issue_type, message, reply } = req.body || {};
        await pool.query("INSERT INTO zamjo_tickets (customer_name, issue_type, message, reply, status) VALUES ($1,$2,$3,$4,'Resolved')", [customer_name || "Customer", issue_type || "Order Help", message || "", reply || ""]);
        res.json({ ok: true });
      } catch (err) { res.status(500).json({ error: err.message }); }
    });
  }

  app.get("/api/store/live-extras", async (req, res) => {
    res.set("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
    try {
      const [sales, cfg, prods, bans, cats] = await Promise.all([
        pool.query("SELECT * FROM zamjo_sales WHERE is_active = TRUE ORDER BY id DESC LIMIT 1").catch(() => ({ rows: [] })),
        pool.query("SELECT key, value FROM zamjo_store_config").catch(() => ({ rows: [] })),
        pool.query("SELECT * FROM products ORDER BY id DESC").catch(() => ({ rows: [] })),
        pool.query("SELECT * FROM zamjo_banners WHERE is_active = TRUE ORDER BY id DESC").catch(() => ({ rows: [] })),
        pool.query("SELECT * FROM zamjo_categories WHERE is_active = TRUE ORDER BY id DESC").catch(() => ({ rows: [] }))
      ]);
      const config = {};
      for (const r of cfg.rows) config[r.key] = r.value;
      res.json({ ok: true, activeSale: sales.rows[0] || null, theme: config.theme || null, rules: config.rules || null, products: prods.rows, banners: bans.rows, categories: cats.rows });
    } catch (err) { res.status(500).json({ error: err.message }); }
  });
};
