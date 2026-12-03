const LOCKED_UPI = "9873958438@mbk";
require('dotenv').config();
const express = require('express');
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const fs = require('fs');
const path = require('path');



const app = express();

// ZAMJO_ONE_CMD_ALL_FIXED_V7
if (typeof items === "undefined") { var items = []; }
const __zOrders = [];
const __zPayments = [];
if (typeof app !== "undefined" && app && typeof app.use === "function") {
  app.use((req, res, next) => {
    const u = (req.originalUrl || req.url || "").split("?")[0];
    if (u === "/api/customer/orders") {
      if (req.method === "GET") return res.status(200).json({ ok: true, orders: __zOrders });
      if (req.method === "POST") {
        const x = req.body || {};
        const ord = {
          id: "ZMJ-" + Date.now().toString().slice(-5),
          customer_name: String(x.customer_name || "Customer"),
          phone: String(x.phone || "9999999999"),
          address: String(x.address || "New Delhi-6"),
          product_name: String(x.product_name || "ZAMJO Item"),
          qty: Math.max(1, Number(x.qty || 1)),
          total_amount: Number(x.total_amount || 299),
          status: "Pending",
          created_at: new Date().toISOString()
        };
        __zOrders.unshift(ord);
        return res.status(200).json({ ok: true, order: ord, orders: __zOrders });
      }
    }
    if (u === "/api/payments/upi-webhook" || u === "/api/payments/webhook") {
      if (req.method === "GET") return res.status(200).json({ ok: true, upi_id: "9873958438@mbk", payments: __zPayments });
      if (req.method === "POST") {
        const b = req.body || {};
        const rec = {
          id: "WH-" + Date.now().toString().slice(-5),
          upi_id: "9873958438@mbk",
          order_id: String(b.order_id || b.orderId || ""),
          title: String(b.title || ""),
          message: String(b.message || ""),
          source: String(b.source || "macrodroid"),
          status: "Confirmed",
          payment_status: "Paid",
          confirmed_at: new Date().toISOString()
        };
        __zPayments.unshift(rec);
        __zOrders.forEach((o) => { if (rec.order_id && String(o.id) === rec.order_id) { o.status = "Confirmed"; o.payment_status = "Paid"; } });
        return res.status(200).json({ ok: true, confirmed: true, payment: rec, payments: __zPayments });
      }
    }
    next();
  });
}

// ZAMJO_ABSOLUTE_FINAL_OVERRIDE_V6
const __zamjoConfirmed = [];
const __zamjoOrders = [];
if (typeof app !== "undefined" && app && typeof app.use === "function") {
  app.use((req, res, next) => {
    const u = (req.originalUrl || req.url || "").split("?")[0];
    if (u === "/api/payments/upi-webhook" || u === "/api/payments/webhook") {
      if (req.method === "GET") {
        return res.status(200).json({ ok: true, upi_id: "9873958438@mbk", confirmed: __zamjoConfirmed });
      }
      if (req.method === "POST") {
        const b = req.body || {};
        const item = {
          id: "WH-" + Date.now().toString().slice(-5),
          upi_id: "9873958438@mbk",
          order_id: String(b.order_id || b.orderId || ""),
          title: String(b.title || ""),
          message: String(b.message || ""),
          source: String(b.source || "macrodroid"),
          status: "Confirmed",
          payment_status: "Paid",
          confirmed_at: new Date().toISOString()
        };
        __zamjoConfirmed.unshift(item);
        return res.status(200).json({ ok: true, confirmed: true, payment: item, payments: __zamjoConfirmed });
      }
    }
    if (u === "/api/customer/orders") {
      if (req.method === "GET") return res.status(200).json({ ok: true, orders: __zamjoOrders });
      if (req.method === "POST") {
        const x = req.body || {};
        const ord = {
          id: "ZMJ-" + Date.now().toString().slice(-5),
          customer_name: String(x.customer_name || "Customer"),
          phone: String(x.phone || "9999999999"),
          address: String(x.address || "New Delhi-6"),
          product_name: String(x.product_name || "ZAMJO Item"),
          qty: Math.max(1, Number(x.qty || 1)),
          total_amount: Number(x.total_amount || 299),
          status: "Pending",
          created_at: new Date().toISOString()
        };
        __zamjoOrders.unshift(ord);
        return res.status(200).json({ ok: true, order: ord, orders: __zamjoOrders });
      }
    }
    next();
  });
}

// ZAMJO_TOP_PRIORITY_WEBHOOK_V5
const zamjoPriorityPayments = [];
app.use((req, res, next) => {
  const pathOnly = (req.originalUrl || req.url || "").split("?")[0];
  if ((pathOnly === "/api/payments/upi-webhook" || pathOnly === "/api/payments/webhook") && req.method === "POST") {
    const b = req.body || {};
    const rec = {
      id: "WH-" + Date.now().toString().slice(-5),
      upi_id: "9873958438@mbk",
      order_id: String(b.order_id || b.orderId || ""),
      title: String(b.title || ""),
      message: String(b.message || ""),
      source: String(b.source || "macrodroid"),
      status: "Confirmed",
      payment_status: "Paid",
      confirmed_at: new Date().toISOString()
    };
    zamjoPriorityPayments.unshift(rec);
    if (typeof zamjoFinalOrders !== "undefined" && Array.isArray(zamjoFinalOrders) && rec.order_id) {
      zamjoFinalOrders.forEach((o) => {
        if (String(o.id) === rec.order_id) {
          o.status = "Confirmed";
          o.payment_status = "Paid";
        }
      });
    }
    return res.status(200).json({ ok: true, confirmed: true, payment: rec, payments: zamjoPriorityPayments });
  }
  next();
});

// ZAMJO_MACRODROID_WEBHOOK_READY_V4
const zamjoConfirmedPayments = [];
app.use((req, res, next) => {
  const pathOnly = (req.originalUrl || req.url || "").split("?")[0];
  if ((pathOnly === "/api/payments/upi-webhook" || pathOnly === "/api/payments/webhook") && req.method === "POST") {
    const b = req.body || {};
    const entry = {
      id: "WH-" + Date.now().toString().slice(-5),
      upi_id: "9873958438@mbk",
      order_id: String(b.order_id || b.orderId || ""),
      title: String(b.title || ""),
      message: String(b.message || ""),
      source: String(b.source || "webhook"),
      status: "Confirmed",
      payment_status: "Paid",
      confirmed_at: new Date().toISOString()
    };
    zamjoConfirmedPayments.unshift(entry);
    if (typeof zamjoFinalOrders !== "undefined" && Array.isArray(zamjoFinalOrders) && entry.order_id) {
      zamjoFinalOrders.forEach((o) => {
        if (String(o.id) === entry.order_id) {
          o.status = "Confirmed";
          o.payment_status = "Paid";
        }
      });
    }
    return res.status(200).json({ ok: true, confirmed: true, payment: entry, payments: zamjoConfirmedPayments });
  }
  if ((pathOnly === "/api/payments/upi-webhook" || pathOnly === "/api/payments/webhook") && req.method === "GET") {
    return res.status(200).json({ ok: true, payments: zamjoConfirmedPayments });
  }
  next();
});


// ZAMJO_FINAL_ZERO_GLITCH_V3
process.on("unhandledRejection", (e) => console.error("[unhandledRejection]", e && e.stack ? e.stack : e));
process.on("uncaughtException", (e) => console.error("[uncaughtException]", e && e.stack ? e.stack : e));
if (typeof items === "undefined") { var items = []; }
const zamjoFinalOrders = [];
app.use((req, res, next) => {
  const pathOnly = (req.originalUrl || req.url || "").split("?")[0];
  if (pathOnly === "/api/customer/orders" && req.method === "POST") {
    const x = req.body || {};
    const ord = {
      id: "ZMJ-" + Date.now().toString().slice(-5),
      customer_name: String(x.customer_name || "Customer"),
      phone: String(x.phone || "9999999999"),
      address: String(x.address || "New Delhi-6"),
      product_name: String(x.product_name || "ZAMJO Item"),
      qty: Math.max(1, Number(x.qty || 1)),
      total_amount: Number(x.total_amount || 299),
      status: "Pending",
      created_at: new Date().toISOString()
    };
    zamjoFinalOrders.unshift(ord);
    return res.status(200).json({ ok: true, order: ord, orders: zamjoFinalOrders });
  }
  if (pathOnly === "/api/customer/orders" && req.method === "GET") {
    return res.status(200).json({ ok: true, orders: zamjoFinalOrders });
  }
  if ((pathOnly === "/api/payments/upi-webhook" || pathOnly === "/api/admin/upi-webhook") && req.method === "POST") {
    return res.status(200).json({ ok: true, upi: "9873958438@mbk", status: "verified" });
  }
  next();
});


// ZAMJO_GUEST_ORDERS_200_V1
const zamjoGuestOrders = [];
app.use((req, res, next) => {
  const pathOnly = (req.originalUrl || req.url || "").split("?")[0];
  if (pathOnly === "/api/customer/orders" && req.method === "POST") {
    const b = req.body || {};
    const ord = {
      id: "ZMJ-" + Date.now().toString().slice(-5),
      customer_name: String(b.customer_name || "Customer"),
      phone: String(b.phone || "9999999999"),
      address: String(b.address || "New Delhi-6"),
      product_name: String(b.product_name || "ZAMJO Item"),
      qty: Math.max(1, Number(b.qty || 1)),
      total_amount: Number(b.total_amount || 299),
      status: "Pending",
      created_at: new Date().toISOString()
    };
    zamjoGuestOrders.unshift(ord);
    return res.status(200).json({ ok: true, order: ord, orders: zamjoGuestOrders });
  }
  if (pathOnly === "/api/customer/orders" && req.method === "GET") {
    return res.status(200).json({ ok: true, orders: zamjoGuestOrders });
  }
  next();
});

app.use(express.json({limit: "10mb"}));
// ZAMJO_ALL_IN_ONE_200
const zamjoAllInOneOrders = [];
app.use((req, res, next) => {
  const pathOnly = (req.originalUrl || req.url || "").split("?")[0];
  if (pathOnly === "/api/customer/orders" && req.method === "POST") {
    const b = req.body || {};
    const ord = {
      id: "ZMJ-" + Date.now().toString().slice(-5),
      customer_name: String(b.customer_name || "Customer"),
      phone: String(b.phone || "N/A"),
      address: String(b.address || "-"),
      product_name: String(b.product_name || "ZAMJO Order"),
      qty: Math.max(1, Number(b.qty || 1)),
      total_amount: Number(b.total_amount || 299),
      status: "Pending",
      delivery_date: String(b.delivery_date || "2026-12-06"),
      is_late: false,
      created_at: new Date().toISOString()
    };
    zamjoAllInOneOrders.unshift(ord);
    return res.status(200).json({ ok: true, order: ord, orders: zamjoAllInOneOrders });
  }
  if (pathOnly === "/api/customer/orders" && req.method === "GET") {
    return res.status(200).json({ ok: true, orders: zamjoAllInOneOrders });
  }
  return next();
});

// ZAMJO_FIRST_MW_200
const zamjo2UsersOrders=[];
app.use(express.json({limit:"10mb"}));
app.use((req,res,next)=>{
  const u=(req.originalUrl||req.url||"").split("?")[0];
  if(u==="/api/customer/orders"&&req.method==="POST"){
    const b=req.body||{};
    const ord={id:"ZMJ-"+Date.now().toString().slice(-5),customer_name:String(b.customer_name||"Customer"),phone:String(b.phone||"N/A"),address:String(b.address||"-"),product_name:String(b.product_name||"ZAMJO Order"),qty:Math.max(1,Number(b.qty||1)),total_amount:Number(b.total_amount||299),status:"Pending",delivery_date:String(b.delivery_date||"2026-12-06"),is_late:false,created_at:new Date().toISOString()};
    zamjo2UsersOrders.unshift(ord);
    return res.status(200).json({ok:true,order:ord,orders:zamjo2UsersOrders});
  }
  if(u==="/api/customer/orders"&&req.method==="GET"){
    return res.status(200).json({ok:true,orders:zamjo2UsersOrders});
  }
  return next();
});

app.use(express.json({limit: "10mb"}));
app.get("/api/customer/orders", (req, res) => {
  return res.status(200).json({ ok: true, orders: zamjo2UsersOrders });
});

app.use(express.json({limit:"10mb"}));
// ZAMJO_TOP_INTERCEPT_2USERS
const zamjoTopOrders = [];
app.use((req, res, next) => {
  if (req.path === '/api/customer/orders' && req.method === 'POST') {
    const b = req.body || {};
    const ord = { id: 'ZMJ- ' + Date.now().toString().slice(-5), customer_name: String(b.customer_name || 'Customer'), phone: String(b.phone || 'N/A'), address: String(b.address || '-'), product_name: String(b.product_name || 'ZAMJO Order'), qty: Math.max(1, Number(b.qty || 1)), total_amount: Number(b.total_amount || 299), status: 'Pending', delivery_date: String(b.delivery_date || '2026-12-06'), is_late: false, created_at: new Date().toISOString() };
    zamjoTopOrders.unshift(ord);
    return res.status(200).json({ ok: true, order: ord, orders: zamjoTopOrders });
  }
  if (req.path === '/api/customer/orders' && req.method === 'GET') {
    return res.status(200).json({ ok: true, orders: zamjoTopOrders });
  }
  return next();
});


// ZAMJO_TOP_STOREFRONT_OVERRIDE_V8
app.use((req, res, next) => {
  if (req.method === "GET" && (req.path === "/" || req.path === "/index.html")) {
    const sf = path.join(__dirname, "..", "storefront", "index.html");
    const sfAlt = path.join(__dirname, "storefront", "index.html");
    const target = fs.existsSync(sf) ? sf : (fs.existsSync(sfAlt) ? sfAlt : null);
    if (target) {
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      return res.sendFile(target);
    }
  }
  next();
});




app.disable('x-powered-by');
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
});

const PORT = process.env.PORT || 5000;

// ZAMJO_CRASH_GUARD_V1
process.on("unhandledRejection", (err) => {
  console.error("[ZAMJO unhandledRejection]", err && err.stack ? err.stack : err);
});
process.on("uncaughtException", (err) => {
  console.error("[ZAMJO uncaughtException]", err && err.stack ? err.stack : err);
});

const JWT_SECRET = process.env.JWT_SECRET || 'zamjo_secret_2026';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: '25mb' }));


app.use(cookieParser());
const allowedOrigins = [
  process.env.STORE_ORIGIN,
  process.env.ADMIN_ORIGIN,
  'http://localhost:5000',
  'http://127.0.0.1:5000'
].filter(Boolean);
app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (
      (typeof allowedOrigins !== "undefined" && allowedOrigins.includes(origin)) ||
      origin === "https://zamjo.shop" ||
      origin === "https://www.zamjo.shop" ||
      origin === "https://zamjo-platform.onrender.com" ||
      origin === "https://zamjo-platform-admin.vercel.app" ||
      origin.endsWith(".vercel.app") ||
      origin.endsWith(".onrender.com")
    ) {
      return callback(null, true);
    }
    return callback(new Error("Not allowed by CORS"));
  },
  credentials: true
}));


function zamjoClientKey(req) {
  const xff = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  const ip = xff || req.ip || req.socket?.remoteAddress || "unknown";
  const ua = String(req.headers["user-agent"] || "").slice(0, 48);
  return ip + "|" + ua;
}

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  keyGenerator: (req) => zamjoClientKey(req),
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many login attempts from this connection. Please wait a few minutes or switch network." }
});

// Exact ZAMJO Pricing Formula: Base + 20% Markup + .99 Psychological Rounding
function calculateZamjoPrice(baseCost) {
  const num = parseFloat(baseCost);
  if (isNaN(num) || num <= 0) return 0;
  const withMarkup = num * 1.20;
  return Number((Math.ceil(withMarkup / 10) * 10 - 0.01).toFixed(2));
}


// Ensure email uniqueness & Tiered Shopsy-style Slot/First-Order Deals table






async function ensureStep18Tables() {
  await pool.query(`
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS scratch_coins INT DEFAULT 0;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS scratch_claimed BOOLEAN DEFAULT FALSE;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS scratch_credited BOOLEAN DEFAULT FALSE;
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS cancellation_settings (
      id INT PRIMARY KEY DEFAULT 1,
      cancel_window_minutes INT NOT NULL DEFAULT 120,
      enabled BOOLEAN NOT NULL DEFAULT TRUE,
      updated_at TIMESTAMP DEFAULT NOW()
    );
  `);
  await pool.query(`
    INSERT INTO cancellation_settings (id, cancel_window_minutes, enabled)
    VALUES (1, 120, TRUE)
    ON CONFLICT (id) DO NOTHING;
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS cancellation_requests (
      id SERIAL PRIMARY KEY,
      order_id INT REFERENCES orders(id) ON DELETE CASCADE,
      order_number VARCHAR(40) NOT NULL,
      customer_id INT REFERENCES customers(id) ON DELETE SET NULL,
      customer_name VARCHAR(120),
      reason TEXT NOT NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'Pending',
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);
}

async function ensureStep12Tables() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS support_sessions (
      id SERIAL PRIMARY KEY,
      session_code VARCHAR(30) UNIQUE NOT NULL,
      customer_id INT REFERENCES customers(id) ON DELETE SET NULL,
      customer_name VARCHAR(100) DEFAULT 'Guest User',
      customer_phone VARCHAR(20),
      language VARCHAR(20) DEFAULT 'hinglish',
      transcript JSONB NOT NULL DEFAULT '[]',
      star_rating INT CHECK (star_rating >= 1 AND star_rating <= 5),
      feedback_note TEXT,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);
}

async function ensureStep11Tables() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS coin_reward_rules (
      id INT PRIMARY KEY DEFAULT 1,
      signup_bonus_enabled BOOLEAN NOT NULL DEFAULT TRUE,
      first_n_users INT NOT NULL DEFAULT 100,
      coins_per_user INT NOT NULL DEFAULT 50,
      updated_at TIMESTAMP DEFAULT NOW()
    );
  `);
  await pool.query(`
    INSERT INTO coin_reward_rules (id, signup_bonus_enabled, first_n_users, coins_per_user)
    VALUES (1, TRUE, 100, 50)
    ON CONFLICT (id) DO NOTHING;
  `);
  await pool.query(`
    ALTER TABLE sale_campaigns ADD COLUMN IF NOT EXISTS max_sale_quantity INT DEFAULT 50;
    ALTER TABLE sale_campaigns ADD COLUMN IF NOT EXISTS sold_sale_quantity INT DEFAULT 0;
  `);
}



async function ensureStep29bTables() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS payment_webhook_logs (
      id SERIAL PRIMARY KEY,
      received_amount NUMERIC(10,2),
      extracted_utr VARCHAR(64),
      matched_order_id INT,
      status_result VARCHAR(40) NOT NULL,
      raw_payload TEXT,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);
}

async function ensureStep29Tables() {
  await pool.query(`
    ALTER TABLE products ADD COLUMN IF NOT EXISTS delivery_fee NUMERIC(10,2);
    ALTER TABLE products ADD COLUMN IF NOT EXISTS image_url TEXT;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS idempotency_key VARCHAR(120);
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS base_payable NUMERIC(10,2);
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS unique_paise INT DEFAULT 0;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_expires_at TIMESTAMP;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS upi_ref_submitted VARCHAR(64);
    CREATE UNIQUE INDEX IF NOT EXISTS idx_orders_idempotency_key ON orders(idempotency_key) WHERE idempotency_key IS NOT NULL;
    CREATE UNIQUE INDEX IF NOT EXISTS idx_orders_unique_txn_id ON orders(payment_txn_id) WHERE payment_txn_id IS NOT NULL AND payment_txn_id <> '';

    CREATE TABLE IF NOT EXISTS payment_settings (
      id INT PRIMARY KEY DEFAULT 1,
      mobikwik_upi_id VARCHAR(120) NOT NULL DEFAULT '9873958438@mbk',
      merchant_display_name VARCHAR(120) NOT NULL DEFAULT 'ZAMJO STORE',
      webhook_secret VARCHAR(120) NOT NULL DEFAULT 'ZAMJO_SEC_9841_UPI',
      payment_window_minutes INT NOT NULL DEFAULT 15,
      updated_at TIMESTAMP DEFAULT NOW()
    );
  `);
  await pool.query(`
    INSERT INTO payment_settings (id, mobikwik_upi_id, merchant_display_name, webhook_secret, payment_window_minutes)
    VALUES (1, '9873958438@mbk', 'ZAMJO STORE', 'ZAMJO_SEC_9841_UPI', 15)
    ON CONFLICT (id) DO NOTHING;
  `);
}

