KHELO.COM — BEGINNER SETUP (MOBILE)

WHAT'S INCLUDED
- index.html: website structure
- style.css: design and mobile responsive layout
- script.js: product listing, API fetch, search, filters, cart, wishlist and demo checkout

RUN ON ANDROID PHONE (NO LAPTOP)
Option A — easiest with Acode:
1. Install "Acode - code editor" from Google Play.
2. Open Acode, create a folder named Khelo.com.
3. Inside it create 3 files exactly: index.html, style.css, script.js.
4. Copy the matching code from these files into each file and Save.
5. Open index.html in Acode's Preview/browser option. If Preview is not visible, open index.html using Chrome.
6. Keep all 3 files in the same folder. Do not rename style.css or script.js.

Option B — use this ZIP:
1. Download and extract Khelo.com-mobile.zip using your phone's Files app.
2. Open the extracted folder in Acode.
3. Tap index.html and choose Preview.

HOW PRODUCT API WORKS
- script.js requests https://dummyjson.com/products/search?q=cricket
- DummyJSON is a free general demo API, not a dedicated cricket store feed.
- If it returns relevant cricket products, they are shown. If not, the site automatically uses the included cricket-themed demo catalogue.
- For a real store, replace this with a supplier/marketplace API that gives you permission to display product data, images, stock and prices. Do not scrape shopping websites.
- API prices in the demo are not verified live prices.

FUNCTIONALITY
- Search and category filters
- Sort by price
- Add/remove/update cart quantity
- Wishlist
- Cart and wishlist persist in browser localStorage
- Demo checkout form (does NOT take payment or create a real order)
- Newsletter demo interaction

IMPORTANT BEFORE REAL LAUNCH
This is a front-end demo, not a production e-commerce backend. Real payments, inventory, customer accounts, order storage, shipping and admin product management need a secure backend and a payment provider. Never put secret API keys in script.js.
