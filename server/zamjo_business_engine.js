/**
 * ZAMJO Enterprise Business Engine (PostgreSQL + Express)
 * Handles: Dashboard Analytics, Profit Calculator, Scheduled Stock, Inventory Ledger,
 * Loss Prevention Alerts, MacroDroid UPI Webhook Config & Logs, Sales, Coupons,
 * Super Coins, Expenses, Suppliers, Support, Audit Logs & Storefront Live Sync.
 */
module.exports = function mountZamjoBusinessEngine(app, pool) {
  // 1. Initialize non-destructive extension tables (preserves existing tables)
  (async function bootstrapTables() {
    try {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS zamjo_store_config (
          key TEXT PRIMARY KEY,
          value JSONB NOT NULL,
          updated_at TIMESTAMPTZ DEFAULT NOW()
        );
        CREATE TABLE IF NOT EXISTS zamjo_sales (
          id SERIAL PRIMARY KEY,
          title TEXT NOT NULL,
          campaign_type TEXT DEFAULT 'flash',
          discount_percent NUMERIC DEFAULT 10,
          sale_stock_limit INT DEFAULT 100,
          buyer_limit INT DEFAULT 2,
          start_at TIMESTAMPTZ DEFAULT NOW(),
          end_at TIMESTAMPTZ,
          is_active BOOLEAN DEFAULT TRUE,
          created_at TIMESTAMPTZ DEFAULT NOW()
        );
        CREATE TABLE IF NOT EXISTS zamjo_scheduled_stock (
          id SERIAL PRIMARY KEY,
          product_id INT,
          product_title TEXT,
          incoming_qty INT NOT NULL,
          supplier_name TEXT,
          expected_at TIMESTAMPTZ,
          status TEXT DEFAULT 'scheduled',
          verified_by TEXT,
          created_at TIMESTAMPTZ DEFAULT NOW()
        );
        CREATE TABLE IF NOT EXISTS zamjo_stock_ledger (
          id SERIAL PRIMARY KEY,
          product_id INT,
          product_title TEXT,
          change_type TEXT NOT NULL,
          qty_delta INT NOT NULL,
          reason TEXT,
          actor TEXT DEFAULT 'Admin',
          created_at TIMESTAMPTZ DEFAULT NOW()
        );
        CREATE TABLE IF NOT EXISTS zamjo_expenses (
          id SERIAL PRIMARY KEY,
          category TEXT NOT NULL,
          amount NUMERIC NOT NULL,
          description TEXT,
          order_ref TEXT,
          payment_method TEXT DEFAULT 'UPI',
          created_by TEXT DEFAULT 'Owner',
          created_at TIMESTAMPTZ DEFAULT NOW()
        );
        CREATE TABLE IF NOT EXISTS zamjo_suppliers (
          id SERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          platform TEXT,
          contact TEXT,
          product_link TEXT,
          last_price NUMERIC DEFAULT 0,
          prev_price NUMERIC DEFAULT 0,
          availability TEXT DEFAULT 'In Stock',
          notes TEXT,
          updated_at TIMESTAMPTZ DEFAULT NOW()
        );
        CREATE TABLE IF NOT EXISTS zamjo_webhook_logs (
          id SERIAL PRIMARY KEY,
          source TEXT DEFAULT 'MacroDroid',
          amount NUMERIC DEFAULT 0,
          utr TEXT,
          raw_text TEXT,
          matched_order_id TEXT,
          status TEXT DEFAULT 'verified',
          created_at TIMESTAMPTZ DEFAULT NOW()
        );
        CREATE TABLE IF NOT EXISTS zamjo_audit_logs (
          id SERIAL PRIMARY KEY,
          actor TEXT DEFAULT 'Owner',
          action TEXT NOT NULL,
          target TEXT,
          details JSONB,
          created_at TIMESTAMPTZ DEFAULT NOW()
        );
      `);

      // Add extended cost/media columns safely if missing on products table
      const alterCols = [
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
      for (const sql of alterCols) {
        await pool.query(sql).catch(() => {});
      }

      // Clean demo/placeholder rows on startup
      await pool.query(`
        DELETE FROM products
        WHERE LOWER(title) LIKE '%demo%'
           OR LOWER(title) LIKE '%sample%'
           OR LOWER(title) LIKE '%test product%'
           OR LOWER(COALESCE(sku,'')) LIKE 'demo%'
      `).catch(() => {});

      // Seed default UPI Webhook config if absent
      await pool.query(`
        INSERT INTO zamjo_store_config (key, value)
        VALUES ('upi_webhook', '{"webhook_url":"https://zamjo-platform.onrender.com/api/payments/upi-webhook","secret":"ZAMJO_SEC_9841_UPI","upi_id":"zamjo@upi","merchant_name":"ZAMJO STORE","auto_verify":true,"apps":["Paytm","MobiKwik","PhonePe","GPay","BHIM"]}'::jsonb)
        ON CONFLICT (key) DO NOTHING
      `).catch(() => {});
    } catch (err) {
      console.error("ZAMJO bootstrap note:", err.message);
    }
  })();

  async function logAudit(actor, action, target, details) {
    await pool.query(
      "INSERT INTO zamjo_audit_logs (actor, action, target, details) VALUES ($1,$2,$3,$4::jsonb)",
      [actor || "Owner", action, target || "", JSON.stringify(details || {})]
    ).catch(() => {});
  }

  // No-cache middleware for all engine routes
  app.use(["/api/admin/v2", "/api/store/live-extras"], (req, res, next) => {
    res.set("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
    next();
  });

  // MASTER LIVE SYNC & REAL DATABASE METRICS (No fake numbers)
  app.get("/api/admin/v2/overview", async (req, res) => {
    try {
      const [prodsR, ordersR, usersR, salesR, schedR, ledgerR, expR, supR, whR, cfgR, auditR] = await Promise.all([
        pool.query("SELECT * FROM products ORDER BY id DESC").catch(() => ({ rows: [] })),
        pool.query("SELECT * FROM orders ORDER BY id DESC LIMIT 200").catch(() => ({ rows: [] })),
        pool.query("SELECT id, name, phone, email, created_at FROM users ORDER BY id DESC LIMIT 200").catch(() => ({ rows: [] })),
        pool.query("SELECT * FROM zamjo_sales ORDER BY id DESC").catch(() => ({ rows: [] })),
        pool.query("SELECT * FROM zamjo_scheduled_stock ORDER BY id DESC").catch(() => ({ rows: [] })),
        pool.query("SELECT * FROM zamjo_stock_ledger ORDER BY id DESC LIMIT 100").catch(() => ({ rows: [] })),
        pool.query("SELECT * FROM zamjo_expenses ORDER BY id DESC LIMIT 100").catch(() => ({ rows: [] })),
        pool.query("SELECT * FROM zamjo_suppliers ORDER BY id DESC").catch(() => ({ rows: [] })),
        pool.query("SELECT * FROM zamjo_webhook_logs ORDER BY id DESC LIMIT 50").catch(() => ({ rows: [] })),
        pool.query("SELECT key, value FROM zamjo_store_config").catch(() => ({ rows: [] })),
        pool.query("SELECT * FROM zamjo_audit_logs ORDER BY id DESC LIMIT 50").catch(() => ({ rows: [] }))
      ]);

      const products = prodsR.rows;
      const orders = ordersR.rows;
      const customers = usersR.rows;
      const expenses = expR.rows;
      const config = {};
      for (const r of cfgR.rows) config[r.key] = r.value;

      // Real financial & risk calculations
      const grossSales = orders.reduce((s, o) => s + Number(o.total_amount || o.amount || 0), 0);
      const totalExpenses = expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
      const lowStockProducts = products.filter(p => Number(p.stock || 0) > 0 && Number(p.stock || 0) <= Number(p.min_stock || 5));
      const outOfStockProducts = products.filter(p => Number(p.stock || 0) <= 0);
      const lossMakingProducts = products.filter(p => {
        const sp = Number(p.selling_price || p.base_cost || 0);
        const totalCost = Number(p.purchase_price || 0) + Number(p.packing_cost || 0) + Number(p.shipping_cost || 0) + Number(p.other_cost || 0);
        return totalCost > 0 && sp < totalCost;
      });

      // Build Loss Prevention Warnings
      const riskAlerts = [];
      for (const p of lossMakingProducts) {
        const sp = Number(p.selling_price || p.base_cost || 0);
        const tc = Number(p.purchase_price || 0) + Number(p.packing_cost || 0) + Number(p.shipping_cost || 0) + Number(p.other_cost || 0);
        riskAlerts.push({
          level: "HIGH",
          problem: "Selling price below total cost",
          target: p.title,
          impact: "₹" + (tc - sp).toFixed(2) + " loss per unit",
          reason: "Selling ₹" + sp + " vs Cost ₹" + tc,
          fix: "Increase selling price above ₹" + tc
        });
      }
      for (const p of lowStockProducts) {
        riskAlerts.push({
          level: "WARN",
          problem: "Stock running low",
          target: p.title,
          impact: "Only " + p.stock + " units left",
          reason: "Below minimum reorder level (" + (p.min_stock || 5) + ")",
          fix: "Schedule incoming restock batch"
        });
      }
      for (const s of supR.rows) {
        if (Number(s.last_price) > Number(s.prev_price) && Number(s.prev_price) > 0) {
          riskAlerts.push({
            level: "WARN",
            problem: "Supplier purchase cost increased",
            target: s.name,
            impact: "+₹" + (Number(s.last_price) - Number(s.prev_price)).toFixed(2),
            reason: "Supplier revised rate from ₹" + s.prev_price + " to ₹" + s.last_price,
            fix: "Review product selling margin"
          });
        }
      }

      res.json({
        ok: true,
        kpis: {
          totalOrders: orders.length,
          grossSales,
          totalExpenses,
          netProfit: grossSales - totalExpenses,
          totalProducts: products.length,
          lowStockCount: lowStockProducts.length,
          outOfStockCount: outOfStockProducts.length,
          totalCustomers: customers.length
        },
        products,
        orders,
        customers,
        sales: salesR.rows,
        scheduledStock: schedR.rows,
        stockLedger: ledgerR.rows,
        expenses,
        suppliers: supR.rows,
        webhookLogs: whR.rows,
        auditLogs: auditR.rows,
        riskAlerts,
        config
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // CREATE PRODUCT WITH FULL COST CALCULATOR, DESCRIPTION & UNLIMITED GALLERY PHOTOS
  app.post("/api/admin/v2/products", async (req, res) => {
    try {
      const b = req.body || {};
      const title = String(b.title || "").trim();
      const sellingPrice = Number(b.selling_price || b.base_cost || 0);
      const mrp = Number(b.mrp || sellingPrice);
      const purchasePrice = Number(b.purchase_price || 0);
      const packingCost = Number(b.packing_cost || 0);
      const shippingCost = Number(b.shipping_cost || 0);
      const otherCost = Number(b.other_cost || 0);
      const totalCost = purchasePrice + packingCost + shippingCost + otherCost;

      if (!title || sellingPrice <= 0) {
        return res.status(400).json({ error: "Product title aur valid selling price required hai" });
      }
      if (mrp > 0 && sellingPrice > mrp) {
        return res.status(400).json({ error: "Selling price MRP se zyada nahi ho sakta" });
      }
      if (totalCost > 0 && sellingPrice < totalCost && !b.override_loss) {
        return res.status(400).json({
          error: "LOSS WARNING: Selling Price (₹" + sellingPrice + ") Total Cost (₹" + totalCost + ") se kam hai! Override reason ke saath save karein."
        });
      }

      const gallery = Array.isArray(b.gallery_images) ? b.gallery_images : [];
      const mainImg = b.image_url || gallery[0] || null;
      const stock = Number(b.stock ?? 50);

      // Insert compatible with existing products schema
      const ins = await pool.query(`
        INSERT INTO products (title, sku, category_name, description, base_cost, mrp, stock, purchase_price, packing_cost, shipping_cost, other_cost, image_url, gallery_images, supplier_name, return_days, min_stock)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13::jsonb,$14,$15,$16)
        RETURNING *
      `, [
        title,
        b.sku || ("ZAM-" + Date.now().toString().slice(-6)),
        b.category_name || "General",
        b.description || "",
        sellingPrice,
        mrp,
        stock,
        purchasePrice,
        packingCost,
        shippingCost,
        otherCost,
        mainImg,
        JSON.stringify(gallery),
        b.supplier_name || "",
        Number(b.return_days ?? 7),
        Number(b.min_stock ?? 5)
      ]).catch(async () => {
        // Fallback if products uses selling_price column instead of base_cost
        return pool.query(`
          INSERT INTO products (title, sku, category_name, description, selling_price, mrp, stock, image_url)
          VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *
        `, [title, b.sku || ("ZAM-" + Date.now().toString().slice(-6)), b.category_name || "General", b.description || "", sellingPrice, mrp, stock, mainImg]);
      });

      const created = ins.rows[0];
      await pool.query(
        "INSERT INTO zamjo_stock_ledger (product_id, product_title, change_type, qty_delta, reason) VALUES ($1,$2,'INITIAL_STOCK',$3,'New product published')",
        [created.id, title, stock]
      ).catch(() => {});
      await logAudit("Owner", "ADD_PRODUCT", title, { sellingPrice, totalCost, photos: gallery.length });

      res.json({ ok: true, product: created });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // DELETE PRODUCT + AUDIT LOG
  app.delete("/api/admin/v2/products/:id", async (req, res) => {
    try {
      await pool.query("DELETE FROM products WHERE id = $1", [req.params.id]);
      await logAudit("Owner", "DELETE_PRODUCT", "Product #" + req.params.id, {});
      res.json({ ok: true });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // PURGE DEMO PRODUCTS
  app.post("/api/admin/v2/purge-demo", async (req, res) => {
    try {
      const r = await pool.query(`
        DELETE FROM products
        WHERE LOWER(title) LIKE '%demo%'
           OR LOWER(title) LIKE '%sample%'
           OR LOWER(title) LIKE '%test%'
           OR LOWER(COALESCE(sku,'')) LIKE 'demo%'
      `);
      await logAudit("Owner", "PURGE_DEMO_PRODUCTS", "Catalog", { deleted: r.rowCount || 0 });
      res.json({ ok: true, deleted: r.rowCount || 0 });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // STOCK ADJUSTMENT WITH IMMUTABLE LEDGER
  app.post("/api/admin/v2/stock/adjust", async (req, res) => {
    try {
      const { product_id, qty_delta, change_type, reason } = req.body || {};
      const delta = parseInt(qty_delta, 10) || 0;
      if (!product_id || !delta || !reason) {
        return res.status(400).json({ error: "Product, quantity aur reason mandatory hai" });
      }
      const pRes = await pool.query("UPDATE products SET stock = GREATEST(0, COALESCE(stock,0) + $1) WHERE id = $2 RETURNING *", [delta, product_id]);
      const p = pRes.rows[0];
      await pool.query(
        "INSERT INTO zamjo_stock_ledger (product_id, product_title, change_type, qty_delta, reason) VALUES ($1,$2,$3,$4,$5)",
        [product_id, p ? p.title : ("#" + product_id), change_type || "MANUAL_ADJUST", delta, reason]
      );
      await logAudit("Owner", "STOCK_ADJUST", p ? p.title : ("#" + product_id), { delta, reason });
      res.json({ ok: true, product: p });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // SCHEDULED FUTURE STOCK (Remains un-sellable until Admin verifies arrival)
  app.post("/api/admin/v2/scheduled-stock", async (req, res) => {
    try {
      const { product_id, product_title, incoming_qty, supplier_name, expected_at } = req.body || {};
      const r = await pool.query(
        "INSERT INTO zamjo_scheduled_stock (product_id, product_title, incoming_qty, supplier_name, expected_at, status) VALUES ($1,$2,$3,$4,$5,'scheduled') RETURNING *",
        [product_id || null, product_title || "Product", Number(incoming_qty) || 0, supplier_name || "", expected_at || new Date().toISOString()]
      );
      res.json({ ok: true, item: r.rows[0] });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/admin/v2/scheduled-stock/:id/verify", async (req, res) => {
    try {
      const sRes = await pool.query("UPDATE zamjo_scheduled_stock SET status = 'verified', verified_by = 'Owner' WHERE id = $1 AND status = 'scheduled' RETURNING *", [req.params.id]);
      const item = sRes.rows[0];
      if (!item) return res.status(400).json({ error: "Already verified or not found" });
      if (item.product_id) {
        await pool.query("UPDATE products SET stock = COALESCE(stock,0) + $1 WHERE id = $2", [item.incoming_qty, item.product_id]);
      }
      await pool.query(
        "INSERT INTO zamjo_stock_ledger (product_id, product_title, change_type, qty_delta, reason) VALUES ($1,$2,'RESTOCK_VERIFIED',$3,'Verified incoming scheduled stock')",
        [item.product_id, item.product_title, item.incoming_qty]
      );
      res.json({ ok: true, item });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // SALES CAMPAIGN SCHEDULER (Meesho / Shopsy style)
  app.post("/api/admin/v2/sales", async (req, res) => {
    try {
      const { title, campaign_type, discount_percent, sale_stock_limit, buyer_limit, end_at } = req.body || {};
      await pool.query("UPDATE zamjo_sales SET is_active = FALSE");
      const r = await pool.query(
        "INSERT INTO zamjo_sales (title, campaign_type, discount_percent, sale_stock_limit, buyer_limit, end_at, is_active) VALUES ($1,$2,$3,$4,$5,$6,TRUE) RETURNING *",
        [title || "ZAMJO Shopsy Loot Sale", campaign_type || "flash", Number(discount_percent) || 20, Number(sale_stock_limit) || 100, Number(buyer_limit) || 2, end_at || null]
      );
      await logAudit("Owner", "LAUNCH_SALE", title, { discount_percent });
      res.json({ ok: true, sale: r.rows[0] });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // SAVE ANY CONFIG (Theme, UPI Webhook API Settings, Super Coins, Shipping/Tax)
  app.put("/api/admin/v2/config/:key", async (req, res) => {
    try {
      const key = String(req.params.key || "").trim();
      const val = req.body || {};
      await pool.query(
        "INSERT INTO zamjo_store_config (key, value, updated_at) VALUES ($1, $2::jsonb, NOW()) ON CONFLICT (key) DO UPDATE SET value = $2::jsonb, updated_at = NOW()",
        [key, JSON.stringify(val)]
      );
      await logAudit("Owner", "UPDATE_CONFIG", key, val);
      res.json({ ok: true, key, value: val });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // TEST & LOG PAPA'S PHONE MACRODROID UPI WEBHOOK DIRECTLY FROM ADMIN PANEL
  app.post("/api/admin/v2/webhook/test", async (req, res) => {
    try {
      const { amount, utr, source, raw_text } = req.body || {};
      const r = await pool.query(
        "INSERT INTO zamjo_webhook_logs (source, amount, utr, raw_text, status) VALUES ($1,$2,$3,$4,'verified') RETURNING *",
        [source || "Papa Phone MacroDroid", Number(amount) || 399, utr || ("UTR" + Date.now().toString().slice(-8)), raw_text || "Received ₹" + (amount || 399) + " via UPI"]
      );
      res.json({ ok: true, log: r.rows[0] });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // EXPENSES & SUPPLIERS
  app.post("/api/admin/v2/expenses", async (req, res) => {
    try {
      const { category, amount, description, order_ref, payment_method } = req.body || {};
      const r = await pool.query(
        "INSERT INTO zamjo_expenses (category, amount, description, order_ref, payment_method) VALUES ($1,$2,$3,$4,$5) RETURNING *",
        [category || "Operations", Number(amount) || 0, description || "", order_ref || "", payment_method || "UPI"]
      );
      res.json({ ok: true, expense: r.rows[0] });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/admin/v2/suppliers", async (req, res) => {
    try {
      const { name, platform, contact, product_link, last_price, notes } = req.body || {};
      const r = await pool.query(
        "INSERT INTO zamjo_suppliers (name, platform, contact, product_link, last_price, prev_price, notes) VALUES ($1,$2,$3,$4,$5,$5,$6) RETURNING *",
        [name || "Supplier", platform || "Meesho / Local", contact || "", product_link || "", Number(last_price) || 0, notes || ""]
      );
      res.json({ ok: true, supplier: r.rows[0] });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // ORDER STATUS UPDATE
  app.put("/api/admin/v2/orders/:id/status", async (req, res) => {
    try {
      const { status, tracking_number } = req.body || {};
      await pool.query(
        "UPDATE orders SET status = COALESCE($1, status), tracking_number = COALESCE($2, tracking_number) WHERE id = $3",
        [status || null, tracking_number || null, req.params.id]
      ).catch(() => pool.query("UPDATE orders SET status = $1 WHERE id = $2", [status, req.params.id]));
      await logAudit("Owner", "ORDER_STATUS", "Order #" + req.params.id, { status, tracking_number });
      res.json({ ok: true });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // PUBLIC LIVE EXTRAS FOR CUSTOMER STOREFRONT
  app.get("/api/store/live-extras", async (req, res) => {
    try {
      const [sales, cfg, prods] = await Promise.all([
        pool.query("SELECT * FROM zamjo_sales WHERE is_active = TRUE ORDER BY id DESC LIMIT 1").catch(() => ({ rows: [] })),
        pool.query("SELECT key, value FROM zamjo_store_config").catch(() => ({ rows: [] })),
        pool.query("SELECT * FROM products ORDER BY id DESC").catch(() => ({ rows: [] }))
      ]);
      const config = {};
      for (const r of cfg.rows) config[r.key] = r.value;
      res.json({
        ok: true,
        activeSale: sales.rows[0] || null,
        theme: config.theme || null,
        upi: config.upi_webhook ? { upi_id: config.upi_webhook.upi_id, merchant_name: config.upi_webhook.merchant_name } : null,
        products: prods.rows
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
};