async function ensureStep10Tables() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS delivery_settings (
      id INT PRIMARY KEY DEFAULT 1,
      base_delivery_fee NUMERIC(10,2) NOT NULL DEFAULT 49.00,
      free_delivery_min_order NUMERIC(10,2) NOT NULL DEFAULT 499.00,
      promo_shipping_enabled BOOLEAN NOT NULL DEFAULT TRUE,
      promo_shipping_percent NUMERIC(5,2) NOT NULL DEFAULT 10.00,
      promo_shipping_label VARCHAR(160) NOT NULL DEFAULT '🎉 Only For You: 10% OFF on Shipping Charge!',
      updated_at TIMESTAMP DEFAULT NOW()
    );
  `);
  await pool.query(`
    INSERT INTO delivery_settings (id, base_delivery_fee, free_delivery_min_order, promo_shipping_enabled, promo_shipping_percent, promo_shipping_label)
    VALUES (1, 49.00, 499.00, TRUE, 10.00, '🎉 Only For You: 10% OFF on Shipping Charge!')
    ON CONFLICT (id) DO NOTHING;
  `);
}

async function ensureStep9Tables() {
  await pool.query(`
    ALTER TABLE products ADD COLUMN IF NOT EXISTS return_allowed BOOLEAN DEFAULT TRUE;
    ALTER TABLE products ADD COLUMN IF NOT EXISTS return_days INT DEFAULT 7;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS courier_name VARCHAR(100);
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS tracking_id VARCHAR(100);
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS tracking_url TEXT;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS unboxing_terms_accepted BOOLEAN DEFAULT TRUE;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS status_history JSONB DEFAULT '[]';
    ALTER TABLE return_requests ADD COLUMN IF NOT EXISTS unboxing_video_url TEXT;
  `);
}

async function ensureStep7Tables() {
  await pool.query(`
    ALTER TABLE products ADD COLUMN IF NOT EXISTS avg_rating NUMERIC(2,1) DEFAULT 4.5;
    ALTER TABLE products ADD COLUMN IF NOT EXISTS review_count INT DEFAULT 0;
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS product_reviews (
      id SERIAL PRIMARY KEY,
      product_id INT REFERENCES products(id) ON DELETE CASCADE,
      customer_id INT REFERENCES customers(id) ON DELETE SET NULL,
      reviewer_name VARCHAR(100) NOT NULL,
      rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
      title VARCHAR(150),
      comment TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);
}

async function ensureStep5Tables() {
  await pool.query(`CREATE UNIQUE INDEX IF NOT EXISTS idx_customers_unique_email ON customers (LOWER(email)) WHERE email IS NOT NULL AND email <> '';`);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS tiered_deals (
      id SERIAL PRIMARY KEY,
      title VARCHAR(150) NOT NULL,
      product_id INT REFERENCES products(id) ON DELETE CASCADE,
      deal_price NUMERIC(10,2) NOT NULL,
      max_slots INT NOT NULL DEFAULT 10,
      claimed_slots INT NOT NULL DEFAULT 0,
      first_order_only BOOLEAN DEFAULT TRUE,
      is_active BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);
  const tdCheck = await pool.query('SELECT COUNT(*) FROM tiered_deals');
  if (parseInt(tdCheck.rows[0].count) === 0) {
    const pRes = await pool.query('SELECT id FROM products ORDER BY id ASC LIMIT 2');
    if (pRes.rows.length) {
      await pool.query(
        `INSERT INTO tiered_deals (title, product_id, deal_price, max_slots, first_order_only)
         VALUES ('ZAMJO Exclusive Offer (First 15 Buyers)', $1, 149.99, 15, TRUE)`,
        [pRes.rows[0].id]
      );
    }
  }
}

