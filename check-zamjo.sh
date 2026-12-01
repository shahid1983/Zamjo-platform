#!/usr/bin/env bash
set -e
echo "=== 1. GIT STATUS ==="
git status -s

echo "=== 2. FRONTEND & UPI CONFIG CHECKS ==="
grep -rn "9873958438@mbk" admin/ zamjo_21_sections_builder.js 2>/dev/null | head -n 5 || true
grep -rn "panel-password" admin/index.html 2>/dev/null | head -n 3 || true

echo "=== 3. BACKEND & DB TRIGGER CHECKS ==="
grep -rnE "base_cost|slug|/api/admin/change-password|/api/payments/upi-webhook" server/server.js 2>/dev/null | head -n 10 || true

echo "=== 4. LIVE RENDER HEALTH CHECK ==="
curl -s -o /dev/null -w "Render Root HTTP Status: %{http_code}\n" "https://zamjo-platform.onrender.com/" || true
