# YSL Beauté — Men's Fragrances

> A luxury fragrance e-commerce application built with **Laravel**, **Inertia.js**, **React**, and **Tailwind CSS**.

## 🏗 Tech Stack

| Layer       | Technology           | Purpose                        |
|------------|----------------------|--------------------------------|
| Backend    | **Laravel 11**       | API, routing, auth, DB         |
| SPA Bridge | **Inertia.js**       | Server-driven SPA navigation   |
| Frontend   | **React 18**         | Component-based UI             |
| Styling    | **Tailwind CSS 3.4** | Utility-first CSS              |
| Build      | **Vite 5**           | Fast HMR dev server + bundler  |

## 📁 Project Structure

```
ysl-beaute/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── PageController.php        # Landing page
│   │   │   ├── ProductController.php     # Shop listing & detail
│   │   │   ├── CartController.php        # Cart CRUD (session-based)
│   │   │   ├── CheckoutController.php    # Checkout & order placement
│   │   │   ├── OrderController.php       # Order confirmation
│   │   │   ├── AuthController.php        # Login / Register / Logout
│   │   │   └── AdminController.php       # Admin dashboard, products, orders
│   │   └── Middleware/
│   │       ├── HandleInertiaRequests.php  # Shares auth, cart, flash data
│   │       └── AdminMiddleware.php        # Admin access guard
│   └── Models/
│       ├── Product.php
│       ├── Order.php
│       └── OrderItem.php
│
├── database/
│   ├── migrations/
│   │   ├── create_products_table.php
│   │   ├── create_orders_table.php
│   │   ├── create_order_items_table.php
│   │   └── add_is_admin_to_users_table.php
│   └── seeders/
│       └── ProductSeeder.php             # 4 YSL fragrances with full data
│
├── resources/
│   ├── css/
│   │   └── app.css                       # Tailwind + custom utilities
│   ├── js/
│   │   ├── app.jsx                       # Inertia app entry point
│   │   ├── Layouts/
│   │   │   └── MainLayout.jsx            # Navbar + Footer + Toast wrapper
│   │   ├── Components/
│   │   │   ├── Navbar.jsx                # Navigation bar with cart badge
│   │   │   ├── Footer.jsx                # Site footer with newsletter
│   │   │   ├── HeroSection.jsx           # Landing hero with video BG
│   │   │   ├── ProductCard.jsx           # Product grid card with ATC
│   │   │   ├── CategoryCard.jsx          # Category intensity card
│   │   │   ├── Toast.jsx                 # Toast notification system
│   │   │   ├── Modal.jsx                 # Reusable modal dialog
│   │   │   └── Pagination.jsx            # Paginated navigation
│   │   ├── Pages/
│   │   │   ├── Landing.jsx               # Home / Landing page
│   │   │   ├── Shop.jsx                  # Product listing with filters
│   │   │   ├── ProductDetail.jsx         # Full product detail page
│   │   │   ├── Cart.jsx                  # Shopping cart
│   │   │   ├── Checkout.jsx              # Shipping + Payment forms
│   │   │   ├── Confirmation.jsx          # Order confirmation
│   │   │   └── Auth/
│   │   │       ├── Login.jsx             # Sign in page
│   │   │       └── Register.jsx          # Account creation
│   │   │   └── Admin/
│   │   │       ├── Dashboard.jsx         # Stats, charts, alerts
│   │   │       ├── Products.jsx          # CRUD product management
│   │   │       └── Orders.jsx            # Order management
│   │   └── Stores/
│   │       └── productImages.js          # Product image URL mapping
│   └── views/
│       └── app.blade.php                 # Root Blade template
│
├── routes/
│   └── web.php                           # All application routes
│
├── tailwind.config.js                    # Custom YSL theme config
├── postcss.config.js
├── vite.config.js                        # Vite + React + Laravel plugin
└── package.json
```

## 🚀 Installation

### Prerequisites
- PHP 8.2+
- Composer
- Node.js 18+
- MySQL / SQLite

### Steps

```bash
# 1. Create a fresh Laravel project (if starting from scratch)
composer create-project laravel/laravel ysl-beaute-app
cd ysl-beaute-app

# 2. Install Inertia.js server-side
composer require inertiajs/inertia-laravel

# 3. Copy all files from this project into your Laravel app
#    (controllers, models, migrations, resources/js, etc.)

# 4. Install frontend dependencies
npm install @inertiajs/react react react-dom
npm install -D @vitejs/plugin-react tailwindcss autoprefixer postcss

# 5. Configure database in .env
DB_CONNECTION=sqlite
# (or use MySQL)

# 6. Run migrations & seed
php artisan migrate
php artisan db:seed --class=ProductSeeder

# 7. Register Inertia middleware in bootstrap/app.php
# Add: ->withMiddleware(function (Middleware $middleware) {
#     $middleware->web(append: [
#         \App\Http\Middleware\HandleInertiaRequests::class,
#     ]);
#     $middleware->alias([
#         'admin' => \App\Http\Middleware\AdminMiddleware::class,
#     ]);
# })

# 8. Start development servers
php artisan serve     # Laravel at :8000
npm run dev           # Vite HMR at :5173
```

## 🎨 Design System

The Tailwind config extends with YSL's luxury aesthetic:

- **Colors**: Gold `#C9A84C`, Black `#080808`, Surface `#181818`
- **Typography**: Cormorant Garamond (display), Montserrat (body)
- **Animations**: Hero reveals, card hovers, toast slides, bottle float
- **Components**: Gold-accent buttons, glass-morphism nav, corner decorations

## 🛒 Features

- ✅ Full SPA navigation with Inertia.js (no page reloads)
- ✅ Product catalog with search, filter by category, sort by price
- ✅ Product detail with size selector, fragrance notes pyramid, tabs
- ✅ Session-based shopping cart with quantity controls
- ✅ Checkout with shipping form + payment method selection
- ✅ Order confirmation with status tracking
- ✅ User authentication (login/register/logout)
- ✅ Admin dashboard with stats, revenue chart, low stock alerts
- ✅ Admin product CRUD (add, edit, toggle visibility, delete)
- ✅ Admin order management with status progression
- ✅ Toast notification system
- ✅ Responsive design with mobile breakpoints
- ✅ Animated hero section with video background support

## 📝 Notes

- Product images are mapped via `image_key` in the database → `productImages.js` on the frontend
- Cart is session-based (no database table needed for cart items)
- Shared Inertia props provide `auth.user`, `cart.count`, and `flash.toast` to all pages
- The admin middleware checks `is_admin` column on the users table