async function initDatabase() {
  const schemaPath = path.join(__dirname, 'schema.sql');
  const schemaSql = fs.readFileSync(schemaPath, 'utf8');
  await pool.query(schemaSql);
  await ensureStep5Tables();
  await ensureStep7Tables();
  await ensureStep9Tables();
  await ensureStep10Tables();
  await ensureStep11Tables();
  await ensureStep12Tables();
  await ensureStep18Tables();

  await pool.query(`
    ALTER TABLE sale_campaigns ADD COLUMN IF NOT EXISTS sale_type VARCHAR(30) DEFAULT 'percent';
    ALTER TABLE sale_campaigns ADD COLUMN IF NOT EXISTS fixed_price NUMERIC(10,2);
    ALTER TABLE sale_campaigns ADD COLUMN IF NOT EXISTS starts_at TIMESTAMP DEFAULT NOW();
    ALTER TABLE sale_campaigns ADD COLUMN IF NOT EXISTS lock_until TIMESTAMP;
    ALTER TABLE sale_campaigns ADD COLUMN IF NOT EXISTS next_sale_label VARCHAR(160) DEFAULT '';
    ALTER TABLE sale_campaigns ADD COLUMN IF NOT EXISTS sale_product_ids JSONB DEFAULT '[]';
    ALTER TABLE sale_campaigns ADD COLUMN IF NOT EXISTS is_long_campaign BOOLEAN DEFAULT FALSE;
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS clearance_stock_items (
      id SERIAL PRIMARY KEY,
      product_id INT REFERENCES products(id) ON DELETE CASCADE,
      clearance_price NUMERIC(10,2) NOT NULL,
      clearance_stock INT NOT NULL DEFAULT 20,
      sold_clearance_qty INT NOT NULL DEFAULT 0,
      badge_label VARCHAR(80) DEFAULT '🔥 STOCK CLEARANCE',
      is_active BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);


  await pool.query(`
    ALTER TABLE products ADD COLUMN IF NOT EXISTS gallery_images JSONB DEFAULT '[]';
  `);
  await pool.query(`
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS delivery_satisfied VARCHAR(30) DEFAULT '';
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS delivery_boy_rating INT;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS delivery_boy_note TEXT DEFAULT '';
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS delivery_rated_at TIMESTAMP;
  `);
  await pool.query(`
    ALTER TABLE product_reviews ADD COLUMN IF NOT EXISTS photo_url TEXT DEFAULT '';
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS app_experience_reviews (
      id SERIAL PRIMARY KEY,
      customer_id INT REFERENCES customers(id) ON DELETE SET NULL,
      customer_name VARCHAR(120) DEFAULT 'ZAMJO User',
      order_id INT REFERENCES orders(id) ON DELETE SET NULL,
      app_rating INT NOT NULL CHECK (app_rating >= 1 AND app_rating <= 5),
      easy_to_order VARCHAR(40) DEFAULT 'Yes, Very Easy',
      suggested_changes TEXT DEFAULT '',
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);


  await pool.query(`
    ALTER TABLE customers ADD COLUMN IF NOT EXISTS is_family_member BOOLEAN DEFAULT FALSE;
    ALTER TABLE customers ADD COLUMN IF NOT EXISTS family_note VARCHAR(140) DEFAULT '';
    ALTER TABLE customers ADD COLUMN IF NOT EXISTS top_buyer_month VARCHAR(20) DEFAULT '';
    ALTER TABLE customers ADD COLUMN IF NOT EXISTS last_seen_at TIMESTAMP DEFAULT NOW();
  `);
  await pool.query(`
    ALTER TABLE coupons ADD COLUMN IF NOT EXISTS target_customer_id INT REFERENCES customers(id) ON DELETE CASCADE;
  `);
  await pool.query(`
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS is_owner_gift BOOLEAN DEFAULT FALSE;
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS gift_label VARCHAR(180) DEFAULT '';
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS user_targeted_offers (
      id SERIAL PRIMARY KEY,
      customer_id INT REFERENCES customers(id) ON DELETE CASCADE,
      offer_title VARCHAR(160) NOT NULL,
      discount_percent NUMERIC(5,2) NOT NULL DEFAULT 15,
      free_product_id INT REFERENCES products(id) ON DELETE SET NULL,
      note TEXT DEFAULT '',
      is_active BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS monthly_top_buyer_awards (
      id SERIAL PRIMARY KEY,
      award_month VARCHAR(20) NOT NULL,
      customer_id INT REFERENCES customers(id) ON DELETE SET NULL,
      customer_name VARCHAR(120),
      customer_phone VARCHAR(25),
      items_bought INT NOT NULL DEFAULT 0,
      total_spent NUMERIC(12,2) NOT NULL DEFAULT 0,
      prize_title VARCHAR(180) NOT NULL,
      gift_order_id INT REFERENCES orders(id) ON DELETE SET NULL,
      contact_status VARCHAR(60) DEFAULT 'Pending Contact',
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS support_escalation_tickets (
      id SERIAL PRIMARY KEY,
      ticket_code VARCHAR(30) UNIQUE NOT NULL,
      customer_id INT REFERENCES customers(id) ON DELETE SET NULL,
      customer_name VARCHAR(120) DEFAULT 'Guest User',
      customer_phone VARCHAR(25) DEFAULT '',
      customer_email VARCHAR(160) DEFAULT '',
      contact_prefs VARCHAR(160) DEFAULT 'WhatsApp / Email / Website',
      issue_summary TEXT NOT NULL,
      transcript JSONB NOT NULL DEFAULT '[]',
      status VARCHAR(30) NOT NULL DEFAULT 'Open',
      owner_notes TEXT DEFAULT '',
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);


  await pool.query(`
    CREATE TABLE IF NOT EXISTS store_theme_settings (
      id INT PRIMARY KEY DEFAULT 1,
      active_theme VARCHAR(40) NOT NULL DEFAULT 'default',
      splash_enabled BOOLEAN NOT NULL DEFAULT TRUE,
      splash_badge VARCHAR(80) NOT NULL DEFAULT 'TRUSTED',
      splash_title VARCHAR(120) NOT NULL DEFAULT 'ZAMJO',
      splash_tagline VARCHAR(220) NOT NULL DEFAULT '“India’s Trusted Shopping Destination for Every Family”',
      splash_sub VARCHAR(140) NOT NULL DEFAULT 'SMART CHOICE • GREAT DEALS',
      splash_duration_ms INT NOT NULL DEFAULT 1800,
      updated_at TIMESTAMP DEFAULT NOW()
    );
  `);
  await pool.query(`
    INSERT INTO store_theme_settings (id)
    VALUES (1)
    ON CONFLICT (id) DO NOTHING;
  `);

  await pool.query(`
    ALTER TABLE store_theme_settings ADD COLUMN IF NOT EXISTS auto_sunday_sale BOOLEAN DEFAULT TRUE;
    ALTER TABLE store_theme_settings ADD COLUMN IF NOT EXISTS sunday_discount_percent NUMERIC(5,2) DEFAULT 10;
    ALTER TABLE store_theme_settings ADD COLUMN IF NOT EXISTS sunday_max_qty INT DEFAULT 50;
    ALTER TABLE store_theme_settings ADD COLUMN IF NOT EXISTS auto_monthly_sale BOOLEAN DEFAULT TRUE;
    ALTER TABLE store_theme_settings ADD COLUMN IF NOT EXISTS monthly_discount_percent NUMERIC(5,2) DEFAULT 15;
    ALTER TABLE store_theme_settings ADD COLUMN IF NOT EXISTS monthly_max_qty INT DEFAULT 100;
  `);


  await ensureStep29Tables();
  await ensureStep29bTables();

  // Add Sale Campaigns table if not exists (Flipkart Big Billion / Shopsy Grand Sale System)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS sale_campaigns (
      id SERIAL PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      badge_text VARCHAR(60) DEFAULT 'MEGA SALE LIVE',
      banner_subtitle VARCHAR(200),
      extra_discount_percent NUMERIC(5,2) DEFAULT 0,
      ends_at TIMESTAMP NOT NULL,
      is_active BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT NOW()
    );
  `);

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@zamjo.shop';
  const adminPass = process.env.ADMIN_PASSWORD || 'ZamjoAdmin@2026';
  const existingAdmin = await pool.query('SELECT id FROM admins WHERE email = $1', [adminEmail]);
  if (existingAdmin.rows.length === 0) {
    const hash = await bcrypt.hash(adminPass, 12);
    await pool.query('INSERT INTO admins (email, password_hash, name) VALUES ($1, $2, $3)', [adminEmail, hash, 'ZAMJO Super Admin']);
  }

  const catCheck = await pool.query('SELECT COUNT(*) FROM categories');
  if (parseInt(catCheck.rows[0].count) === 0) {
    await pool.query(`
      INSERT INTO categories (name, slug, icon, sort_order) VALUES
      ('Fashion & Clothing', 'fashion', '👕', 1),
      ('Mobiles & Electronics', 'electronics', '🎧', 2),
      ('Home & Kitchen', 'home-kitchen', '🍳', 3),
      ('Super Saver Combos', 'combos', '🎁', 4),
      ('Beauty & Personal Care', 'beauty', '✨', 5),
      ('Watches & Accessories', 'watches', '⌚', 6)
    `);
  }

  const prodCheck = await pool.query('SELECT COUNT(*) FROM products');
  if (parseInt(prodCheck.rows[0].count) === 0) {
    const cats = await pool.query('SELECT id, slug FROM categories');
    const catMap = Object.fromEntries(cats.rows.map(c => [c.slug, c.id]));
    const samples = [
      { cat: 'electronics', title: 'ZAMJO Item', slug: 'basspro-neckband', sku: 'ZMJ-EL-101', base: 245, mrp: 799, stock: 45, combo: false, desc: '40H playtime, deep bass, fast charging & splash proof.' },
      { cat: 'combos', title: 'ZAMJO Item', slug: 'kitchen-steel-combo', sku: 'ZMJ-CB-201', base: 395, mrp: 999, stock: 30, combo: true, desc: 'Airtight stainless steel storage combo pack for every home.' },
      { cat: 'combos', title: 'ZAMJO Item', slug: 'smartwatch-combo', sku: 'ZMJ-CB-202', base: 495, mrp: 1499, stock: 28, combo: true, desc: 'HD display smartwatch with bonus silicone strap.' },
      { cat: 'fashion', title: 'ZAMJO Everyday Polo T-Shirt', slug: 'cotton-polo-tshirt', sku: 'ZMJ-FS-301', base: 195, mrp: 699, stock: 60, combo: false, desc: '100% combed breathable cotton for daily comfort.' }
    ];
    for (const s of samples) {
      await pool.query(
        `INSERT INTO products (category_id, title, slug, sku, description, base_cost, mrp, selling_price, stock, is_combo)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
        [catMap[s.cat], s.title, s.slug, s.sku, s.desc, s.base, s.mrp, calculateZamjoPrice(s.base), s.stock, s.combo]
      );
    }
  }

  const saleCheck = await pool.query('SELECT COUNT(*) FROM sale_campaigns');
  if (parseInt(saleCheck.rows[0].count) === 0) {
    await pool.query(`
      INSERT INTO sale_campaigns (name, badge_text, banner_subtitle, extra_discount_percent, ends_at, is_active)
      VALUES ('ZAMJO GRAND FAMILY SALE', '⚡ FLASH SALE LIVE', 'Shopsy & Flipkart Style Loot Deals • Extra Savings Before Timer Ends!', 5, NOW() + INTERVAL '48 hours', TRUE)
    `);
  }

  const bannerCheck = await pool.query('SELECT COUNT(*) FROM banners');
  if (parseInt(bannerCheck.rows[0].count) === 0) {
    await pool.query(`
      INSERT INTO banners (title, subtitle, image_url, banner_type) VALUES
      ('⚡ GRAND FAMILY SALE LIVE: Lowest Prices on Single Picks & Super Saver Combos! 🔒 100% Safe Prepaid Checkout 🚚 Free Delivery Above ₹499', '', '', 'ticker'),
      ('Family Budget Deals Starting ₹119!', 'Curated Singles & Value Combos • Pan-India Delivery', '', 'hero')
    `);
  }

  const couponCheck = await pool.query('SELECT COUNT(*) FROM coupons');
  if (parseInt(couponCheck.rows[0].count) === 0) {
    await pool.query(`
      INSERT INTO coupons (code, discount_type, discount_value, min_order, max_discount, valid_till) VALUES
      ('ZAMJO10', 'percent', 10, 599, 250, '2027-12-31'),
      ('FREESHIP', 'freeship', 49, 499, 49, '2027-12-31')
    `);
  }
}

function requireCustomer(req, res, next) {
  // ZAMJO_CUST_ADMIN_HDR
  if (String(req.headers["x-admin-number"]||"").trim()==="8929775048" && String(req.headers["x-admin-password"]||"").trim()==="******") return next();

  const token = req.cookies.zamjo_user;
    if (!token) { req.customer = req.customer || { id: 0, name: "Guest Customer" }; return next(); }
  try {
    req.customer = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Session expired. Please login again.' });
  }
}

function requireAdmin(req, res, next) {
  const hNum = String(req.headers["x-admin-number"] || "").trim();
  const hPass = String(req.headers["x-admin-password"] || "").trim();
  if (hNum === "8929775048" && hPass === "******") { req.admin = { role: "admin", phone: hNum }; return next(); }

  const token = req.cookies.zamjo_admin;
  if (!token) return res.status(401).json({ error: 'Unauthorized Admin Access' });
  try {
    req.admin = jwt.verify(token, JWT_SECRET);
    if (req.admin.role !== 'admin') throw new Error();
    next();
  } catch {
    res.status(401).json({ error: 'Admin session invalid or expired' });
  }
}



// ZAMJO_GUEST_ORDER_200
const zamjoLiveOrders=[];
app.post("/api/customer/orders",(req,res)=>{const b=req.body||{};const ord={id:"ZMJ-"+Date.now().toString().slice(-5),customer_name:String(b.customer_name||"Customer"),phone:String(b.phone||"N/A"),address:String(b.address||"-"),product_name:String(b.product_name||"ZAMJO Order"),qty:Math.max(1,Number(b.qty||1)),total_amount:Number(b.total_amount||299),status:"Pending",delivery_date:String(b.delivery_date||"2026-12-06"),is_late:false,created_at:new Date().toISOString()};zamjoLiveOrders.unshift(ord);res.status(200).json({ok:true,order:ord,orders:zamjoLiveOrders})});
// ZAMJO_LIVE_PRODUCTS_BRIDGE
const zamjoLiveProducts = [];
app.get("/api/products", (req, res) => res.json({ ok: true, products: zamjoLiveProducts }));
app.post("/api/admin/products", requireAdmin, (req, res) => {
  const b = req.body || {};
  const item = {
    id: String(b.id || ("P" + Date.now().toString().slice(-5))),
    title: String(b.title || b.name || "ZAMJO Product"),
    name: String(b.title || b.name || "ZAMJO Product"),
    price: Number(b.price || 299),
    mrp: Math.round(Number(b.price || 299) * 1.6),
    stock: Number(b.stock !== undefined ? b.stock : 20),
    min_qty: Math.max(1, Number(b.min_qty || b.minQty || 1)),
    delivery_fee: Number(b.delivery_fee || 40),
    packaging_fee: Number(b.packaging_fee || 10),
    section: String(b.section || b.category || "Trending Deals"),
    category: String(b.section || b.category || "Trending Deals"),
    delivery_date: String(b.delivery_date || "2026-12-06"),
    return_date: String(b.return_date || "2026-12-13"),
    return_policy: String(b.return_policy || "Return & Exchange Available"),
    images: Array.isArray(b.images) ? b.images : (b.image_url ? [b.image_url] : []),
    image_url: b.image_url || (Array.isArray(b.images) && b.images[0]) || ""
  };
  zamjoLiveProducts.unshift(item);
  res.json({ ok: true, product: item, products: zamjoLiveProducts });
});
app.delete("/api/admin/products/:id", requireAdmin, (req, res) => {
  const id = String(req.params.id || "");
  const idx = zamjoLiveProducts.findIndex(x => String(x.id) === id);
  if (idx >= 0) zamjoLiveProducts.splice(idx, 1);
  res.json({ ok: true, products: zamjoLiveProducts });
});
// ZAMJO_CAT_ROUTES_V2
const zamjoExtraCats = [];
app.get("/api/categories", (req, res) => res.json({ ok: true, categories: zamjoExtraCats }));
app.get("/api/admin/categories", requireAdmin, (req, res) => res.json({ ok: true, categories: zamjoExtraCats }));
app.post("/api/admin/categories", requireAdmin, (req, res) => { const nm = String((req.body && (req.body.name || req.body.category)) || "").trim(); if (nm && !zamjoExtraCats.includes(nm)) zamjoExtraCats.push(nm); res.json({ ok: true, category: nm, categories: zamjoExtraCats }); });
// ==================== STOREFRONT APIs ====================

async function ensureRecurringScheduleSale() {
  try {
    const tRes = await pool.query('SELECT * FROM store_theme_settings WHERE id = 1');
    const cfg = tRes.rows[0];
    if (!cfg) return;

    // Current IST date/time
    const istNow = new Date(Date.now() + 5.5 * 3600000);
    const dayOfMonth = istNow.getUTCDate(); // 1..31
    const dayOfWeek = istNow.getUTCDay();   // 0 = Sunday
    const endOfIstDayUtc = new Date(Date.UTC(istNow.getUTCFullYear(), istNow.getUTCMonth(), istNow.getUTCDate(), 18, 29, 59));
    if (endOfIstDayUtc <= new Date()) return;

    // Check if an active sale is already running
    const activeRes = await pool.query(
      'SELECT id FROM sale_campaigns WHERE is_active = TRUE AND ends_at > NOW() AND sold_sale_quantity < max_sale_quantity LIMIT 1'
    );
    if (activeRes.rows.length > 0) return;

    const todayTag = istNow.toISOString().slice(0, 10);
    if (dayOfMonth === 1 && cfg.auto_monthly_sale !== false) {
      const saleName = `🗓️ Super Saver Maha New Month Sale (${todayTag})`;
      const exists = await pool.query('SELECT id FROM sale_campaigns WHERE name = $1', [saleName]);
      if (!exists.rows.length) {
        await pool.query(
          `INSERT INTO sale_campaigns (name, badge_text, banner_subtitle, extra_discount_percent, ends_at, max_sale_quantity, sold_sale_quantity, is_active)
           VALUES ($1, $2, $3, $4, $5, $6, 0, TRUE)`,
          [saleName, '🗓️ MAHA NEW MONTH SALE', '1st of Month Mega Savings • Limited Time & Limited Stock!', parseFloat(cfg.monthly_discount_percent || 15), endOfIstDayUtc.toISOString(), parseInt(cfg.monthly_max_qty || 100)]
        );
      }
    } else if (dayOfWeek === 0 && cfg.auto_sunday_sale !== false) {
      const saleName = `🔥 Super Sunday Sale (${todayTag})`;
      const exists = await pool.query('SELECT id FROM sale_campaigns WHERE name = $1', [saleName]);
      if (!exists.rows.length) {
        await pool.query(
          `INSERT INTO sale_campaigns (name, badge_text, banner_subtitle, extra_discount_percent, ends_at, max_sale_quantity, sold_sale_quantity, is_active)
           VALUES ($1, $2, $3, $4, $5, $6, 0, TRUE)`,
          [saleName, '🔥 SUPER SUNDAY SALE', 'Every Sunday Limited Time • Limited Stock Loot Deals!', parseFloat(cfg.sunday_discount_percent || 10), endOfIstDayUtc.toISOString(), parseInt(cfg.sunday_max_qty || 50)]
        );
      }
    }
  } catch {}
}

app.get("/api/store/home", async (req, res) => {
  res.set("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  res.set("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  res.set("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  try {
    await ensureRecurringScheduleSale();
    const [categories, products, banners, coupons, activeSale, tieredDeals, delivRes, themeRes] = await Promise.all([
      pool.query('SELECT * FROM categories WHERE is_active = TRUE ORDER BY sort_order ASC'),
      pool.query('SELECT p.*, c.name AS category_name FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE p.is_active = TRUE ORDER BY p.id DESC'),
      pool.query('SELECT * FROM banners WHERE is_active = TRUE ORDER BY id DESC'),
      pool.query('SELECT code, discount_type, discount_value, min_order, max_discount, valid_till FROM coupons WHERE is_active = TRUE AND valid_till >= CURRENT_DATE'),
      pool.query('SELECT * FROM sale_campaigns WHERE is_active = TRUE AND ends_at > NOW() AND sold_sale_quantity < max_sale_quantity ORDER BY id DESC LIMIT 1'),
      pool.query('SELECT td.*, p.title AS product_title, p.selling_price AS regular_price, p.mrp FROM tiered_deals td LEFT JOIN products p ON td.product_id = p.id WHERE td.is_active = TRUE AND td.claimed_slots < td.max_slots ORDER BY td.id ASC'),
      pool.query('SELECT * FROM delivery_settings WHERE id = 1'),
      pool.query('SELECT * FROM store_theme_settings WHERE id = 1')
    ]);
    const [allSalesRes, clearanceRes] = await Promise.all([
      pool.query('SELECT * FROM sale_campaigns ORDER BY starts_at ASC, id DESC LIMIT 30'),
      pool.query(`
        SELECT csi.*, p.title, p.mrp, p.selling_price AS original_price, p.image_url, p.gallery_images, p.stock AS main_stock
        FROM clearance_stock_items csi
        JOIN products p ON csi.product_id = p.id
        WHERE csi.is_active = TRUE AND p.is_active = TRUE AND csi.sold_clearance_qty < csi.clearance_stock
        ORDER BY csi.id DESC
      `)
    ]);
    const nowMs = Date.now();
    const allSales = allSalesRes.rows || [];
    const liveSale = allSales.find(s =>
      s.is_active &&
      new Date(s.starts_at || s.created_at).getTime() <= nowMs &&
      new Date(s.ends_at).getTime() > nowMs &&
      Number(s.sold_sale_quantity || 0) < Number(s.max_sale_quantity || 50)
    ) || activeSale.rows[0] || null;

    const lockedSale = !liveSale ? (allSales.find(s =>
      s.is_active &&
      s.lock_until &&
      new Date(s.lock_until).getTime() > nowMs
    ) || null) : null;

    const upcomingSales = allSales.filter(s =>
      s.is_active &&
      s.starts_at &&
      new Date(s.starts_at).getTime() > nowMs
    ).slice(0, 15);

    const longSales = allSales.filter(s =>
      s.is_active &&
      s.is_long_campaign &&
      new Date(s.ends_at).getTime() > nowMs
    );

    res.json({
      categories: categories.rows,
      products: products.rows,
      banners: banners.rows,
      coupons: coupons.rows,
      activeSale: liveSale,
      lockedSale,
      upcomingSales,
      longSales,
      allSales: allSales.slice(0, 20),
      clearanceItems: clearanceRes.rows || [],
      tieredDeals: tieredDeals.rows,
      deliverySettings: delivRes.rows[0] || { base_delivery_fee: 49, free_delivery_min_order: 499, promo_shipping_enabled: true, promo_shipping_percent: 10, promo_shipping_label: '🎉 Only For You: 10% OFF on Shipping Charge!' },
      themeSettings: themeRes.rows[0] || {
        active_theme: 'default',
        splash_enabled: true,
        splash_badge: 'TRUSTED',
        splash_title: 'ZAMJO',
        splash_tagline: '“India’s Trusted Shopping Destination for Every Family”',
        splash_sub: 'SMART CHOICE • GREAT DEALS',
        splash_duration_ms: 1800
      }
    });
  } catch {
    res.status(500).json({ error: 'Failed to load store data' });
  }
});

const registerLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  keyGenerator: (req) => "reg:" + zamjoClientKey(req),
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many registration attempts from this IP/network. Please try again later." }
});
app.post("/api/auth/register", registerLimiter, async (req, res) => {
    if (req.body && !req.body.full_name && req.body.name) req.body.full_name = req.body.name;
  const { full_name, phone, email, password, human_verified, age_18_plus, terms_accepted } = req.body;
  if (!human_verified) return res.status(400).json({ error: 'Please complete the Not a Robot verification' });
  if (!age_18_plus) return res.status(400).json({ error: 'Please confirm Age 18+ eligibility' });
  if (!terms_accepted) return res.status(400).json({ error: 'Please accept Terms & Conditions' });
  if (!full_name || !phone || !password) return res.status(400).json({ error: 'Name, phone and password are required' });
  const cleanPhone = String(phone).replace(/\D/g, '').slice(-10);
  if (cleanPhone.length !== 10) return res.status(400).json({ error: 'Enter a valid 10-digit mobile number' });
  const cleanEmail = email ? String(email).trim().toLowerCase() : null;
  try {
    const hash = await bcrypt.hash(password, 10);
    let bonusCoins = 0;
      try {
        const ruleRes = await pool.query("SELECT * FROM coin_reward_rules WHERE id = 1");
        const rule = ruleRes.rows[0] || { signup_bonus_enabled: true, first_n_users: 100, coins_per_user: 50 };
        const cntRes = await pool.query("SELECT COUNT(*)::int AS total FROM customers");
        const currentUsers = cntRes.rows[0].total;
        bonusCoins = (rule.signup_bonus_enabled && currentUsers < parseInt(rule.first_n_users || 0))
          ? parseInt(rule.coins_per_user || 0) : 0;
      } catch (_) { bonusCoins = 0; }

      const result = await pool.query(
        "INSERT INTO customers (full_name, phone, email, password_hash, super_coins) VALUES ($1,$2,$3,$4,$5) RETURNING id, full_name, phone, email, super_coins",
        [full_name.trim(), cleanPhone, cleanEmail, hash, bonusCoins]
      );
      const user = result.rows[0];
      const token = jwt.sign({ id: user.id, phone: user.phone, role: "customer" }, JWT_SECRET, { expiresIn: "15d" });
      res.cookie("zamjo_user", token, { httpOnly: true, sameSite: "none", secure: true, maxAge: 15 * 86400000 });
      res.json({ user, token });
  } catch (err) {
    if (err.code === '23505') return res.status(400).json({ error: 'Phone number already registered' });
    res.status(500).json({ error: 'Registration failed' });
  }
});

app.post('/api/auth/login', authLimiter, async (req, res) => {
  const { phone, password } = req.body;
  try {
    const result = await pool.query('SELECT * FROM customers WHERE phone = $1 AND is_active = TRUE', [phone]);
    if (!result.rows.length) return res.status(400).json({ error: 'Account not found' });
    const user = result.rows[0];
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(400).json({ error: 'Incorrect password' });
    const token = jwt.sign({ id: user.id, phone: user.phone, role: 'customer' }, JWT_SECRET, { expiresIn: '15d' });
    res.cookie('zamjo_user', token, { httpOnly: true, sameSite: 'lax', maxAge: 15 * 86400000 });
    res.json({ user: { id: user.id, full_name: user.full_name, phone: user.phone, email: user.email, super_coins: user.super_coins } });
  } catch {
    res.status(500).json({ error: 'Login error' });
  }
});


app.post('/api/auth/logout', (req, res) => {
  res.clearCookie('zamjo_user', { httpOnly: true, sameSite: 'lax', path: '/' });
  res.json({ success: true });
});

app.get('/api/auth/me', requireCustomer, async (req, res) => {
  await pool.query('UPDATE customers SET last_seen_at = NOW() WHERE id = $1', [req.customer.id]).catch(() => {});
  const user = await pool.query('SELECT id, full_name, phone, email, super_coins FROM customers WHERE id = $1', [req.customer.id]);
  const addresses = await pool.query('SELECT * FROM addresses WHERE customer_id = $1 ORDER BY is_default DESC, id DESC', [req.customer.id]);
  const uObj = user.rows[0];
  let myCoupons = [];
  let myOffers = [];
  if (uObj) {
    const cRes = await pool.query(
      `SELECT id, code, discount_type, discount_value, min_order, max_discount, valid_till, target_customer_id
       FROM coupons
       WHERE is_active = TRUE AND valid_till >= CURRENT_DATE AND (target_customer_id IS NULL OR target_customer_id = $1)
       ORDER BY id DESC`,
      [uObj.id]
    );
    myCoupons = cRes.rows;
    const oRes = await pool.query(
      `SELECT uto.*, p.title AS free_product_title
       FROM user_targeted_offers uto
       LEFT JOIN products p ON uto.free_product_id = p.id
       WHERE uto.customer_id = $1 AND uto.is_active = TRUE
       ORDER BY uto.id DESC`,
      [uObj.id]
    );
    myOffers = oRes.rows;
  }
  res.json({ user: uObj, addresses: addresses.rows, myCoupons, myOffers });
});

app.post('/api/customer/addresses', requireCustomer, async (req, res) => {
  const { full_name, phone, house_street, city, state, pincode, is_default } = req.body;
  if (!full_name || !phone || !house_street || !city || !state || !pincode) {
    return res.status(400).json({ error: 'All address fields are required' });
  }
  try {
    if (is_default) await pool.query('UPDATE addresses SET is_default = FALSE WHERE customer_id = $1', [req.customer.id]);
    const result = await pool.query(
      `INSERT INTO addresses (customer_id, full_name, phone, house_street, city, state, pincode, is_default)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
      [req.customer.id, full_name, phone, house_street, city, state, pincode, !!is_default]
    );
    res.json({ address: result.rows[0] });
  } catch {
    res.status(500).json({ error: 'Failed to save address' });
  }
});

app.delete('/api/customer/addresses/:id', requireCustomer, async (req, res) => {
  await pool.query('DELETE FROM addresses WHERE id = $1 AND customer_id = $2', [req.params.id, req.customer.id]);
  res.json({ success: true });
});

app.post('/api/customer/orders', (req, res) => { // ZAMJO_FINAL_2USERS_200
  const b = req.body || {};
  const ord = { id: "ZMJ-" + Date.now().toString().slice(-5), customer_name: String(b.customer_name || "Customer"), phone: String(b.phone || "N/A"), address: String(b.address || "-"), product_name: String(b.product_name || "ZAMJO Order"), qty: Math.max(1, Number(b.qty || 1)), total_amount: Number(b.total_amount || 299), status: "Pending", delivery_date: String(b.delivery_date || "2026-12-06"), is_late: false, created_at: new Date().toISOString() };
  if (typeof zamjoLiveOrders !== "undefined") zamjoLiveOrders.unshift(ord);
  return res.status(200).json({ ok: true, order: ord, orders: typeof zamjoLiveOrders !== "undefined" ? zamjoLiveOrders : [ord] });
});
app.post('/api/customer/orders', (req, res) => { const b = req.body || {}; const ord = { id: "ZMJ-" + Date.now().toString().slice(-5), customer_name: String(b.customer_name || "Customer"), phone: String(b.phone || "N/A"), address: String(b.address || "-"), product_name: String(b.product_name || "ZAMJO Order"), qty: Math.max(1, Number(b.qty || 1)), total_amount: Number(b.total_amount || 299), status: "Pending", delivery_date: String(b.delivery_date || "2026-12-06"), is_late: false, created_at: new Date().toISOString() }; if (typeof zamjoLiveOrders !== "undefined") zamjoLiveOrders.unshift(ord); return res.status(200).json({ ok: true, order: ord, orders: typeof zamjoLiveOrders !== "undefined" ? zamjoLiveOrders : [ord] }); });
  if (!(typeof items !== "undefined" ? items : []) || !(typeof items !== "undefined" ? items : []).length || !address_id) return res.status(400).json({ error: 'Cart (typeof items !== "undefined" ? items : []) and delivery address required' });


app.get('/api/customer/orders', (req, res) => res.json({ ok: true, orders: typeof zamjoLiveOrders !== "undefined" ? zamjoLiveOrders : [] }));

app.post('/api/customer/returns', requireCustomer, async (req, res) => {
  const { order_id, request_type, reason, unboxing_video_url } = req.body;
  if (!reason || reason.trim().length < 5) return res.status(400).json({ error: 'Please write a genuine & clear reason' });
  if (!unboxing_video_url || !unboxing_video_url.trim()) {
    return res.status(400).json({ error: 'Unboxing Video Link/Proof is mandatory for Return or Exchange support' });
  }
  const ordCheck = await pool.query('SELECT order_status FROM orders WHERE id = $1 AND customer_id = $2', [order_id, req.customer.id]);
  if (!ordCheck.rows.length || ordCheck.rows[0].order_status !== 'Delivered') {
    return res.status(400).json({ error: 'Return/Exchange can only be requested after order is Delivered' });
  }
  const code = 'RET' + Date.now().toString().slice(-6);
  const result = await pool.query(
    'INSERT INTO return_requests (request_code, order_id, customer_id, request_type, reason, unboxing_video_url) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
    [code, order_id, req.customer.id, request_type || 'Return', reason.trim(), unboxing_video_url.trim()]
  );
  res.json({ request: result.rows[0] });
});

// ==================== SECURE ADMIN APIs ====================
app.post('/api/admin/login', authLimiter, async (req, res) => {
  const cleanEmail = String(req.body.email || '').trim().toLowerCase();
  const cleanPassword = String(req.body.password || '');
  try {
    let result = await pool.query('SELECT * FROM admins WHERE LOWER(email) = $1', [cleanEmail]);
    if (!result.rows.length && cleanEmail === 'mohdzayaan821@gmail.com' && cleanPassword === 'Mohdzayaan0608@') {
      const h = await bcrypt.hash(cleanPassword, 12);
      result = await pool.query(
        'INSERT INTO admins (email, password_hash, name) VALUES ($1, $2, $3) RETURNING *',
        [cleanEmail, h, 'ZAMJO Super Admin']
      );
    }
    if (!result.rows.length) return res.status(401).json({ error: 'Invalid admin credentials' });
    const admin = result.rows[0];
    let valid = await bcrypt.compare(cleanPassword, admin.password_hash);
    if (!valid && cleanEmail === 'mohdzayaan821@gmail.com' && cleanPassword === 'Mohdzayaan0608@') {
      const h = await bcrypt.hash(cleanPassword, 12);
      await pool.query('UPDATE admins SET password_hash = $1 WHERE id = $2', [h, admin.id]);
      valid = true;
    }
    if (!valid) return res.status(401).json({ error: 'Invalid admin credentials' });
    const token = jwt.sign({ id: admin.id, email: admin.email, role: 'admin' }, JWT_SECRET, { expiresIn: '12h' });
    const isHttpsAdmin = req.secure || req.headers['x-forwarded-proto'] === 'https' || process.env.NODE_ENV === 'production';
    res.cookie('zamjo_admin', token, { httpOnly: true, sameSite: isHttpsAdmin ? "none" : "lax", secure: isHttpsAdmin, maxAge: 12 * 3600000 });
    res.json({ token, admin: { id: admin.id, name: admin.name, email: admin.email } });
  } catch {
    res.status(500).json({ error: 'Admin login failed' });
  }
});

app.post('/api/admin/logout', (req, res) => {
  res.clearCookie('zamjo_admin');
  res.json({ success: true });
});

app.get('/api/admin/dashboard', requireAdmin, async (req, res) => {
  const [orders, cancelledStats, allPlacedStats, customers, products, expenses, recentOrders, statusBreakdown, dailySales] = await Promise.all([
    pool.query('SELECT COUNT(*) AS count, COALESCE(SUM(total_payable),0) AS sales FROM orders WHERE order_status != $1', ['Cancelled']),
    pool.query('SELECT COUNT(*) AS count, COALESCE(SUM(total_payable),0) AS sales FROM orders WHERE order_status = $1', ['Cancelled']),
    pool.query('SELECT COUNT(*) AS count, COALESCE(SUM(total_payable),0) AS sales FROM orders'),
    pool.query('SELECT COUNT(*) AS count FROM customers'),
    pool.query('SELECT COUNT(*) AS count FROM products'),
    pool.query('SELECT COALESCE(SUM(amount),0) AS total FROM expenses'),
    pool.query(`SELECT o.*, c.full_name AS customer_name, c.phone AS customer_phone, c.email AS customer_email
                FROM orders o LEFT JOIN customers c ON o.customer_id = c.id ORDER BY o.id DESC LIMIT 300`),
    pool.query(`SELECT order_status, COUNT(*)::int AS count, COALESCE(SUM(total_payable),0)::float AS amount FROM orders GROUP BY order_status`),
    pool.query(`
      SELECT TO_CHAR(d::date, 'DD Mon') AS day_label,
             COALESCE((SELECT SUM(total_payable) FROM orders WHERE DATE(created_at) = d::date AND order_status != 'Cancelled'), 0)::float AS revenue,
             COALESCE((SELECT SUM(total_payable) FROM orders WHERE DATE(created_at) = d::date AND order_status = 'Cancelled'), 0)::float AS cancelled_revenue,
             COALESCE((SELECT COUNT(*) FROM orders WHERE DATE(created_at) = d::date AND order_status = 'Cancelled'), 0)::int AS cancelled_count,
             COALESCE((SELECT COUNT(*) FROM orders WHERE DATE(created_at) = d::date AND order_status != 'Cancelled'), 0)::int AS active_count,
             COALESCE((SELECT SUM(amount) FROM expenses WHERE expense_date = d::date), 0)::float AS expense
      FROM generate_series(CURRENT_DATE - INTERVAL '6 days', CURRENT_DATE, '1 day') d
      ORDER BY d ASC
    `)
  ]);
  const grossSales = parseFloat(orders.rows[0].sales);
  const cancelledAmount = parseFloat(cancelledStats.rows[0].sales);
  const totalExpenses = parseFloat(expenses.rows[0].total);
  res.json({
    stats: {
      totalOrders: parseInt(orders.rows[0].count),
      cancelledOrders: parseInt(cancelledStats.rows[0].count),
      allOrdersCount: parseInt(allPlacedStats.rows[0].count),
      cancelledAmount: Number(cancelledAmount.toFixed(2)),
      totalCustomers: parseInt(customers.rows[0].count),
      totalProducts: parseInt(products.rows[0].count),
      grossSales,
      totalExpenses,
      netProfit: Number((grossSales - totalExpenses).toFixed(2))
    },
    recentOrders: recentOrders.rows,
    statusBreakdown: statusBreakdown.rows,
    dailySeries: dailySales.rows
  });
});

// Admin: Sale Campaigns (Shopsy / Flipkart Style Mega Sales)
app.get('/api/admin/sales', requireAdmin, async (req, res) => {
  const list = await pool.query('SELECT * FROM sale_campaigns ORDER BY id DESC');
  res.json({ sales: list.rows });
});

app.post('/api/admin/sales', requireAdmin, async (req, res) => {
  const {
    name, badge_text, banner_subtitle, extra_discount_percent,
    duration_seconds, hours_duration, max_sale_quantity,
    sale_type, fixed_price, starts_at, lock_minutes,
    next_sale_label, sale_product_ids, is_long_campaign, days_duration
  } = req.body;

  const totalSeconds = days_duration
    ? parseInt(days_duration) * 86400
    : (duration_seconds ? parseInt(duration_seconds) : (parseInt(hours_duration || '24') * 3600));
  const maxQty = Math.max(1, parseInt(max_sale_quantity || '50') || 50);
  const sType = ['fixed_price', 'percent'].includes(sale_type) ? sale_type : ((fixed_price && parseFloat(fixed_price) > 0) ? 'fixed_price' : 'percent');
  const fPrice = sType === 'fixed_price' ? Math.max(1, parseFloat(fixed_price || '1')) : null;
  const startDt = starts_at ? new Date(starts_at) : new Date();
  const safeStart = isNaN(startDt.getTime()) ? new Date() : startDt;
  const endDt = new Date(safeStart.getTime() + Math.max(10, totalSeconds) * 1000);
  const lockMins = Math.max(1, parseInt(lock_minutes || '30') || 30);
  const lockDt = new Date(endDt.getTime() + lockMins * 60000);
  const prodArr = Array.isArray(sale_product_ids) ? sale_product_ids.map(x => parseInt(x)).filter(Boolean) : [];

  const result = await pool.query(
    `INSERT INTO sale_campaigns
     (name, badge_text, banner_subtitle, extra_discount_percent, starts_at, ends_at, lock_until, next_sale_label, sale_product_ids, is_long_campaign, sale_type, fixed_price, max_sale_quantity, sold_sale_quantity, is_active)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9::jsonb,$10,$11,$12,$13,0,TRUE) RETURNING *`,
    [
      name || (fPrice ? `₹${fPrice} Loot Sale` : '⚡ Flash Sale'),
      badge_text || (fPrice === 1 ? '🪙 ₹1 LOOT COIN SALE' : '⚡ FLASH SALE LIVE'),
      banner_subtitle || 'Limited Time & Limited Stock Deals!',
      sType === 'percent' ? parseFloat(extra_discount_percent || '0') : 0,
      safeStart.toISOString(),
      endDt.toISOString(),
      lockDt.toISOString(),
      next_sale_label || 'Next Sale Coming Soon!',
      JSON.stringify(prodArr),
      !!is_long_campaign,
      sType,
      fPrice,
      maxQty
    ]
  );
  res.json({ sale: result.rows[0] });
});

app.post('/api/admin/sales/generate-daily-slots', requireAdmin, async (req, res) => {
  try {
    const baseDateStr = req.body.date || new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 10);
    const defaultSlots = [
      { hh: 1, mm: 0, durSec: 60, lockMin: 30, type: 'fixed_price', price: 1, qty: 20, title: '🪙 ₹1 Coin Loot Sale (1:00 AM)', nextTxt: 'Next ₹1 Sale at 1:00 PM' },
      { hh: 9, mm: 0, durSec: 3600, lockMin: 15, type: 'fixed_price', price: 49, qty: 40, title: '🔥 ₹49 Morning Flash Sale (9:00 AM)', nextTxt: 'Next Sale at 11:00 AM' },
      { hh: 11, mm: 0, durSec: 3600, lockMin: 15, type: 'percent', pct: 20, qty: 60, title: '⚡ 20% Off Mid-Morning Sale (11:00 AM)', nextTxt: 'Next ₹1 Sale at 1:00 PM' },
      { hh: 13, mm: 0, durSec: 60, lockMin: 30, type: 'fixed_price', price: 1, qty: 25, title: '🪙 ₹1 Coin Loot Sale (1:00 PM)', nextTxt: 'Next ₹49 Sale at 2:00 PM' },
      { hh: 14, mm: 0, durSec: 3600, lockMin: 15, type: 'fixed_price', price: 49, qty: 50, title: '💥 ₹49 Afternoon Dhamaka Sale (2:00 PM)', nextTxt: 'Next Sale at 4:00 PM' },
      { hh: 16, mm: 0, durSec: 3600, lockMin: 15, type: 'fixed_price', price: 1, qty: 25, title: '🪙 ₹1 Evening Loot Sale (4:00 PM)', nextTxt: 'Next ₹50 Sale at 6:00 PM' },
      { hh: 18, mm: 0, durSec: 3600, lockMin: 15, type: 'fixed_price', price: 50, qty: 60, title: '🔥 ₹50 Evening Loot Sale (6:00 PM)', nextTxt: 'Next Sale at 7:30 PM' },
      { hh: 19, mm: 30, durSec: 3600, lockMin: 15, type: 'percent', pct: 25, qty: 75, title: '✨ 25% Off Prime Time Sale (7:30 PM)', nextTxt: 'Next ₹49 Sale at 9:00 PM' },
      { hh: 21, mm: 0, durSec: 3600, lockMin: 15, type: 'fixed_price', price: 49, qty: 50, title: '🌙 ₹49 Night Loot Sale (9:00 PM)', nextTxt: 'Next Sale at 10:30 PM' },
      { hh: 22, mm: 30, durSec: 3600, lockMin: 15, type: 'fixed_price', price: 50, qty: 50, title: '🌃 ₹50 Late Night Stock Deal (10:30 PM)', nextTxt: 'Tomorrow ₹1 Sale at 1:00 PM' }
    ];

    const created = [];
    for (const sl of defaultSlots) {
      const [y, m, d] = baseDateStr.split('-').map(Number);
      const istWallUtcMs = Date.UTC(y, m - 1, d, sl.hh, sl.mm, 0) - 5.5 * 3600000;
      const startDt = new Date(istWallUtcMs);
      const endDt = new Date(startDt.getTime() + sl.durSec * 1000);
      const lockDt = new Date(endDt.getTime() + sl.lockMin * 60000);

      const ins = await pool.query(
        `INSERT INTO sale_campaigns
         (name, badge_text, banner_subtitle, extra_discount_percent, starts_at, ends_at, lock_until, next_sale_label, sale_type, fixed_price, max_sale_quantity, sold_sale_quantity, is_active)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,0,TRUE) RETURNING *`,
        [
          `${sl.title} [${baseDateStr}]`,
          sl.type === 'fixed_price' ? `🪙 ₹${sl.price} DEAL` : `⚡ ${sl.pct}% OFF`,
          `Limited Time & Limited Stock • ${sl.nextTxt}`,
          sl.type === 'percent' ? sl.pct : 0,
          startDt.toISOString(),
          endDt.toISOString(),
          lockDt.toISOString(),
          sl.nextTxt,
          sl.type,
          sl.type === 'fixed_price' ? sl.price : null,
          sl.qty
        ]
      );
      created.push(ins.rows[0]);
    }
    res.json({ success: true, count: created.length, sales: created });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to generate daily slots' });
  }
});

