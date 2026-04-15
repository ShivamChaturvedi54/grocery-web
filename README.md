# 🌿 GreenGrocery — Fresh Deliveries Web App

A modern, responsive grocery delivery landing page built with pure **HTML**, **CSS**, and **vanilla JavaScript**. Features a clean UI with product browsing, a slide-out cart, checkout flow, and Firebase integration.

---

## 🚀 Live Demo

> [GitHub Repository](https://github.com/ShivamChaturvedi54/grocery-web)

---

## ✨ Features

- 🛒 **Dynamic Product Grid** — Browse 500+ items filtered by category (Fruits, Vegetables, Dairy, Bakery)
- 🔍 **Category Filters** — Instantly filter products by type
- 🛍️ **Slide-out Cart Sidebar** — Add/remove items with live quantity and total updates
- 📦 **Product Detail Modal** — View detailed product info before adding to cart
- 💳 **Checkout Flow** — Mock checkout form with delivery details and card input
- ✅ **Order Confirmation** — Success modal after order is placed
- 🔐 **Firebase Integration** — Auth and backend configuration via Firebase
- 📱 **Fully Responsive** — Works seamlessly on mobile, tablet, and desktop
- 🎨 **Modern Design** — Glassmorphism effects, smooth animations, and gradient accents

---

## 🗂️ Project Structure

```
grocery/
├── index.html              # Main HTML file (all sections & modals)
├── style.css               # Global styles, design system, animations
├── src/
│   ├── main.js             # Core app logic (products, cart, modals, filters)
│   ├── data.js             # Product data definitions
│   ├── cart.js             # Cart state management
│   ├── auth.js             # Firebase authentication logic
│   └── firebase-config.js  # Firebase project configuration
├── hero_groceries.png      # Hero section banner image
├── avocado.png             # Product image
├── broccoli.png            # Product image
├── cherry_tomatoes.png     # Product image
├── free_range_eggs.png     # Product image
├── fresh_strawberries.png  # Product image
├── organic_bananas.png     # Product image
├── sourdough_bread.png     # Product image
└── whole_milk.png          # Product image
```

---

## 🛠️ Tech Stack

| Technology     | Usage                          |
|----------------|-------------------------------|
| HTML5          | Semantic page structure        |
| CSS3           | Styling, animations, layout   |
| JavaScript (ES6 Modules) | App logic & DOM manipulation |
| Firebase       | Auth & backend services        |
| Google Fonts (Outfit) | Typography               |

---

## ⚡ Getting Started

No build tools or package managers required. Just open the project in a browser:

### Option 1 — Open directly
```bash
# Clone the repository
git clone https://github.com/ShivamChaturvedi54/grocery-web.git
cd grocery-web

# Open in browser
start index.html   # Windows
open index.html    # macOS
```

### Option 2 — Use Live Server (Recommended)
If you're using **VS Code**, install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension, then right-click `index.html` → **Open with Live Server**.

> **Note:** Because the project uses ES6 `import/export` modules (`type="module"`), opening `index.html` directly via `file://` may cause CORS issues in some browsers. Using Live Server avoids this.

---

## 🔧 Firebase Setup

This project uses Firebase for authentication. To connect your own Firebase project:

1. Go to [Firebase Console](https://console.firebase.google.com/) and create a project.
2. Enable **Authentication** (Email/Password or Google Sign-In).
3. Replace the config values in `src/firebase-config.js` with your own project credentials.

---

## 📸 Screenshots

| Hero Section | Product Grid | Cart Sidebar |
|---|---|---|
| Fresh, animated landing | Filter by category | Slide-out cart with totals |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 Author

**Shivam Chaturvedi**  
GitHub: [@ShivamChaturvedi54](https://github.com/ShivamChaturvedi54)
