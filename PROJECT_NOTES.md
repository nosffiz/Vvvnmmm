# VNM TRADE – Project Notes (paste this at the start of any new AI chat)
International e-commerce: electronics, vehicles, vehicle parts, toys, gifts, import/export (bulk/RFQ).
Hosting: static files uploaded by drag and drop to host File Manager (public_html). No build tools.
Stack: plain HTML/CSS/JS. Backend (later): Supabase (Postgres, Auth, Storage). Charts: Chart.js.
Brand: ink navy #0f1c2e, brass #c8a04a, bone #f4f2ec. Fonts: Fraunces (headings), Manrope (body).
Features: multi-currency (base USD, live rates), languages EN/BN/AR(RTL)/ES, dark/light, cart drawer.
Files: index.html, style.css, app.js (sample data in PRODUCTS/T). 
Roles: customer login (Supabase Auth), separate admin role. Vehicles = "Inquire" not cart.
Status: Phase 1 started (home page). TODO: product page, account.html, checkout, admin.html, dashboard.
Rules for AI: edit only the file asked, return full changed file, keep files small, no frameworks.
Supabase URL: https://hqkqkytrwukwwmjbnnkc.supabase.co  (publishable key is inside admin.html; safe for frontend. NEVER share the secret/service_role key.)
Done: index.html storefront (sample data), schema.sql run, admin.html (login, dashboard, products w/ multi-photo upload, orders, quotes).
Next: connect storefront to Supabase (products, quotes, orders), customer login/account, product page, checkout.
Done (update): storefront now live from Supabase (products, photos, categories filter, product popup with gallery/specs, cart, checkout via place_order RPC in schema2.sql, quotes saved, view counting). account.html = customer login/signup/reset, profile+settings, orders, password. Sample products shown only when shop has no products.
Next: wishlist, reviews, coupons, banners editable from admin, SEO, legal pages, Google login, payment gateway.