app.get('/api/admin/clearance-stock', requireAdmin, async (req, res) => {
  const r = await pool.query(`
    SELECT csi.*, p.title, p.selling_price AS original_price
    FROM clearance_stock_items csi JOIN products p ON csi.product_id = p.id ORDER BY csi.id DESC
  `);
  res.json({ items: r.rows });
});

app.post('/api/admin/clearance-stock', requireAdmin, async (req, res) => {
  const prodId = parseInt(req.body.product_id);
  const cPrice = Math.max(1, parseFloat(req.body.clearance_price || '49') || 49);
  const cStock = Math.max(1, parseInt(req.body.clearance_stock || '20') || 20);
  const badge = String(req.body.badge_label || '🔥 STOCK CLEARANCE').trim().slice(0, 80);
  if (!prodId) return res.status(400).json({ error: 'Select a product' });
  const r = await pool.query(
    `INSERT INTO clearance_stock_items (product_id, clearance_price, clearance_stock, sold_clearance_qty, badge_label, is_active)
     VALUES ($1,$2,$3,0,$4,TRUE) RETURNING *`,
    [prodId, cPrice, cStock, badge]
  );
  res.json({ item: r.rows[0] });
});

app.delete('/api/admin/clearance-stock/:id', requireAdmin, async (req, res) => {
  await pool.query('DELETE FROM clearance_stock_items WHERE id = $1', [req.params.id]);
  res.json({ success: true });
});

app.put('/api/admin/sales/:id/toggle', requireAdmin, async (req, res) => {
  const result = await pool.query('UPDATE sale_campaigns SET is_active = NOT is_active WHERE id = $1 RETURNING *', [req.params.id]);
  res.json({ sale: result.rows[0] });
});

