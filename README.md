SILVER DODDLES — RESPONSIVE FOOD DELIVERY MARKETPLACE

This is a front-end website prototype for a multi-restaurant food delivery marketplace (not a website for one restaurant).

FILES
- index.html: page structure and accessible UI
- styles.css: responsive layout, colours, typography and mobile styles
- script.js: restaurant data, search, category filters, menu modal, basket and demo checkout

RUN LOCALLY
1. Extract the ZIP.
2. Open index.html in Chrome, Edge or Firefox.
3. For best results, use VS Code with the Live Server extension and open index.html.

FEATURES
- Responsive desktop, tablet and mobile layout
- Multi-restaurant cards and cuisine categories
- Search restaurants, dishes and cuisine types
- Restaurant menu popups
- Add/remove basket quantities
- Basket saved in browser localStorage
- Basket is restricted to one restaurant per order (typical marketplace flow)
- Editable delivery area
- Checkout form with basic validation and demo order confirmation
- Restaurant partner call-to-action

IMPORTANT
This is a front-end demonstration only. The restaurant/menu data is sample content and images load from Unsplash. Checkout is not connected to a server, orders are not sent to restaurants, and no payment is taken. The location field only changes the displayed area; it does not use GPS. To launch as a real marketplace, connect a secure backend and database, authentication, restaurant onboarding/approval, menu and order management, rider assignment/tracking, customer notifications, and a payment provider such as a properly configured M-Pesa integration. Replace sample ratings, fees, availability and restaurant details with verified data.

CUSTOMISE
- Edit the restaurants array near the top of script.js to add or change restaurants and their menu items.
- Update colours in the :root section at the top of styles.css.
- Change the contact email links in index.html to your real business email.
 