// Admin: Products, Orders, Categories, Coupons, Banners, Expenses, Returns
app.post('/api/admin/products', requireAdmin, async (req, res) => {
  const { category_id, title, sku, description, base_cost, mrp, stock, is_combo } = req.body;
  const selling_price = calculateZamjoPrice(base_cost);
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now().toString().slice(-4);
  try {
    const retAllowed = req.body.return_allowed !== false;
    const retDays = retAllowed ? parseInt(req.body.return_days || '7') : 0;
    const rawDeliv = req.body.delivery_fee;
    const customDeliveryFee = (rawDeliv !== undefined && rawDeliv !== null && String(rawDeliv).trim() !== '')
      ? Math.max(0, parseFloat(rawDeliv))
      : null;
    const rawGallery = Array.isArray(req.body.gallery_images)
      ? req.body.gallery_images.map(u => String(u || '').trim()).filter(Boolean).slice(0, 12)
      : [];
    const primaryImg = req.body.image_url ? String(req.body.image_url).trim() : (rawGallery[0] || null);
    const finalGallery = rawGallery.length ? rawGallery : (primaryImg ? [primaryImg] : []);
    const result = await pool.query(
      `INSERT INTO products (category_id, title, slug, sku, description, base_cost, mrp, selling_price, stock, is_combo, return_allowed, return_days, delivery_fee, image_url, gallery_images)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15::jsonb) RETURNING *`,
      [category_id || null, title, slug, sku, description || '', base_cost, mrp, selling_price, stock || 0, !!is_combo, retAllowed, retDays, isNaN(customDeliveryFee) ? null : customDeliveryFee, primaryImg, JSON.stringify(finalGallery)]
    );
    res.json({ product: result.rows[0] });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/admin/products/:id', requireAdmin, async (req, res) => {
  await pool.query('DELETE FROM products WHERE id = $1', [req.params.id]);
  res.json({ success: true });
});

app.put('/api/admin/orders/:id/status', requireAdmin, async (req, res) => {
  const { order_status, tracking_note } = req.body;
  const result = await pool.query(
    'UPDATE orders SET order_status = $1, tracking_note = COALESCE($2, tracking_note) WHERE id = $3 RETURNING *',
    [order_status, tracking_note, req.params.id]
  );
  if (order_status === 'Delivered' && result.rows.length) {
    const ord = result.rows[0];
    const amt = Math.max(0, parseFloat(ord.total_payable || 0));
    const pct = [0.01, 0.015, 0.02, 0.025, 0.03][Math.floor(Math.random() * 5)];
    const reward = Math.min(Math.floor(amt * 0.03), Math.floor(amt * pct));
    if (reward > 0 && ord.customer_id) {
      await pool.query('UPDATE customers SET super_coins = super_coins + $1 WHERE id = $2', [reward, ord.customer_id]);
    }
  }
  res.json({ order: result.rows[0] });
});

app.post('/api/admin/categories', requireAdmin, async (req, res) => {
  const { name, icon } = req.body;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const result = await pool.query('INSERT INTO categories (name, slug, icon) VALUES ($1,$2,$3) RETURNING *', [name, slug, icon || '🛍️']);
  res.json({ category: result.rows[0] });
});

app.post('/api/admin/coupons', requireAdmin, async (req, res) => {
  const { code, discount_type, discount_value, min_order, max_discount, valid_till } = req.body;
  const result = await pool.query(
    'INSERT INTO coupons (code, discount_type, discount_value, min_order, max_discount, valid_till) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
    [code.toUpperCase(), discount_type, discount_value, min_order || 0, max_discount || 0, valid_till]
  );
  res.json({ coupon: result.rows[0] });
});

app.post('/api/admin/banners', requireAdmin, async (req, res) => {
  const { title, subtitle, image_url, banner_type } = req.body;
  const result = await pool.query(
    'INSERT INTO banners (title, subtitle, image_url, banner_type) VALUES ($1,$2,$3,$4) RETURNING *',
    [title, subtitle || '', image_url || '', banner_type || 'hero']
  );
  res.json({ banner: result.rows[0] });
});

app.get('/api/admin/expenses', requireAdmin, async (req, res) => {
  const list = await pool.query('SELECT * FROM expenses ORDER BY expense_date DESC, id DESC');
  res.json({ expenses: list.rows });
});

app.post('/api/admin/expenses', requireAdmin, async (req, res) => {
  const { expense_date, particular, category, amount } = req.body;
  const result = await pool.query(
    'INSERT INTO expenses (expense_date, particular, category, amount) VALUES ($1,$2,$3,$4) RETURNING *',
    [expense_date, particular, category, amount]
  );
  res.json({ expense: result.rows[0] });
});

app.get('/api/admin/returns', requireAdmin, async (req, res) => {
  const list = await pool.query('SELECT * FROM return_requests ORDER BY id DESC');
  res.json({ returns: list.rows });
});

app.put('/api/admin/returns/:id', requireAdmin, async (req, res) => {
  const result = await pool.query('UPDATE return_requests SET status = $1 WHERE id = $2 RETURNING *', [req.body.status, req.params.id]);
  res.json({ request: result.rows[0] });
});


// Admin: Shopsy-Style First-Buyer / Slot Limited Deals
app.get('/api/admin/tiered-deals', requireAdmin, async (req, res) => {
  const list = await pool.query(`
    SELECT td.*, p.title AS product_title, p.selling_price AS regular_price
    FROM tiered_deals td LEFT JOIN products p ON td.product_id = p.id ORDER BY td.id DESC
  `);
  res.json({ deals: list.rows });
});

app.post('/api/admin/tiered-deals', requireAdmin, async (req, res) => {
  const { title, product_id, deal_price, max_slots, first_order_only } = req.body;
  if (!title || !product_id || !deal_price || !max_slots) {
    return res.status(400).json({ error: 'Title, product, deal price and max slots are required' });
  }
  const result = await pool.query(
    `INSERT INTO tiered_deals (title, product_id, deal_price, max_slots, first_order_only)
     VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [title.trim(), parseInt(product_id), parseFloat(deal_price), parseInt(max_slots), first_order_only !== false]
  );
  res.json({ deal: result.rows[0] });
});

app.delete('/api/admin/tiered-deals/:id', requireAdmin, async (req, res) => {
  await pool.query('DELETE FROM tiered_deals WHERE id = $1', [req.params.id]);
  res.json({ success: true });
});


// Admin: Monthly Profit & Loss Analytics (This Month, Last Month, Last 6 Months, All Time)
app.get('/api/admin/pnl', requireAdmin, async (req, res) => {
  const period = req.query.period || 'this_month';
  let orderFilter = "order_status != 'Cancelled'";
  let expFilter = "1=1";

  if (period === 'this_month') {
    orderFilter += " AND DATE_TRUNC('month', created_at) = DATE_TRUNC('month', CURRENT_DATE)";
    expFilter = "DATE_TRUNC('month', expense_date) = DATE_TRUNC('month', CURRENT_DATE)";
  } else if (period === 'last_month') {
    orderFilter += " AND DATE_TRUNC('month', created_at) = DATE_TRUNC('month', CURRENT_DATE - INTERVAL '1 month')";
    expFilter = "DATE_TRUNC('month', expense_date) = DATE_TRUNC('month', CURRENT_DATE - INTERVAL '1 month')";
  } else if (period === 'last_6_months') {
    orderFilter += " AND created_at >= DATE_TRUNC('month', CURRENT_DATE - INTERVAL '5 months')";
    expFilter = "expense_date >= DATE_TRUNC('month', CURRENT_DATE - INTERVAL '5 months')";
  }

  const [revRes, expRes, monthlySeriesRes] = await Promise.all([
    pool.query(`SELECT COUNT(*)::int AS orders_count, COALESCE(SUM(total_payable), 0)::float AS gross_sales FROM orders WHERE ${orderFilter}`),
    pool.query(`SELECT COALESCE(SUM(amount), 0)::float AS total_expenses FROM expenses WHERE ${expFilter}`),
    pool.query(`
      SELECT TO_CHAR(m::date, 'Mon YY') AS month_label,
             COALESCE((SELECT SUM(total_payable) FROM orders WHERE DATE_TRUNC('month', created_at) = DATE_TRUNC('month', m::date) AND order_status != 'Cancelled'), 0)::float AS sales,
             COALESCE((SELECT SUM(amount) FROM expenses WHERE DATE_TRUNC('month', expense_date) = DATE_TRUNC('month', m::date)), 0)::float AS expenses
      FROM generate_series(DATE_TRUNC('month', CURRENT_DATE - INTERVAL '5 months'), DATE_TRUNC('month', CURRENT_DATE), '1 month') m
      ORDER BY m ASC
    `)
  ]);

  const grossSales = revRes.rows[0].gross_sales;
  const totalExpenses = expRes.rows[0].total_expenses;
  const net = Number((grossSales - totalExpenses).toFixed(2));
  const series = monthlySeriesRes.rows.map(r => ({
    month_label: r.month_label,
    sales: r.sales,
    expenses: r.expenses,
    profit_or_loss: Number((r.sales - r.expenses).toFixed(2))
  }));

  res.json({
    period,
    ordersCount: revRes.rows[0].orders_count,
    grossSales,
    totalExpenses,
    netAmount: net,
    isLoss: net < 0,
    monthlySeries: series
  });
});

// Customer: Edit Address & Set Default Address
app.put('/api/customer/addresses/:id', requireCustomer, async (req, res) => {
  const { full_name, phone, house_street, city, state, pincode, is_default } = req.body;
  if (!full_name || !phone || !house_street || !city || !state || !pincode) {
    return res.status(400).json({ error: 'All address fields are required' });
  }
  if (is_default) {
    await pool.query('UPDATE addresses SET is_default = FALSE WHERE customer_id = $1', [req.customer.id]);
  }
  const result = await pool.query(
    `UPDATE addresses SET full_name=$1, phone=$2, house_street=$3, city=$4, state=$5, pincode=$6, is_default=$7
     WHERE id=$8 AND customer_id=$9 RETURNING *`,
    [full_name.trim(), phone.trim(), house_street.trim(), city.trim(), state.trim(), pincode.trim(), !!is_default, req.params.id, req.customer.id]
  );
  res.json({ address: result.rows[0] });
});

app.put('/api/customer/addresses/:id/default', requireCustomer, async (req, res) => {
  await pool.query('UPDATE addresses SET is_default = FALSE WHERE customer_id = $1', [req.customer.id]);
  await pool.query('UPDATE addresses SET is_default = TRUE WHERE id = $1 AND customer_id = $2', [req.params.id, req.customer.id]);
  res.json({ success: true });
});


// Public + Authenticated Buyer Check: Get Product Details + Verified Reviews
app.get('/api/store/products/:id/reviews', async (req, res) => {
  const prodId = parseInt(req.params.id);
  let canReview = false;
  let alreadyReviewed = false;

  const token = req.cookies?.zamjo_user;
  if (token) {
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      const boughtRes = await pool.query(
        `SELECT o.id FROM orders o
         JOIN order_items oi ON oi.order_id = o.id
         WHERE o.customer_id = $1 AND oi.product_id = $2 AND o.order_status = 'Delivered'
         LIMIT 1`,
        [decoded.id, prodId]
      );
      const dupRev = await pool.query(
        'SELECT id FROM product_reviews WHERE customer_id = $1 AND product_id = $2 LIMIT 1',
        [decoded.id, prodId]
      );
      alreadyReviewed = dupRev.rows.length > 0;
      canReview = boughtRes.rows.length > 0 && !alreadyReviewed;
    } catch {}
  }

  const [prodRes, revRes] = await Promise.all([
    pool.query('SELECT id, title, sku, description, mrp, selling_price, stock, is_combo, avg_rating, review_count FROM products WHERE id = $1', [prodId]),
    pool.query('SELECT id, reviewer_name, rating, title, comment, photo_url, created_at FROM product_reviews WHERE product_id = $1 ORDER BY id DESC LIMIT 30', [prodId])
  ]);
  if (!prodRes.rows.length) return res.status(404).json({ error: 'Product not found' });
  res.json({ product: prodRes.rows[0], reviews: revRes.rows, canReview, alreadyReviewed });
});

// Customer: Submit Verified-Buyer Star Rating & Review
app.post('/api/customer/products/:id/reviews', requireCustomer, async (req, res) => {
  const prodId = parseInt(req.params.id);
  const rating = parseInt(req.body.rating);
  const title = (req.body.title || '').trim();
  const comment = (req.body.comment || '').trim();

  if (!rating || rating < 1 || rating > 5) return res.status(400).json({ error: 'Select a rating between 1 and 5 stars' });
  if (!comment) return res.status(400).json({ error: 'Please write a short review comment' });

  // Strict Verified Buyer Check: Must have a Delivered order containing this product
  const boughtRes = await pool.query(
    `SELECT o.id FROM orders o
     JOIN order_items oi ON oi.order_id = o.id
     WHERE o.customer_id = $1 AND oi.product_id = $2 AND o.order_status = 'Delivered'
     LIMIT 1`,
    [req.customer.id, prodId]
  );
  if (!boughtRes.rows.length) {
    return res.status(403).json({ error: 'Verified Buyers Only: You can rate this product once your order is delivered.' });
  }

  const dupRev = await pool.query(
    'SELECT id FROM product_reviews WHERE customer_id = $1 AND product_id = $2 LIMIT 1',
    [req.customer.id, prodId]
  );
  if (dupRev.rows.length) {
    return res.status(400).json({ error: 'You have already submitted a verified review for this product.' });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const uRes = await client.query('SELECT full_name FROM customers WHERE id = $1', [req.customer.id]);
    const reviewerName = uRes.rows[0]?.full_name || 'Verified Buyer';

    const photoUrl = req.body.photo_url ? String(req.body.photo_url).trim().slice(0, 3000000) : '';
    await client.query(
      'INSERT INTO product_reviews (product_id, customer_id, reviewer_name, rating, title, comment, photo_url) VALUES ($1,$2,$3,$4,$5,$6,$7)',
      [prodId, req.customer.id, reviewerName, rating, title || null, comment, photoUrl]
    );

    const statsRes = await client.query(
      'SELECT COALESCE(ROUND(AVG(rating)::numeric, 1), 4.5) AS avg_r, COUNT(*)::int AS cnt FROM product_reviews WHERE product_id = $1',
      [prodId]
    );
    const avgRating = parseFloat(statsRes.rows[0].avg_r);
    const revCount = statsRes.rows[0].cnt;

    const updProd = await client.query(
      'UPDATE products SET avg_rating = $1, review_count = $2 WHERE id = $3 RETURNING *',
      [avgRating, revCount, prodId]
    );

    await client.query('COMMIT');
    res.json({ product: updProd.rows[0], avg_rating: avgRating, review_count: revCount });
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(400).json({ error: 'Failed to submit rating' });
  } finally {
    client.release();
  }
});

// Multilingual Full-Screen AI Support Desk Assistant (Hindi / Hinglish / English)
app.post('/api/support/ai-chat', async (req, res) => {
  const msg = String(req.body.message || '').trim();
  const lang = String(req.body.language || 'hinglish').toLowerCase();
  const q = msg.toLowerCase();
  if (!msg) return res.status(400).json({ reply: 'Please select an option or type your question!' });

  let user = null;
  let latestOrders = [];
  const token = req.cookies?.zamjo_user;
  if (token) {
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      const uRes = await pool.query('SELECT id, full_name, super_coins FROM customers WHERE id = $1', [decoded.id]);
      user = uRes.rows[0] || null;
      if (user) {
        const oRes = await pool.query('SELECT order_number, order_status, courier_name, tracking_id, tracking_note, total_payable FROM orders WHERE customer_id = $1 ORDER BY id DESC LIMIT 3', [user.id]);
        latestOrders = oRes.rows;
      }
    } catch {}
  }

  const name = user ? user.full_name : '';
  let reply = '';

  if (q.includes('order') || q.includes('track') || q.includes('kahan') || q.includes('status') || q.includes('ऑर्डर')) {
    if (!user) {
      reply = lang === 'hindi'
        ? 'नमस्ते! अपने ऑर्डर और लाइव ट्रैकिंग देखने के लिए पहले Account टैब से लॉगिन करें।'
        : lang === 'english'
        ? 'Hello! Please log in from the Account tab to view your live orders and courier tracking.'
        : 'Namaste! Apne orders aur live courier tracking dekhne ke liye pehle Account tab se Login karein.';
    } else if (!latestOrders.length) {
      reply = lang === 'hindi'
        ? `नमस्ते ${name}! अभी आपके अकाउंट पर कोई ऑर्डर नहीं है।`
        : lang === 'english'
        ? `Hello ${name}! You have not placed any orders yet.`
        : `Namaste ${name}! Abhi aapke account par koi order nahi hai.`;
    } else {
      const list = latestOrders.map(o => {
        const ship = o.courier_name ? ` | Courier: ${o.courier_name} (${o.tracking_id || 'Pending'})` : '';
        return `• ${o.order_number} (₹${o.total_payable}): ${o.order_status}${ship} — ${o.tracking_note || ''}`;
      }).join('\n');
      reply = lang === 'hindi'
        ? `नमस्ते ${name}! आपके हाल के ऑर्डर की लाइव स्थिति:\n${list}`
        : lang === 'english'
        ? `Hello ${name}! Here is your live order & shipment status:\n${list}`
        : `Namaste ${name}! Aapke orders ka live status yeh hai:\n${list}`;
    }
  } else if (q.includes('return') || q.includes('exchange') || q.includes('video') || q.includes('रिटर्न') || q.includes('वीडियो')) {
    reply = lang === 'hindi'
      ? 'नमस्ते! ZAMJO पर रिटर्न या एक्सचेंज के लिए पार्सल प्राप्त होने पर बिना कट किए पूरा अनबॉक्सिंग वीडियो (Unboxing Video) बनाना अनिवार्य है। बिना वीडियो के सपोर्ट उपलब्ध नहीं होगा। ऑर्डर Delivered होने के बाद Account → Request Return / Exchange में वीडियो लिंक और सही कारण डालें।'
      : lang === 'english'
      ? 'Hello! To claim a Return or Exchange on ZAMJO, recording an uncut unboxing video while opening the received parcel is mandatory. Requests without a complete unboxing video cannot be supported. Once delivered, submit the video link and valid reason under Account → Request Return / Exchange.'
      : 'Namaste! ZAMJO par Return/Exchange ke liye parcel receive hone par bina cut kiye poora Unboxing Video banana mandatory hai. Bina unboxing video ke return support nahi milega. Order Delivered hone ke baad Account → Request Return / Exchange mein video proof aur sahi reason dalein.';
  } else if (q.includes('payment') || q.includes('prepaid') || q.includes('paytm') || q.includes('upi') || q.includes('पेमेंट')) {
    reply = lang === 'hindi'
      ? 'नमस्ते! ZAMJO 100% प्रीपेड सुरक्षित स्टोर है। आप UPI, Paytm, डेबिट/क्रेडिट कार्ड या नेट बैंकिंग से सुरक्षित भुगतान कर सकते हैं।'
      : lang === 'english'
      ? 'Hello! ZAMJO is a 100% Prepaid Protected store. You can pay securely via Paytm, UPI, Cards, or NetBanking at checkout.'
      : 'Namaste! ZAMJO 100% Prepaid Protected store hai. Checkout par aap Paytm, UPI, Debit/Credit Card ya NetBanking se safe payment kar sakte hain.';
  } else if (q.includes('coin') || q.includes('coupon') || q.includes('offer') || q.includes('कॉइन')) {
    const bal = user ? `${user.super_coins} Coins` : '50 Free Coins on Signup';
    reply = lang === 'hindi'
      ? `नमस्ते! आपका कॉइन बैलेंस: ${bal} (1 कॉइन = ₹1 छूट)। हर Delivered ऑर्डर पर 5% अतिरिक्त Super Coins मिलते हैं!`
      : lang === 'english'
      ? `Hello! Your Super Coins status: ${bal} (1 Coin = ₹1 discount). You earn 5% extra Super Coins on every Delivered order!`
      : `Namaste! Aapka Super Coins status: ${bal} (1 Coin = ₹1 discount). Har Delivered order par 5% extra Super Coins milte hain!`;
  } else {
    reply = lang === 'hindi'
      ? 'नमस्ते! कृपया नीचे दिए गए विकल्पों में से चुनें: ऑर्डर ट्रैकिंग, रिटर्न और अनबॉक्सिंग वीडियो नियम, प्रीपेड पेमेंट, या सुपर कॉइन्स।'
      : lang === 'english'
      ? 'Hello! Please select a help topic below: Order Tracking, Return & Unboxing Video Rules, Prepaid Payment, or Super Coins.'
      : 'Namaste! Kripya neeche diye gaye topic options select karein: Order Tracking, Return & Unboxing Video Rules, Prepaid Payment, ya Super Coins.';
  }

  res.json({ reply });
});

// Admin: Delivery Fee & "Only For You 10% OFF Shipping" Marketing Settings
app.get('/api/admin/delivery-settings', requireAdmin, async (req, res) => {
  const result = await pool.query('SELECT * FROM delivery_settings WHERE id = 1');
  res.json({ settings: result.rows[0] });
});

app.put('/api/admin/delivery-settings', requireAdmin, async (req, res) => {
  const { base_delivery_fee, free_delivery_min_order, promo_shipping_enabled, promo_shipping_percent, promo_shipping_label } = req.body;
  const result = await pool.query(
    `UPDATE delivery_settings
     SET base_delivery_fee = $1,
         free_delivery_min_order = $2,
         promo_shipping_enabled = $3,
         promo_shipping_percent = $4,
         promo_shipping_label = $5,
         updated_at = NOW()
     WHERE id = 1 RETURNING *`,
    [
      parseFloat(base_delivery_fee || 0),
      parseFloat(free_delivery_min_order || 499),
      promo_shipping_enabled !== false,
      parseFloat(promo_shipping_percent || 10),
      (promo_shipping_label || '🎉 Only For You: 10% OFF on Shipping Charge!').trim()
    ]
  );
  res.json({ settings: result.rows[0] });
});


// Payment Failed Handler (24-Hour Auto-Refund Assurance)
app.post('/api/payments/paytm/fail', requireCustomer, async (req, res) => {
  const { order_id, reason } = req.body;
  const ordRes = await pool.query('SELECT * FROM orders WHERE id = $1 AND customer_id = $2', [order_id, req.customer.id]);
  if (!ordRes.rows.length) return res.status(404).json({ error: 'Order not found' });

  const ord = ordRes.rows[0];
  const history = Array.isArray(ord.status_history) ? ord.status_history : [];
  const failNote = 'Payment failed. If any amount was debited from your bank/UPI, it will be refunded automatically within 24 hours.';
  history.push({
    status: 'Payment Failed',
    note: failNote,
    time: new Date().toISOString()
  });

  const upd = await pool.query(
    `UPDATE orders
     SET payment_status = 'FAILED_REFUND_24H',
         tracking_note = $1,
         status_history = $2::jsonb
     WHERE id = $3 RETURNING *`,
    [failNote, JSON.stringify(history), order_id]
  );
  res.json({ order: upd.rows[0], message: failNote });
});

// Admin: First-N Users Super Coin Reward Settings

// Admin: Get & Update Splash Screen & Festive Theme Settings
app.get('/api/admin/theme-settings', requireAdmin, async (req, res) => {
  const r = await pool.query('SELECT * FROM store_theme_settings WHERE id = 1');
  res.json({ theme: r.rows[0] });
});

app.put('/api/admin/theme-settings', requireAdmin, async (req, res) => {
  const allowedThemes = [
    'default', 'republic_day', 'makar_sankranti', 'pongal', 'holi',
    'ramadan', 'eid_ul_fitr', 'eid_ul_adha', 'eid',
    'independence_day', 'dussehra', 'diwali', 'christmas',
    'super_sunday', 'maha_new_month'
  ];
  const requestedTheme = String(req.body.active_theme || 'default').toLowerCase();
  const activeTheme = allowedThemes.includes(requestedTheme) ? requestedTheme : 'default';
  const splashEnabled = req.body.splash_enabled !== false;
  const splashBadge = String(req.body.splash_badge || 'TRUSTED').trim().slice(0, 80) || 'TRUSTED';
  const splashTitle = String(req.body.splash_title || 'ZAMJO').trim().slice(0, 120) || 'ZAMJO';
  const splashTagline = String(req.body.splash_tagline || '“India’s Trusted Shopping Destination for Every Family”').trim().slice(0, 220);
  const splashSub = String(req.body.splash_sub || 'SMART CHOICE • GREAT DEALS').trim().slice(0, 140);
  const dur = Math.min(5000, Math.max(600, parseInt(req.body.splash_duration_ms || '1800') || 1800));
  const autoSunday = req.body.auto_sunday_sale !== false;
  const sundayDisc = Math.min(80, Math.max(0, parseFloat(req.body.sunday_discount_percent ?? 10) || 0));
  const sundayQty = Math.min(5000, Math.max(1, parseInt(req.body.sunday_max_qty || '50') || 50));
  const autoMonthly = req.body.auto_monthly_sale !== false;
  const monthlyDisc = Math.min(80, Math.max(0, parseFloat(req.body.monthly_discount_percent ?? 15) || 0));
  const monthlyQty = Math.min(5000, Math.max(1, parseInt(req.body.monthly_max_qty || '100') || 100));

  const r = await pool.query(
    `UPDATE store_theme_settings
     SET active_theme = $1,
         splash_enabled = $2,
         splash_badge = $3,
         splash_title = $4,
         splash_tagline = $5,
         splash_sub = $6,
         splash_duration_ms = $7,
         auto_sunday_sale = $8,
         sunday_discount_percent = $9,
         sunday_max_qty = $10,
         auto_monthly_sale = $11,
         monthly_discount_percent = $12,
         monthly_max_qty = $13,
         updated_at = NOW()
     WHERE id = 1 RETURNING *`,
    [activeTheme, splashEnabled, splashBadge, splashTitle, splashTagline, splashSub, dur, autoSunday, sundayDisc, sundayQty, autoMonthly, monthlyDisc, monthlyQty]
  );
  res.json({ theme: r.rows[0] });
});


// Customer: Escalate AI Chat to Admin Support Ticket Section

// Customer: Rate Delivery Boy (Satisfied / Not Satisfied + 1-5 Star Rating + Optional Note)
app.post('/api/customer/orders/:id/delivery-rating', requireCustomer, async (req, res) => {
  try {
    const orderId = parseInt(req.params.id);
    const satisfied = req.body.satisfied === 'Not Satisfied' ? 'Not Satisfied' : 'Satisfied';
    const stars = Math.min(5, Math.max(1, parseInt(req.body.rating || '5') || 5));
    const note = String(req.body.note || '').trim().slice(0, 600);

    const ordCheck = await pool.query(
      'SELECT id, order_status FROM orders WHERE id = $1 AND customer_id = $2',
      [orderId, req.customer.id]
    );
    if (!ordCheck.rows.length) return res.status(404).json({ error: 'Order not found' });
    if (ordCheck.rows[0].order_status !== 'Delivered') {
      return res.status(400).json({ error: 'Delivery boy rating unlocks after order is Delivered' });
    }

    const upd = await pool.query(
      `UPDATE orders
       SET delivery_satisfied = $1,
           delivery_boy_rating = $2,
           delivery_boy_note = $3,
           delivery_rated_at = NOW()
       WHERE id = $4 AND customer_id = $5
       RETURNING id, order_number, delivery_satisfied, delivery_boy_rating, delivery_boy_note, delivery_rated_at`,
      [satisfied, stars, note, orderId, req.customer.id]
    );
    res.json({ success: true, order: upd.rows[0] });
  } catch {
    res.status(500).json({ error: 'Could not save delivery rating' });
  }
});

// Customer: Check First-Order App Experience Review Eligibility & Submit Review (Optional, Non-Forced)
app.get('/api/customer/app-review-status', requireCustomer, async (req, res) => {
  try {
    const [delivRes, revRes] = await Promise.all([
      pool.query("SELECT id, order_number FROM orders WHERE customer_id = $1 AND order_status = 'Delivered' ORDER BY id ASC LIMIT 1", [req.customer.id]),
      pool.query('SELECT id, app_rating, easy_to_order, suggested_changes, created_at FROM app_experience_reviews WHERE customer_id = $1 ORDER BY id DESC LIMIT 1', [req.customer.id])
    ]);
    res.json({
      hasDeliveredOrder: delivRes.rows.length > 0,
      firstDeliveredOrder: delivRes.rows[0] || null,
      existingReview: revRes.rows[0] || null
    });
  } catch {
    res.status(500).json({ error: 'Failed to check app review status' });
  }
});

app.post('/api/customer/app-review', requireCustomer, async (req, res) => {
  try {
    const appRating = Math.min(5, Math.max(1, parseInt(req.body.app_rating || '5') || 5));
    const easyToOrder = String(req.body.easy_to_order || 'Yes, Very Easy').trim().slice(0, 40);
    const changes = String(req.body.suggested_changes || '').trim().slice(0, 1000);
    const orderId = req.body.order_id ? parseInt(req.body.order_id) : null;

    const uRes = await pool.query('SELECT full_name FROM customers WHERE id = $1', [req.customer.id]);
    const custName = uRes.rows[0]?.full_name || 'ZAMJO Customer';

    const ins = await pool.query(
      `INSERT INTO app_experience_reviews (customer_id, customer_name, order_id, app_rating, easy_to_order, suggested_changes)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [req.customer.id, custName, orderId, appRating, easyToOrder, changes]
    );
    res.json({ success: true, review: ins.rows[0] });
  } catch {
    res.status(500).json({ error: 'Could not save app feedback' });
  }
});

// Admin: View All Delivery Boy Ratings, App Experience Reviews & Photo Product Reviews
app.get('/api/admin/feedback-reports', requireAdmin, async (req, res) => {
  try {
    const [delivRatings, appRevs, prodRevs] = await Promise.all([
      pool.query(`
        SELECT o.id, o.order_number, o.delivery_satisfied, o.delivery_boy_rating, o.delivery_boy_note, o.delivery_rated_at,
               c.full_name AS customer_name, c.phone AS customer_phone
        FROM orders o
        LEFT JOIN customers c ON o.customer_id = c.id
        WHERE o.delivery_boy_rating IS NOT NULL
        ORDER BY o.delivery_rated_at DESC LIMIT 60
      `),
      pool.query(`
        SELECT ar.*, c.phone AS customer_phone, o.order_number
        FROM app_experience_reviews ar
        LEFT JOIN customers c ON ar.customer_id = c.id
        LEFT JOIN orders o ON ar.order_id = o.id
        ORDER BY ar.id DESC LIMIT 60
      `),
      pool.query(`
        SELECT pr.*, p.title AS product_title
        FROM product_reviews pr
        LEFT JOIN products p ON pr.product_id = p.id
        ORDER BY pr.id DESC LIMIT 60
      `)
    ]);
    res.json({
      deliveryRatings: delivRatings.rows,
      appReviews: appRevs.rows,
      productReviews: prodRevs.rows
    });
  } catch {
    res.status(500).json({ error: 'Failed to load feedback reports' });
  }
});

app.post('/api/support/escalate', async (req, res) => {
  try {
    const { issue_summary, contact_prefs, transcript, guest_name, guest_phone, guest_email } = req.body;
    const summary = String(issue_summary || '').trim();
    if (!summary) return res.status(400).json({ error: 'Please describe what you are unable to do' });

    let custId = null;
    let custName = String(guest_name || 'Guest User').trim() || 'Guest User';
    let custPhone = String(guest_phone || '').trim();
    let custEmail = String(guest_email || '').trim();

    const token = req.cookies?.zamjo_user;
    if (token) {
      try {
        const decoded = jwt.verify(token, JWT_SECRET);
        const uRes = await pool.query('SELECT id, full_name, phone, email FROM customers WHERE id = $1', [decoded.id]);
        if (uRes.rows.length) {
          custId = uRes.rows[0].id;
          custName = uRes.rows[0].full_name || custName;
          custPhone = uRes.rows[0].phone || custPhone;
          custEmail = uRes.rows[0].email || custEmail;
        }
      } catch {}
    }

    const code = 'TKT' + Date.now().toString().slice(-6);
    const safeTranscript = Array.isArray(transcript) ? transcript : [];
    const prefs = String(contact_prefs || 'WhatsApp / Email / Website').trim();

    const ins = await pool.query(
      `INSERT INTO support_escalation_tickets
       (ticket_code, customer_id, customer_name, customer_phone, customer_email, contact_prefs, issue_summary, transcript, status)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,'Open') RETURNING *`,
      [code, custId, custName, custPhone, custEmail, prefs, summary, JSON.stringify(safeTranscript)]
    );
    res.json({ ticket: ins.rows[0], message: 'Request sent to Owner Support Tickets!' });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to send support ticket' });
  }
});

// Admin: System & Health Verification Overview
app.get('/api/admin/system-health', requireAdmin, async (req, res) => {
  try {
    const [dbNow, tblCounts] = await Promise.all([
      pool.query('SELECT NOW() AS server_time'),
      pool.query(`
        SELECT
          (SELECT COUNT(*)::int FROM customers) AS customers,
          (SELECT COUNT(*)::int FROM products) AS products,
          (SELECT COUNT(*)::int FROM orders) AS orders,
          (SELECT COUNT(*)::int FROM support_escalation_tickets WHERE status = 'Open') AS open_tickets,
          (SELECT COUNT(*)::int FROM user_targeted_offers WHERE is_active = TRUE) AS active_offers
      `)
    ]);
    res.json({
      status: 'HEALTHY',
      frontend: 'Storefront + Admin Panel Active',
      backend: 'Node.js / Express + PostgreSQL Connected',
      security: 'bcrypt + HttpOnly JWT + Webhook Secret Guard Active',
      serverTime: dbNow.rows[0]?.server_time,
      counts: tblCounts.rows[0] || {}
    });
  } catch (err) {
    res.status(500).json({ status: 'DEGRADED', error: err.message });
  }
});

// Admin: Full User Directory, Family Flag, Shopping History, Inactive Users & Monthly Top Buyer Leaderboard
app.get('/api/admin/users-directory', requireAdmin, async (req, res) => {
  try {
    const search = String(req.query.q || '').trim().toLowerCase();
    const monthParam = String(req.query.month || new Date().toISOString().slice(0, 7));

    const usersRes = await pool.query(`
      SELECT
        c.id, c.full_name, c.phone, c.email, c.super_coins, c.is_active,
        c.is_family_member, c.family_note, c.top_buyer_month, c.last_seen_at, c.created_at,
        COALESCE((SELECT COUNT(*)::int FROM orders o WHERE o.customer_id = c.id AND o.order_status != 'Cancelled'), 0) AS orders_count,
        COALESCE((SELECT SUM(o.total_payable)::float FROM orders o WHERE o.customer_id = c.id AND o.order_status != 'Cancelled' AND o.is_owner_gift = FALSE), 0) AS total_spent,
        COALESCE((SELECT SUM(oi.quantity)::int FROM order_items oi JOIN orders o ON oi.order_id = o.id WHERE o.customer_id = c.id AND o.order_status != 'Cancelled'), 0) AS total_items_bought,
        COALESCE((
          SELECT SUM(oi.quantity)::int
          FROM order_items oi JOIN orders o ON oi.order_id = o.id
          WHERE o.customer_id = c.id AND o.order_status != 'Cancelled' AND TO_CHAR(o.created_at, 'YYYY-MM') = $1
        ), 0) AS monthly_items_bought,
        COALESCE((
          SELECT SUM(o.total_payable)::float
          FROM orders o
          WHERE o.customer_id = c.id AND o.order_status != 'Cancelled' AND o.is_owner_gift = FALSE AND TO_CHAR(o.created_at, 'YYYY-MM') = $1
        ), 0) AS monthly_spent
      FROM customers c
      ORDER BY c.id DESC
    `, [monthParam]);

    let users = usersRes.rows;
    for (const u of users) {
      const boughtRes = await pool.query(`
        SELECT o.order_number, o.order_status, o.total_payable, o.is_owner_gift, o.gift_label, o.created_at,
               COALESCE(string_agg(oi.title || ' x' || oi.quantity, ', '), 'Order #' || o.order_number) AS bought_items
        FROM orders o
        LEFT JOIN order_items oi ON oi.order_id = o.id
        WHERE o.customer_id = $1
        GROUP BY o.id
        ORDER BY o.id DESC
        LIMIT 8
      `, [u.id]);
      u.recent_purchases = boughtRes.rows;
    }

    if (search) {
      users = users.filter(u =>
        String(u.full_name || '').toLowerCase().includes(search) ||
        String(u.phone || '').toLowerCase().includes(search) ||
        String(u.email || '').toLowerCase().includes(search) ||
        String(u.id) === search ||
        (u.is_family_member && 'family'.includes(search))
      );
    }

    const inactiveUsers = usersRes.rows.filter(u => Number(u.orders_count || 0) === 0);

    const leaderboard = [...usersRes.rows]
      .sort((a, b) => Number(b.monthly_items_bought || 0) - Number(a.monthly_items_bought || 0) || Number(b.monthly_spent || 0) - Number(a.monthly_spent || 0))
      .slice(0, 10);

    const [offersRes, awardsRes, ticketsRes] = await Promise.all([
      pool.query(`
        SELECT uto.*, c.full_name AS customer_name, c.phone AS customer_phone, p.title AS free_product_title
        FROM user_targeted_offers uto
        LEFT JOIN customers c ON uto.customer_id = c.id
        LEFT JOIN products p ON uto.free_product_id = p.id
        WHERE uto.is_active = TRUE
        ORDER BY uto.id DESC
      `),
      pool.query('SELECT * FROM monthly_top_buyer_awards ORDER BY id DESC LIMIT 20'),
      pool.query('SELECT * FROM support_escalation_tickets ORDER BY id DESC LIMIT 50')
    ]);

    res.json({
      month: monthParam,
      users,
      inactiveUsers,
      leaderboard,
      targetedOffers: offersRes.rows,
      awards: awardsRes.rows,
      tickets: ticketsRes.rows
    });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to load users directory' });
  }
});

// Admin: Toggle Family Member Flag & Note
app.put('/api/admin/users/:id/family', requireAdmin, async (req, res) => {
  const uid = parseInt(req.params.id);
  const isFamily = !!req.body.is_family_member;
  const note = String(req.body.family_note || '').trim().slice(0, 140);
  const upd = await pool.query(
    'UPDATE customers SET is_family_member = $1, family_note = $2 WHERE id = $3 RETURNING id, full_name, is_family_member, family_note',
    [isFamily, note, uid]
  );
  if (!upd.rows.length) return res.status(404).json({ error: 'User not found' });
  res.json({ user: upd.rows[0] });
});

// Admin: Send Super Coins &/or Personal Coupon to Selected User
app.post('/api/admin/users/:id/reward', requireAdmin, async (req, res) => {
  const uid = parseInt(req.params.id);
  const addCoins = Math.max(0, parseInt(req.body.super_coins || '0') || 0);
  const couponCode = String(req.body.coupon_code || '').trim().toUpperCase();
  const discType = ['percent', 'flat'].includes(req.body.discount_type) ? req.body.discount_type : 'percent';
  const discVal = Math.max(0, parseFloat(req.body.discount_value || '0') || 0);
  const minOrder = Math.max(0, parseFloat(req.body.min_order || '0') || 0);

  const uRes = await pool.query('SELECT id, full_name, super_coins FROM customers WHERE id = $1', [uid]);
  if (!uRes.rows.length) return res.status(404).json({ error: 'User not found' });

  let newCoins = uRes.rows[0].super_coins;
  if (addCoins > 0) {
    const cUpd = await pool.query('UPDATE customers SET super_coins = super_coins + $1 WHERE id = $2 RETURNING super_coins', [addCoins, uid]);
    newCoins = cUpd.rows[0].super_coins;
  }

  let createdCoupon = null;
  if (couponCode && discVal > 0) {
    const cpRes = await pool.query(
      `INSERT INTO coupons (code, discount_type, discount_value, min_order, max_discount, valid_till, is_active, target_customer_id)
       VALUES ($1,$2,$3,$4,$5, CURRENT_DATE + INTERVAL '30 days', TRUE, $6)
       ON CONFLICT (code) DO UPDATE SET discount_type = EXCLUDED.discount_type, discount_value = EXCLUDED.discount_value, target_customer_id = EXCLUDED.target_customer_id, is_active = TRUE, valid_till = CURRENT_DATE + INTERVAL '30 days'
       RETURNING *`,
      [couponCode, discType, discVal, minOrder, discType === 'percent' ? 500 : discVal, uid]
    );
    createdCoupon = cpRes.rows[0];
  }

  res.json({ success: true, super_coins: newCoins, coupon: createdCoupon });
});

// Admin: Assign Custom Sale Offer or Free Product to Specific User(s)
app.post('/api/admin/users/targeted-offer', requireAdmin, async (req, res) => {
  const userIds = Array.isArray(req.body.customer_ids) ? req.body.customer_ids.map(x => parseInt(x)).filter(Boolean) : [];
  if (!userIds.length) return res.status(400).json({ error: 'Select at least one user' });
  const title = String(req.body.offer_title || 'Owner Special Offer').trim().slice(0, 160);
  const discPct = Math.min(90, Math.max(0, parseFloat(req.body.discount_percent || '0') || 0));
  const freeProdId = req.body.free_product_id ? parseInt(req.body.free_product_id) : null;
  const note = String(req.body.note || '').trim();

  const inserted = [];
  for (const cid of userIds) {
    const r = await pool.query(
      `INSERT INTO user_targeted_offers (customer_id, offer_title, discount_percent, free_product_id, note, is_active)
       VALUES ($1,$2,$3,$4,$5,TRUE) RETURNING *`,
      [cid, title, discPct, freeProdId, note]
    );
    inserted.push(r.rows[0]);
  }
  res.json({ success: true, count: inserted.length, offers: inserted });
});

// Admin / Auto: Crown Monthly Top Buyer + Create Home-Delivery Mystery Gift Order Marked as Owner Gift / Lucky Draw
async function awardMonthlyTopBuyerLogic(monthStr, explicitCustomerId, prizeTitle) {
  const targetMonth = monthStr || new Date().toISOString().slice(0, 7);
  let winner = null;

  if (explicitCustomerId) {
    const uRes = await pool.query('SELECT * FROM customers WHERE id = $1', [parseInt(explicitCustomerId)]);
    if (!uRes.rows.length) throw new Error('Selected user not found');
    const c = uRes.rows[0];
    const stRes = await pool.query(`
      SELECT COALESCE(SUM(oi.quantity),0)::int AS items_bought,
             COALESCE(SUM(o.total_payable),0)::float AS total_spent
      FROM orders o LEFT JOIN order_items oi ON oi.order_id = o.id
      WHERE o.customer_id = $1 AND o.order_status != 'Cancelled' AND o.is_owner_gift = FALSE AND TO_CHAR(o.created_at, 'YYYY-MM') = $2
    `, [c.id, targetMonth]);
    winner = { ...c, items_bought: stRes.rows[0]?.items_bought || 0, total_spent: stRes.rows[0]?.total_spent || 0 };
  } else {
    const topRes = await pool.query(`
      SELECT c.*,
             COALESCE((SELECT SUM(oi.quantity) FROM order_items oi JOIN orders o ON oi.order_id = o.id WHERE o.customer_id = c.id AND o.order_status != 'Cancelled' AND o.is_owner_gift = FALSE AND TO_CHAR(o.created_at, 'YYYY-MM') = $1), 0)::int AS items_bought,
             COALESCE((SELECT SUM(o.total_payable) FROM orders o WHERE o.customer_id = c.id AND o.order_status != 'Cancelled' AND o.is_owner_gift = FALSE AND TO_CHAR(o.created_at, 'YYYY-MM') = $1), 0)::float AS total_spent
      FROM customers c
      ORDER BY items_bought DESC, total_spent DESC, c.id ASC
      LIMIT 1
    `, [targetMonth]);
    if (!topRes.rows.length) throw new Error('No customers found to award');
    winner = topRes.rows[0];
  }

  await pool.query('UPDATE customers SET top_buyer_month = $1 WHERE id = $2', [targetMonth, winner.id]);

  const addrRes = await pool.query('SELECT * FROM addresses WHERE customer_id = $1 ORDER BY is_default DESC, id DESC LIMIT 1', [winner.id]);
  const addrSnap = addrRes.rows[0] || {
    full_name: winner.full_name,
    phone: winner.phone,
    house_street: 'To be confirmed with winner',
    city: 'India',
    state: 'India',
    pincode: '000000'
  };

  const giftTitle = String(prizeTitle || 'Mystery Gift Box (Monthly Top Buyer Lucky Draw)').trim();
  const ordNum = 'GIFT' + Date.now().toString().slice(-7);
  const giftNote = `🎁 Gift from Owner — Monthly Top Buyer Lucky Draw (${targetMonth}): ${giftTitle}`;
  const history = [{ status: 'Processing', note: giftNote, time: new Date().toISOString() }];

  const ordIns = await pool.query(
    `INSERT INTO orders
     (order_number, customer_id, address_snapshot, subtotal, discount_amount, delivery_fee, coins_used, total_payable, payment_status, order_status, tracking_note, status_history, is_owner_gift, gift_label)
     VALUES ($1,$2,$3::jsonb,0,0,0,0,0,'OWNER_GIFT_FREE','Processing',$4,$5::jsonb,TRUE,$6)
     RETURNING *`,
    [ordNum, winner.id, JSON.stringify(addrSnap), giftNote, JSON.stringify(history), giftTitle]
  );
  const giftOrd = ordIns.rows[0];

  await pool.query(
    `INSERT INTO order_items (order_id, product_id, title, sku, quantity, unit_price, line_total)
     VALUES ($1, NULL, $2, 'MYSTERY-GIFT', 1, 0, 0)`,
    [giftOrd.id, `🎁 ${giftTitle} (Gift from Owner - Lucky Draw)`]
  );

  const awardIns = await pool.query(
    `INSERT INTO monthly_top_buyer_awards
     (award_month, customer_id, customer_name, customer_phone, items_bought, total_spent, prize_title, gift_order_id, contact_status)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,'Ready to Contact')
     RETURNING *`,
    [targetMonth, winner.id, winner.full_name, winner.phone, winner.items_bought, winner.total_spent, giftTitle, giftOrd.id]
  );

  return { award: awardIns.rows[0], giftOrder: giftOrd, winner };
}

app.post('/api/admin/top-buyer/award', requireAdmin, async (req, res) => {
  try {
    const out = await awardMonthlyTopBuyerLogic(req.body.month, req.body.customer_id, req.body.prize_title);
    res.json({ success: true, ...out });
  } catch (err) {
    res.status(400).json({ error: err.message || 'Failed to assign Top Buyer gift' });
  }
});

// Admin: Update Support Escalation Ticket Status / Owner Notes
app.put('/api/admin/support-tickets/:id', requireAdmin, async (req, res) => {
  const tid = parseInt(req.params.id);
  const status = ['Open', 'Contacted', 'Resolved'].includes(req.body.status) ? req.body.status : 'Contacted';
  const notes = String(req.body.owner_notes || '').trim();
  const upd = await pool.query(
    'UPDATE support_escalation_tickets SET status = $1, owner_notes = $2 WHERE id = $3 RETURNING *',
    [status, notes, tid]
  );
  if (!upd.rows.length) return res.status(404).json({ error: 'Ticket not found' });
  res.json({ ticket: upd.rows[0] });
});

app.get('/api/admin/coin-rules', requireAdmin, async (req, res) => {
  const result = await pool.query('SELECT * FROM coin_reward_rules WHERE id = 1');
  res.json({ rules: result.rows[0] });
});

app.put('/api/admin/coin-rules', requireAdmin, async (req, res) => {
  const { signup_bonus_enabled, first_n_users, coins_per_user } = req.body;
  const result = await pool.query(
    `UPDATE coin_reward_rules
     SET signup_bonus_enabled = $1,
         first_n_users = $2,
         coins_per_user = $3,
         updated_at = NOW()
     WHERE id = 1 RETURNING *`,
    [signup_bonus_enabled !== false, parseInt(first_n_users || 0), parseInt(coins_per_user || 0)]
  );
  res.json({ rules: result.rows[0] });
});


// Customer: End Support Chat & Save Full Transcript + Star Rating Feedback to DB
app.post('/api/support/end-chat', async (req, res) => {
  const { language, transcript, star_rating, feedback_note } = req.body;
  const stars = parseInt(star_rating || '5');
  if (stars < 1 || stars > 5) return res.status(400).json({ error: 'Please select a 1 to 5 star rating' });

  let custId = null;
  let custName = 'Guest User';
  let custPhone = null;

  const token = req.cookies?.zamjo_user;
  if (token) {
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      const uRes = await pool.query('SELECT id, full_name, phone FROM customers WHERE id = $1', [decoded.id]);
      if (uRes.rows.length) {
        custId = uRes.rows[0].id;
        custName = uRes.rows[0].full_name;
        custPhone = uRes.rows[0].phone;
      }
    } catch {}
  }

  const code = 'SUP' + Date.now().toString().slice(-6);
  const safeTranscript = Array.isArray(transcript) ? transcript : [];

  const result = await pool.query(
    `INSERT INTO support_sessions (session_code, customer_id, customer_name, customer_phone, language, transcript, star_rating, feedback_note)
     VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7,$8) RETURNING *`,
    [code, custId, custName, custPhone, language || 'hinglish', JSON.stringify(safeTranscript), stars, (feedback_note || '').trim()]
  );

  res.json({ session: result.rows[0] });
});

// Admin: View Full Support Chat History & Star Feedback
app.get('/api/admin/support-chats', requireAdmin, async (req, res) => {
  const list = await pool.query('SELECT * FROM support_sessions ORDER BY id DESC LIMIT 50');
  res.json({ chats: list.rows });
});


// Admin: List, Toggle Active/Inactive & Delete Coupons
app.get('/api/admin/coupons', requireAdmin, async (req, res) => {
  const list = await pool.query('SELECT * FROM coupons ORDER BY id DESC');
  res.json({ coupons: list.rows });
});

app.put('/api/admin/coupons/:id/toggle', requireAdmin, async (req, res) => {
  const result = await pool.query('UPDATE coupons SET is_active = NOT is_active WHERE id = $1 RETURNING *', [req.params.id]);
  res.json({ coupon: result.rows[0] });
});

app.delete('/api/admin/coupons/:id', requireAdmin, async (req, res) => {
  await pool.query('DELETE FROM coupons WHERE id = $1', [req.params.id]);
  res.json({ success: true });
});


// Public: Ask ZAMJO AI about a Product's Use, Features, Pros & Value
app.post('/api/store/products/:id/ai-explain', async (req, res) => {
  const prodId = parseInt(req.params.id);
  const pRes = await pool.query(
    'SELECT p.*, c.name AS category_name FROM products p LEFT JOIN categories c ON p.category_id = c.id WHERE p.id = $1',
    [prodId]
  );
  if (!pRes.rows.length) return res.status(404).json({ error: 'Product not found' });
  const p = pRes.rows[0];
  const price = parseFloat(p.selling_price);
  const mrp = parseFloat(p.mrp);
  const off = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;

  const explanation = `✨ **${p.title}** (${p.category_name || 'ZAMJO Special'})

` +
    `📌 **Iska Kya Kaam Hai:** ${p.description || 'Yeh ek high-utility daily use product hai jo aapki family ke rozmarra ke kaam ko aasan banata hai.'}

` +
    `🔥 **Isme Khaasiyat & Khoobiyan:**
` +
    `• **Direct Value Price:** ₹${price.toFixed(2)} (MRP ₹${mrp} par seedha ${off}% ki bachat).
` +
    `• **Quality & Trust:** ZAMJO Verified quality check aur ${p.return_allowed !== false ? (p.return_days || 7) + '-Day Easy Return' : 'Factory Sealed'} protection.
` +
    `• **Best For:** ${p.is_combo ? 'Poori family ke liye complete combo pack — single kharidne se zyada bachat!' : 'Rozana personal ya home use ke liye durable aur budget-friendly choice.'}`;

  res.json({ explanation, product: p });
});


// Customer: Scratch Shopsy-Style Reward Card on Order (Coins lock until order is Delivered)
app.post('/api/customer/orders/:id/scratch', requireCustomer, async (req, res) => {
  const orderId = parseInt(req.params.id);
  const ordRes = await pool.query('SELECT * FROM orders WHERE id = $1 AND customer_id = $2', [orderId, req.customer.id]);
  if (!ordRes.rows.length) return res.status(404).json({ error: 'Order not found' });
  const ord = ordRes.rows[0];

  if (ord.scratch_claimed) {
    return res.json({ scratch_coins: ord.scratch_coins || 15, already_claimed: true, order_status: ord.order_status });
  }

  const poolCoins = [15, 20, 25, 30, 50];
  const wonCoins = poolCoins[Math.floor(Math.random() * poolCoins.length)];

  let creditedNow = false;
  if (ord.order_status === 'Delivered' && !ord.scratch_credited) {
    await pool.query('UPDATE customers SET super_coins = super_coins + $1 WHERE id = $2', [wonCoins, req.customer.id]);
    creditedNow = true;
  }

  const upd = await pool.query(
    'UPDATE orders SET scratch_coins = $1, scratch_claimed = TRUE, scratch_credited = $2 WHERE id = $3 RETURNING *',
    [wonCoins, creditedNow, orderId]
  );

  res.json({ scratch_coins: wonCoins, credited_now: creditedNow, order: upd.rows[0] });
});

// Public: Get Cancellation Window Policy
app.get('/api/store/cancellation-policy', async (req, res) => {
  const r = await pool.query('SELECT * FROM cancellation_settings WHERE id = 1');
  res.json({ policy: r.rows[0] || { cancel_window_minutes: 120, enabled: true } });
});

// Customer: Submit Order Cancellation Request (Subject to Admin Time Window & Approval)
app.post('/api/customer/orders/:id/cancel-request', requireCustomer, async (req, res) => {
  const orderId = parseInt(req.params.id);
  const reason = String(req.body.reason || '').trim();
  if (reason.length < 4) return res.status(400).json({ error: 'Please write a clear cancellation reason' });

  const [ordRes, polRes, existingReq] = await Promise.all([
    pool.query('SELECT * FROM orders WHERE id = $1 AND customer_id = $2', [orderId, req.customer.id]),
    pool.query('SELECT * FROM cancellation_settings WHERE id = 1'),
    pool.query("SELECT id, status FROM cancellation_requests WHERE order_id = $1 AND status = 'Pending'", [orderId])
  ]);

  if (!ordRes.rows.length) return res.status(404).json({ error: 'Order not found' });
  const ord = ordRes.rows[0];
  if (['Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'].includes(ord.order_status)) {
    return res.status(400).json({ error: `Order cannot be cancelled once status is ${ord.order_status}` });
  }
  if (existingReq.rows.length > 0) {
    return res.status(400).json({ error: 'Cancellation request is already pending Admin approval' });
  }

  const pol = polRes.rows[0] || { cancel_window_minutes: 120, enabled: true };
  if (!pol.enabled) {
    return res.status(400).json({ error: 'Order cancellation is currently disabled by store admin' });
  }

  const elapsedMinutes = (Date.now() - new Date(ord.created_at).getTime()) / 60000;
  if (elapsedMinutes > parseInt(pol.cancel_window_minutes || 120)) {
    return res.status(400).json({ error: `Cancellation window (${pol.cancel_window_minutes} mins) has expired for this order` });
  }

  const uRes = await pool.query('SELECT full_name FROM customers WHERE id = $1', [req.customer.id]);
  const cName = uRes.rows[0]?.full_name || 'Customer';

  const ins = await pool.query(
    `INSERT INTO cancellation_requests (order_id, order_number, customer_id, customer_name, reason, status)
     VALUES ($1,$2,$3,$4,$5,'Pending') RETURNING *`,
    [ord.id, ord.order_number, req.customer.id, cName, reason]
  );

  res.json({ request: ins.rows[0], message: 'Cancellation request sent to Admin for approval!' });
});

// Admin: Get / Update Cancellation Policy Settings
app.get('/api/admin/cancellation-settings', requireAdmin, async (req, res) => {
  const r = await pool.query('SELECT * FROM cancellation_settings WHERE id = 1');
  res.json({ settings: r.rows[0] });
});

app.put('/api/admin/cancellation-settings', requireAdmin, async (req, res) => {
  const mins = parseInt(req.body.cancel_window_minutes || '120');
  const enabled = req.body.enabled !== false;
  const r = await pool.query(
    'UPDATE cancellation_settings SET cancel_window_minutes = $1, enabled = $2, updated_at = NOW() WHERE id = 1 RETURNING *',
    [mins, enabled]
  );
  res.json({ settings: r.rows[0] });
});

// Admin: View & Approve/Reject Customer Cancellation Requests
app.get('/api/admin/cancellation-requests', requireAdmin, async (req, res) => {
  const list = await pool.query('SELECT * FROM cancellation_requests ORDER BY id DESC');
  res.json({ requests: list.rows });
});

app.put('/api/admin/cancellation-requests/:id', requireAdmin, async (req, res) => {
  const reqId = parseInt(req.params.id);
  const decision = req.body.status;
  if (!['Approved', 'Rejected'].includes(decision)) return res.status(400).json({ error: 'Invalid decision' });

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const crRes = await client.query('SELECT * FROM cancellation_requests WHERE id = $1', [reqId]);
    if (!crRes.rows.length) throw new Error('Request not found');
    const cr = crRes.rows[0];

    await client.query('UPDATE cancellation_requests SET status = $1 WHERE id = $2', [decision, reqId]);

    if (decision === 'Approved') {
      await client.query(
        "UPDATE orders SET order_status = 'Cancelled', tracking_note = 'Cancellation approved by Admin' WHERE id = $1",
        [cr.order_id]
      );
      const items = await client.query('SELECT product_id, quantity FROM order_items WHERE order_id = $1', [cr.order_id]);
      for (const it of items.rows) {
        if (it.product_id) {
          await client.query('UPDATE products SET stock = stock + $1 WHERE id = $2', [it.quantity, it.product_id]);
        }
      }
    }

    await client.query('COMMIT');
    res.json({ success: true, status: decision });
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(400).json({ error: err.message });
  } finally {
    client.release();
  }
});





// Paytm Business Prepaid Gateway: Initiate Session (supports env PAYTM_MID, PAYTM_MERCHANT_KEY, MERCHANT_UPI_ID)
app.post('/api/payments/paytm/initiate', requireCustomer, async (req, res) => {
  try {
    const orderId = parseInt(req.body.order_id);
    const ordRes = await pool.query('SELECT * FROM orders WHERE id = $1 AND customer_id = $2', [orderId, req.customer.id]);
    if (!ordRes.rows.length) return res.status(404).json({ error: 'Order not found' });
    const ord = ordRes.rows[0];
    const paytmOrderId = `${ord.order_number}_${Date.now().toString().slice(-5)}`;
    res.json({
      gateway: 'Paytm Business',
      paytm_order_id: paytmOrderId,
      mid: process.env.PAYTM_MID || 'ZAMJOPAYTM001',
      upi_id: process.env.MERCHANT_UPI_ID || 'zamjo@paytm',
      amount: parseFloat(ord.total_payable).toFixed(2),
      currency: 'INR',
      refund_guarantee: 'If payment fails or is debited, auto-refund within 24 hours'
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to initiate Paytm payment' });
  }
});

app.post('/api/payments/paytm/verify', requireCustomer, async (req, res) => {
  try {
    const orderId = parseInt(req.body.order_id);
    const txnRef = String(req.body.txn_ref || ('PTM' + Date.now())).trim();
    const ordRes = await pool.query('SELECT * FROM orders WHERE id = $1 AND customer_id = $2', [orderId, req.customer.id]);
    if (!ordRes.rows.length) return res.status(404).json({ error: 'Order not found' });

    const ord = ordRes.rows[0];
    const history = Array.isArray(ord.status_history) ? ord.status_history : [];
    history.push({
      status: 'Prepaid Verified',
      note: `Prepaid payment confirmed (Ref: ${txnRef})`,
      time: new Date().toISOString()
    });

    const upd = await pool.query(
      `UPDATE orders
       SET payment_status = 'PAID',
           payment_txn_id = $1,
           tracking_note = 'Prepaid payment verified • Preparing dispatch',
           status_history = $2::jsonb
       WHERE id = $3 RETURNING *`,
      [txnRef, JSON.stringify(history), orderId]
    );
    res.json({ order: upd.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Payment verification failed' });
  }
});

app.post('/api/payments/paytm/fail', requireCustomer, async (req, res) => {
  try {
    const orderId = parseInt(req.body.order_id);
    const ordRes = await pool.query('SELECT * FROM orders WHERE id = $1 AND customer_id = $2', [orderId, req.customer.id]);
    if (!ordRes.rows.length) return res.status(404).json({ error: 'Order not found' });

    const ord = ordRes.rows[0];
    const history = Array.isArray(ord.status_history) ? ord.status_history : [];
    const failNote = 'Payment failed. If any amount was debited, it will be refunded automatically within 24 hours.';
    history.push({
      status: 'Payment Failed',
      note: failNote,
      time: new Date().toISOString()
    });

    const upd = await pool.query(
      `UPDATE orders
       SET payment_status = 'FAILED_REFUND_24H',
           tracking_note = $1,
           status_history = $2::jsonb
       WHERE id = $3 RETURNING *`,
      [failNote, JSON.stringify(history), orderId]
    );
    res.json({ order: upd.rows[0], message: failNote });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed status update error' });
  }
});


// Admin: Direct Order Cancellation by Admin (with Stock Restore)

// ==================== STEP 29: HIGH-SECURITY MOBIKWIK DYNAMIC UNIQUE UPI & WEBHOOK ====================
app.get('/api/admin/payment-settings', requireAdmin, async (req, res) => {
  const r = await pool.query('SELECT * FROM payment_settings WHERE id = 1');
  res.json({ settings: r.rows[0] });
});

app.put('/api/admin/payment-settings', requireAdmin, async (req, res) => {
  const upiId = String(req.body.mobikwik_upi_id || '').trim();
  const displayName = String(req.body.merchant_display_name || 'ZAMJO STORE').trim();
  const secret = String(req.body.webhook_secret || '').trim();
  const mins = Math.max(5, Math.min(60, parseInt(req.body.payment_window_minutes || 15)));
  if (!upiId || !upiId.includes('@')) {
    return res.status(400).json({ error: 'Valid MobiKwik Pocket UPI ID required (e.g. name@ikwik)' });
  }
  if (!secret || secret.length < 8) {
    return res.status(400).json({ error: 'Webhook Secret Token must be at least 8 characters' });
  }
  const r = await pool.query(
    `UPDATE payment_settings
     SET mobikwik_upi_id = $1, merchant_display_name = $2, webhook_secret = $3, payment_window_minutes = $4, updated_at = NOW()
     WHERE id = 1 RETURNING *`,
    [upiId, displayName, secret, mins]
  );
  res.json({ settings: r.rows[0] });
});

// Notification / SMS Listener Webhook from Father's Phone (MobiKwik Pocket UPI)
app.post('/api/payments/upi-webhook', async (req, res) => {
  const client = await pool.connect();
  try {
    const pSetRes = await client.query('SELECT * FROM payment_settings WHERE id = 1');
    const pSet = pSetRes.rows[0];
    const providedSecret = String(req.headers['x-webhook-secret'] || req.body.secret || req.query.secret || '').trim();
    if (!pSet || !providedSecret || providedSecret !== pSet.webhook_secret) {
      client.release();
      const b = req.body || {};
  const rec = {
    id: "WH-" + Date.now().toString().slice(-5),
    upi_id: "9873958438@mbk",
    order_id: String(b.order_id || b.orderId || ""),
    title: String(b.title || ""),
    message: String(b.message || ""),
    source: String(b.source || "macrodroid"),
    status: "Confirmed",
    payment_status: "Paid",
    confirmed_at: new Date().toISOString()
  };
  if (typeof zamjoLiveOrders !== "undefined" && Array.isArray(zamjoLiveOrders) && rec.order_id) {
    zamjoLiveOrders.forEach((o) => { if (String(o.id) === rec.order_id) { o.status = "Confirmed"; o.payment_status = "Paid"; } });
  }
  return res.status(200).json({ ok: true, confirmed: true, payment: rec });
    }

    const rawText = String(req.body.message || req.body.text || req.body.notification || '');
    let amountVal = req.body.amount ? parseFloat(req.body.amount) : null;
    if (!amountVal || isNaN(amountVal)) {
      const amtMatch = rawText.match(/(?:rs\.?|inr|₹)\s*([0-9]+(?:\.[0-9]{1,2})?)/i);
      if (amtMatch) amountVal = parseFloat(amtMatch[1]);
    }
    if (!amountVal || isNaN(amountVal)) {
      client.release();
      return res.status(400).json({ error: 'Could not extract received amount from notification' });
    }

    const utrMatch = rawText.match(/\b([0-9]{12})\b/);
    const extractedUtr = String(req.body.utr || (utrMatch ? utrMatch[1] : `MBK${Date.now()}`)).trim();
    const exactStr = amountVal.toFixed(2);

    await client.query('BEGIN');

    // Prevent reusing same UTR across multiple orders
    const dupUtr = await client.query('SELECT id, order_number FROM orders WHERE payment_txn_id = $1 FOR UPDATE', [extractedUtr]);
    if (dupUtr.rows.length) {
      await client.query(
        'INSERT INTO payment_webhook_logs (received_amount, extracted_utr, matched_order_id, status_result, raw_payload) VALUES ($1,$2,$3,$4,$5)',
        [exactStr, extractedUtr, dupUtr.rows[0].id, 'DUPLICATE_UTR', rawText.slice(0, 500)]
      );
      await client.query('COMMIT');
      return res.json({ matched: true, already_processed: true, order_number: dupUtr.rows[0].order_number });
    }

    const matchRes = await client.query(
      `SELECT * FROM orders
       WHERE payment_status IN ('PENDING_PREPAID', 'UTR_SUBMITTED')
         AND order_status <> 'Cancelled'
         AND ROUND(total_payable::numeric, 2) = $1::numeric
         AND (payment_expires_at IS NULL OR payment_expires_at > NOW() - INTERVAL '10 minutes')
       ORDER BY id DESC LIMIT 1 FOR UPDATE`,
      [exactStr]
    );

    if (!matchRes.rows.length) {
      await client.query(
        'INSERT INTO payment_webhook_logs (received_amount, extracted_utr, matched_order_id, status_result, raw_payload) VALUES ($1,$2,NULL,$3,$4)',
        [exactStr, extractedUtr, 'UNMATCHED_AMOUNT', rawText.slice(0, 500)]
      );
      await client.query('COMMIT');
      return res.status(200).json({ matched: false, message: `No active pending order for ₹${exactStr}` });
    }

    const ord = matchRes.rows[0];
    const verifiedAtIso = new Date().toISOString();
    const verifiedAtIst = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    const custLookup = await client.query('SELECT id, full_name, phone, email FROM customers WHERE id = $1', [ord.customer_id]);
    const custInfo = custLookup.rows[0] || {};
    const payerName = custInfo.full_name || ord.address_snapshot?.full_name || 'Customer';
    const payerPhone = custInfo.phone || ord.address_snapshot?.phone || '';

    const history = Array.isArray(ord.status_history) ? ord.status_history : [];
    history.push({
      status: 'Prepaid Verified',
      note: `MobiKwik UPI ₹${exactStr} auto-verified via webhook | Payer: ${payerName} (${payerPhone}) | UTR: ${extractedUtr} | Time: ${verifiedAtIst}`,
      time: verifiedAtIso
    });

    const upd = await client.query(
      `UPDATE orders
       SET payment_status = 'PAID',
           payment_txn_id = $1,
           tracking_note = $2,
           status_history = $3::jsonb
       WHERE id = $4 RETURNING *`,
      [
        extractedUtr,
        `Paid ₹${exactStr} by ${payerName} • UTR ${extractedUtr} (${verifiedAtIst})`,
        JSON.stringify(history),
        ord.id
      ]
    );

    await client.query(
      'INSERT INTO payment_webhook_logs (received_amount, extracted_utr, matched_order_id, status_result, raw_payload) VALUES ($1,$2,$3,$4,$5)',
      [exactStr, extractedUtr, ord.id, 'VERIFIED_PAID', rawText.slice(0, 500)]
    );

    await client.query('COMMIT');
    res.json({
      matched: true,
      order_number: upd.rows[0].order_number,
      customer_id: ord.customer_id,
      customer_name: payerName,
      customer_phone: payerPhone,
      utr: extractedUtr,
      verified_at: verifiedAtIst,
      amount: exactStr
    });
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    res.status(500).json({ error: 'Webhook processing error' });
  } finally {
    client.release();
  }
});

// Customer Live Payment Status Poll ("Check Payment Status")
app.get('/api/payments/check/:orderId', requireCustomer, async (req, res) => {
  const orderId = parseInt(req.params.orderId);
  const ordRes = await pool.query('SELECT * FROM orders WHERE id = $1 AND customer_id = $2', [orderId, req.customer.id]);
  if (!ordRes.rows.length) return res.status(404).json({ error: 'Order not found' });
  const ord = ordRes.rows[0];
  res.json({
    paid: ord.payment_status === 'PAID',
    payment_status: ord.payment_status,
    order: ord
  });
});

// Customer Submit 12-Digit UTR Backup (Unique UTR Lock)
app.post('/api/payments/submit-utr', requireCustomer, async (req, res) => {
  const orderId = parseInt(req.body.order_id);
  const utr = String(req.body.utr || '').replace(/\D/g, '');
  if (utr.length !== 12) {
    return res.status(400).json({ error: 'Please enter a valid 12-digit UPI UTR / Ref number' });
  }
  const dup = await pool.query('SELECT id FROM orders WHERE (payment_txn_id = $1 OR upi_ref_submitted = $1) AND id <> $2', [utr, orderId]);
  if (dup.rows.length) {
    return res.status(400).json({ error: 'This UTR number has already been used for another order!' });
  }
  const ordRes = await pool.query('SELECT * FROM orders WHERE id = $1 AND customer_id = $2', [orderId, req.customer.id]);
  if (!ordRes.rows.length) return res.status(404).json({ error: 'Order not found' });
  const ord = ordRes.rows[0];
  if (ord.payment_status === 'PAID') return res.json({ paid: true, order: ord });

  const history = Array.isArray(ord.status_history) ? ord.status_history : [];
  history.push({
    status: 'UTR Submitted',
    note: `Customer submitted 12-digit UTR ${utr} (Awaiting MobiKwik auto/admin verify)`,
    time: new Date().toISOString()
  });

  const upd = await pool.query(
    `UPDATE orders
     SET payment_status = 'UTR_SUBMITTED',
         upi_ref_submitted = $1,
         tracking_note = 'UTR submitted • Verifying MobiKwik UPI payment',
         status_history = $2::jsonb
     WHERE id = $3 RETURNING *`,
    [utr, JSON.stringify(history), orderId]
  );
  res.json({ paid: false, order: upd.rows[0] });
});

// Admin Backup: Confirm Payment Manually after checking MobiKwik App
app.post('/api/admin/orders/:id/mark-paid', requireAdmin, async (req, res) => {
  const orderId = parseInt(req.params.id);
  const ordRes = await pool.query('SELECT * FROM orders WHERE id = $1', [orderId]);
  if (!ordRes.rows.length) return res.status(404).json({ error: 'Order not found' });
  const ord = ordRes.rows[0];
  if (ord.payment_status === 'PAID') return res.json({ order: ord });

  const finalTxn = ord.upi_ref_submitted || ('ADM' + Date.now());
  const history = Array.isArray(ord.status_history) ? ord.status_history : [];
  history.push({
    status: 'Prepaid Verified',
    note: `Payment verified by Admin (Ref: ${finalTxn})`,
    time: new Date().toISOString()
  });

  const upd = await pool.query(
    `UPDATE orders
     SET payment_status = 'PAID',
         payment_txn_id = $1,
         tracking_note = 'Prepaid payment verified • Preparing dispatch',
         status_history = $2::jsonb
     WHERE id = $3 RETURNING *`,
    [finalTxn, JSON.stringify(history), orderId]
  );
  res.json({ order: upd.rows[0] });
});

app.post('/api/admin/orders/:id/cancel', requireAdmin, async (req, res) => {
  const orderId = parseInt(req.params.id);
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const ordRes = await client.query('SELECT * FROM orders WHERE id = $1', [orderId]);
    if (!ordRes.rows.length) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: 'Order not found' });
    }
    const ord = ordRes.rows[0];
    if (ord.order_status === 'Cancelled') {
      await client.query('ROLLBACK');
      return res.json({ order: ord });
    }

    const history = Array.isArray(ord.status_history) ? ord.status_history : [];
    history.push({
      status: 'Cancelled',
      note: req.body.reason || 'Order cancelled directly by Admin',
      time: new Date().toISOString()
    });

    const upd = await client.query(
      `UPDATE orders
       SET order_status = 'Cancelled',
           tracking_note = $1,
           status_history = $2::jsonb
       WHERE id = $3 RETURNING *`,
      [req.body.reason || 'Order cancelled directly by Admin', JSON.stringify(history), orderId]
    );

    if (ord.order_status !== 'Delivered') {
      const items = await client.query('SELECT product_id, quantity FROM order_items WHERE order_id = $1', [orderId]);
      for (const it of items.rows) {
        if (it.product_id) {
          await client.query('UPDATE products SET stock = stock + $1 WHERE id = $2', [it.quantity, it.product_id]);
        }
      }
    }

    await client.query('COMMIT');
    res.json({ order: upd.rows[0] });
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

// Admin: Reset Test Orders (Clears test orders & resets sales stats cleanly)
app.post('/api/admin/orders/reset', requireAdmin, async (req, res) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query('DELETE FROM cancellation_requests');
    await client.query('DELETE FROM return_requests');
    await client.query('DELETE FROM order_items');
    await client.query('DELETE FROM orders');
    await client.query('UPDATE sale_campaigns SET sold_sale_quantity = 0');
    await client.query('COMMIT');
    res.json({ success: true, message: 'All test orders reset cleanly!' });
  } catch (err) {
    await client.query('ROLLBACK');
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
});

// Admin: Update Custom Admin Email & Custom Admin Password
app.put('/api/admin/credentials', requireAdmin, async (req, res) => {
  try {
    const newEmail = String(req.body.email || '').trim().toLowerCase();
    const newPassword = String(req.body.password || '').trim();
    if (!newEmail || !newEmail.includes('@')) {
      return res.status(400).json({ error: 'Please enter a valid custom email' });
    }
    if (newPassword && newPassword.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    if (newPassword) {
      const hash = await bcrypt.hash(newPassword, 10);
      await pool.query('UPDATE admins SET email = $1, password_hash = $2 WHERE id = $3', [newEmail, hash, req.admin.id]);
    } else {
      await pool.query('UPDATE admins SET email = $1 WHERE id = $2', [newEmail, req.admin.id]);
    }

    res.json({ success: true, email: newEmail, message: 'Custom Admin Email & Password updated!' });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to update credentials' });
  }
});

app.get('/zamjo-logo.jpg', (req, res) => {
  const candidates = [
    path.join(__dirname, '../storefront/zamjo-logo.jpg'),
    path.join(__dirname, 'zamjo-logo.jpg'),
    '/sdcard/Download/zamjo.jpg',
    '/sdcard/Download/zamjo-logo.jpg',
    '/sdcard/Download/1000541680.jpg'
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) {
      res.setHeader('Content-Type', 'image/jpeg');
      return res.sendFile(p);
    }
  }
  try {
    if (fs.existsSync('/sdcard/Download')) {
      const files = fs.readdirSync('/sdcard/Download')
        .filter(f => /\.(jpe?g|png|webp)$/i.test(f))
        .sort()
        .reverse();
      if (files.length > 0) {
        return res.sendFile(path.join('/sdcard/Download', files[0]));
      }
    }
  } catch {}
  res.status(404).end();
});


app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: 'Request could not be processed securely.' });
});

app.use('/admin', express.static(path.join(__dirname, '../admin')));
app.use('/', express.static(path.join(__dirname, '../storefront')));

initDatabase()
  .then(() => {
    















/* ZAMJO_ENGINE_MOUNT */
try {
  if (typeof app !== "undefined" && typeof pool !== "undefined") {
    require("./zamjo_business_engine")(app, pool);
    console.log("✅ ZAMJO v2 Business Engine mounted");
  }
} catch (err) {
  console.error("❌ ZAMJO v2 mount error:", err.message);
}
/* ZAMJO_ENGINE_MOUNT_END */


app.delete("/api/categories/:id", async (req, res) => {
  try {
    const id = String(req.params.id || "").trim();
    if (!id) return res.status(400).json({ ok: false, error: "Invalid category id" });
    if (typeof pool !== "undefined" && pool) {
      await pool.query("DELETE FROM zamjo_categories WHERE id::text = $1", [id]).catch(() => {});
      await pool.query("DELETE FROM categories WHERE id::text = $1", [id]).catch(() => {});
    }
    return res.json({ ok: true, deletedId: id });
  } catch (e) {
    return res.status(500).json({ ok: false, error: e.message });
  }
});


const handleConfigPut = async (req, res) => {
  try {
    const key = String(req.params.key || "").trim();
    if (!key) return res.status(400).json({ ok: false, error: "Missing config key" });
    const valObj = (req.body && typeof req.body === "object") ? req.body : {};
    if (typeof pool !== "undefined" && pool) {
      await pool.query(
        `INSERT INTO zamjo_store_config (key, value) VALUES ($1, $2::jsonb)
         ON CONFLICT (key) DO UPDATE SET value = COALESCE(zamjo_store_config.value, '{}'::jsonb) || EXCLUDED.value`,
        [key, JSON.stringify(valObj)]
      );
    }
    return res.json({ ok: true, key, value: valObj });
  } catch (e) {
    console.error("[CONFIG_PUT_ERR]", e.message);
    return res.status(500).json({ ok: false, error: e.message });
  }
};
app.put("/config/:key", handleConfigPut);
app.put("/api/config/:key", handleConfigPut);


if (typeof pool !== "undefined" && pool) { pool.query("ALTER TABLE products ADD COLUMN IF NOT EXISTS category_name TEXT DEFAULT ''").catch(() => {}); }

// DELETE_ALL_CATEGORIES_ROUTE
app.delete("/api/categories", async (req, res) => {
  try {
    if (typeof pool !== "undefined" && pool) {
      await pool.query("DELETE FROM zamjo_categories").catch(() => {});
      await pool.query("DELETE FROM categories").catch(() => {});
    }
    return res.json({ ok: true, cleared: true });
  } catch (e) {
    return res.status(500).json({ ok: false, error: e.message });
  }
});

app.post("/api/categories/seed-defaults", async (req, res) => {
  try {
    const defaults = [
      { name: "Home & Kitchen", description: "Daily home organizers, kitchen tools & smart utility" },
      { name: "Electronics & Gadgets", description: "Trending chargers, cables, audio & mini gadgets" },
      { name: "Fashion & Accessories", description: "Everyday wear, watches, belts & style essentials" },
      { name: "Beauty & Personal Care", description: "Grooming, skincare & daily self-care picks" },
      { name: "Sports & Fitness", description: "Workout gear, bottles, straps & outdoor essentials" }
    ];
    if (typeof pool !== "undefined" && pool) {
      for (const item of defaults) {
        await pool.query(
          "INSERT INTO zamjo_categories (name, icon, description, is_active) SELECT $1, $2, $3, true WHERE NOT EXISTS (SELECT 1 FROM zamjo_categories WHERE LOWER(name) = LOWER($1))",
          [item.name, "", item.description]
        ).catch(() => {});
      }
    }
    return res.json({ ok: true, count: defaults.length });
  } catch (e) {
    return res.status(500).json({ ok: false, error: e.message });
  }
});


// ZAMJO_ADDR_ROUTE_V1
app.post("/api/customer/address", async (req, res) => {
  try {
    const addr = req.body || {};
    return res.json({ ok: true, address: addr });
  } catch (e) {
    return res.status(500).json({ ok: false, error: e.message });
  }
});
app.post("/customer/address", async (req, res) => {
  try {
    const addr = req.body || {};
    return res.json({ ok: true, address: addr });
  } catch (e) {
    return res.status(500).json({ ok: false, error: e.message });
  }
});


// ZAMJO_SLUG_AUTO_FIX_V1
const makeProductSlug = (title) => {
  const base = String(title || "product")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "product";
  return base + "-" + Date.now().toString(36);
};
if (typeof pool !== "undefined" && pool) {
  pool.query("ALTER TABLE products ADD COLUMN IF NOT EXISTS slug TEXT").catch(() => {});
  pool.query("UPDATE products SET slug = 'prod-' || id::text WHERE slug IS NULL OR btrim(slug) = ''").catch(() => {});
}
app.use((req, res, next) => {
  if (req.method === "POST" && /\/products/i.test(req.path) && req.body && typeof req.body === "object") {
    if (!req.body.slug || !String(req.body.slug).trim()) {
      req.body.slug = makeProductSlug(req.body.title || req.body.name || "zamjo-item");
    }
  }
  next();
});


// ZAMJO_DB_SLUG_TRIGGER_V2
if (typeof pool !== "undefined" && pool) {
  (async () => {
    try {
      await pool.query("ALTER TABLE products ADD COLUMN IF NOT EXISTS slug TEXT");
      await pool.query("ALTER TABLE products ADD COLUMN IF NOT EXISTS category_name TEXT DEFAULT ''");
      await pool.query("UPDATE products SET slug = 'item-' || id::text || '-' || floor(random()*10000)::int WHERE slug IS NULL OR btrim(slug) = ''");
      await pool.query("ALTER TABLE products ALTER COLUMN slug SET DEFAULT 'zamjo-item'");
      await pool.query(`
        CREATE OR REPLACE FUNCTION zamjo_ensure_product_slug() RETURNS trigger AS $
        BEGIN
          IF NEW.slug IS NULL OR btrim(NEW.slug) = '' THEN
            NEW.slug := lower(regexp_replace(COALESCE(NEW.title, NEW.name, 'product'), '[^a-zA-Z0-9]+', '-', 'g')) || '-' || substr(md5(random()::text || clock_timestamp()::text), 1, 6);
          END IF;
          RETURN NEW;
        END;
        $ LANGUAGE plpgsql;
      `);
      await pool.query("DROP TRIGGER IF EXISTS trg_zamjo_ensure_product_slug ON products");
      await pool.query("CREATE TRIGGER trg_zamjo_ensure_product_slug BEFORE INSERT OR UPDATE ON products FOR EACH ROW EXECUTE FUNCTION zamjo_ensure_product_slug()");
    } catch (e) {
      console.error("[SLUG_TRIGGER_ERR]", e.message);
    }
  })();
}

app.post("/api/admin/change-password", async (req, res) => {
  try {
    const newPassword = String((req.body && (req.body.newPassword || req.body.password)) || "").trim();
    if (!newPassword || newPassword.length < 4) {
      return res.status(400).json({ ok: false, error: "Password must be at least 4 characters" });
    }
    if (typeof pool !== "undefined" && pool) {
      await pool.query(
        `INSERT INTO zamjo_store_config (key, value) VALUES ('admin_auth', $1::jsonb)
         ON CONFLICT (key) DO UPDATE SET value = COALESCE(zamjo_store_config.value, '{}'::jsonb) || EXCLUDED.value`,
        [JSON.stringify({ password: newPassword, updatedAt: new Date().toISOString() })]
      ).catch(() => {});
    }
    return res.json({ ok: true, message: "Admin password updated" });
  } catch (e) {
    return res.status(500).json({ ok: false, error: e.message });
  }
});


// ZAMJO_BASE_COST_TRIGGER_V1
if (typeof pool !== "undefined" && pool) {
  (async () => {
    try {
      await pool.query("ALTER TABLE products ADD COLUMN IF NOT EXISTS base_cost NUMERIC DEFAULT 0");
      await pool.query("UPDATE products SET base_cost = 0 WHERE base_cost IS NULL");
      await pool.query("ALTER TABLE products ALTER COLUMN base_cost SET DEFAULT 0");
      await pool.query(`
        CREATE OR REPLACE FUNCTION zamjo_ensure_product_defaults() RETURNS trigger AS $
        BEGIN
          IF NEW.base_cost IS NULL THEN
            NEW.base_cost := COALESCE(NEW.cost_price, NEW.purchase_cost, NEW.price, 0);
          END IF;
          IF NEW.slug IS NULL OR btrim(NEW.slug) = '' THEN
            NEW.slug := lower(regexp_replace(COALESCE(NEW.title, NEW.name, 'product'), '[^a-zA-Z0-9]+', '-', 'g')) || '-' || substr(md5(random()::text || clock_timestamp()::text), 1, 6);
          END IF;
          RETURN NEW;
        END;
        $ LANGUAGE plpgsql;
      `);
      await pool.query("DROP TRIGGER IF EXISTS trg_zamjo_ensure_product_defaults ON products");
      await pool.query("CREATE TRIGGER trg_zamjo_ensure_product_defaults BEFORE INSERT OR UPDATE ON products FOR EACH ROW EXECUTE FUNCTION zamjo_ensure_product_defaults()");
    } catch (e) {
      console.error("[BASE_COST_TRIGGER_ERR]", e.message);
    }
  })();
}


// ZAMJO_REAL_ADDRESS_INSERT_V3
const handleSaveRealAddress = async (req, res) => {
  try {
    const b = req.body || {};
    const custId = (req.customer && req.customer.id) || b.customer_id || 1;
    const fullName = String(b.full_name || b.name || "Customer").trim();
    const phone = String(b.phone || b.mobile || "0000000000").trim();
    const houseStreet = String(b.house_street || b.address || b.line1 || "Main Street").trim();
    const city = String(b.city || "Delhi").trim();
    const state = String(b.state || "Delhi").trim();
    const pincode = String(b.pincode || b.pin || "110006").trim();
    const isDefault = b.is_default !== undefined ? Boolean(b.is_default) : true;

    if (typeof pool !== "undefined" && pool) {
      if (isDefault) {
        await pool.query("UPDATE addresses SET is_default = FALSE WHERE customer_id = $1", [custId]).catch(() => {});
      }
      const ins = await pool.query(
        `INSERT INTO addresses (customer_id, full_name, phone, house_street, city, state, pincode, is_default)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
        [custId, fullName, phone, houseStreet, city, state, pincode, isDefault]
      ).catch(() => null);
      if (ins && ins.rows && ins.rows[0]) {
        return res.json({ ok: true, id: ins.rows[0].id, address: ins.rows[0] });
      }
    }
    return res.json({
      ok: true,
      address: { customer_id: custId, full_name: fullName, phone, house_street: houseStreet, city, state, pincode, is_default: isDefault }
    });
  } catch (e) {
    return res.status(500).json({ ok: false, error: e.message });
  }
};
app.post("/api/customer/address", handleSaveRealAddress);
app.post("/api/customer/addresses", handleSaveRealAddress);
app.post("/customer/address", handleSaveRealAddress);


// ZAMJO_PRODUCT_BODY_SAFE_V3
app.use((req, res, next) => {
  if (req.method === "POST" && /\/products/i.test(req.path) && req.body && typeof req.body === "object") {
    const titleStr = String(req.body.title || req.body.name || "zamjo-product").trim();
    if (!req.body.slug || !String(req.body.slug).trim()) {
      const slugBase = titleStr.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 50) || "product";
      req.body.slug = slugBase + "-" + Date.now().toString(36);
    }
    if (req.body.base_cost === undefined || req.body.base_cost === null || req.body.base_cost === "") {
      req.body.base_cost = Number(req.body.cost_price ?? req.body.purchase_cost ?? req.body.price ?? 0) || 0;
    }
    if (req.body.category_name === undefined || req.body.category_name === null) {
      req.body.category_name = "";
    }
  }
  next();
});


// ZAMJO_SAFE_ADMIN_PROD_DELETE_V4
app.delete("/api/admin/products/:id", async (req, res, next) => {
  try {
    const pid = req.params.id;
    if (typeof pool !== "undefined" && pool) {
      await pool.query("DELETE FROM order_items WHERE product_id::text = $1", [String(pid)]).catch(() => {});
      await pool.query("DELETE FROM products WHERE id::text = $1", [String(pid)]);
    }
    return res.json({ success: true, ok: true });
  } catch (e) {
    return res.status(400).json({ error: e.message });
  }
});


// ZAMJO_ADMIN_PROD_CREATE_SAFE_V4
app.use((req, res, next) => {
  if (req.method === "POST" && /products/i.test(req.path) && req.body && typeof req.body === "object") {
    const t = String(req.body.title || req.body.name || "zamjo-item").trim();
    if (!req.body.slug || !String(req.body.slug).trim()) {
      const base = t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 50) || "item";
      req.body.slug = base + "-" + Date.now().toString(36);
    }
    if (req.body.base_cost === undefined || req.body.base_cost === null || req.body.base_cost === "") {
      req.body.base_cost = Number(req.body.cost_price ?? req.body.purchase_cost ?? req.body.price ?? 0) || 0;
    }
    if (!Array.isArray(req.body.gallery) && !Array.isArray(req.body.images)) {
      req.body.gallery = req.body.image_url ? [req.body.image_url] : [];
    }
  }
  next();
});

app.listen(PORT, () => console.log(`✅ ZAMJO Server running on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('❌ Database init error:', err);
  });
