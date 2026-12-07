# Raseed (رصيد) — Frontend Summary & Backend API Architecture Plan

## 1. What Has Been Done (Frontend Overview)

The **Raseed** frontend is a modern, Arabic-first (RTL) digital top-up, game recharge, gift card, and subscription storefront built with **React 19**, **TypeScript 6**, and **Vite 8**. Currently, all state and business logic run client-side using **Zustand** with `localStorage` persistence, and `@tanstack/react-query` v5 is already installed for seamless migration to real backend APIs.

### Tech Stack Implemented
- **Core:** React 19, TypeScript, Vite 8 (`engines.node: "22.x"`)
- **Routing:** React Router v7 (`createBrowserRouter` with lazy-loaded pages, `ProtectedRoute`, `GuestOnlyRoute`, `RootEntry`, and legacy `.html` redirects)
- **State Management:** Zustand v5 (`persist` middleware) across 8 stores:
  - `useAuthStore` — authentication state, user profile, and role (`user` | `merchant`)
  - `useCartStore` — active checkout product/package and merchant batch queue
  - `useCurrencyStore` — display currency, exchange rates (`SAR`, `YER`, `USD`), store settings, admin PIN, and payment destination accounts
  - `useFavoritesStore` — user's favorited products
  - `useOrderStore` — orders, order statuses (`completed` | `pending` | `rejected`), saved player IDs, and merchant stats
  - `useWalletStore` — SAR wallet balance, deposit/deduct ledger (`WalletLedgerEntry`), and replay-attack prevention (`usedTxnIds`)
  - `useThemeStore` & `useUiStore` — dark/light theme, toasts, and modals
- **Validation & Forms:** `react-hook-form`, `zod` v4, `@hookform/resolvers` (`src/schemas/index.ts`)
- **Styling & UI:** Bootstrap 5, React-Bootstrap, custom SCSS (`globals.scss`, `_theme-dark.scss`, `_theme-light.scss`, `_rtl-fixes.scss`), `lucide-react`, `bootstrap-icons`
- **Testing:** Vitest, React Testing Library, `jsdom` (`src/test/`)

### Features & Pages Implemented
1. **Product Catalog (`src/data/catalog.ts`, `StorePage`, `LandingPage`):**
   - 72 digital products across 6 categories (`games`, `cards`, `services`, `entertainment`, `chat`, `pc`).
   - Tailored packages per product with `priceSAR`, optional `originalPriceSAR`, badges, and dynamic target input types (`playerId`, `username`, `email`, `phone`, `none`).
2. **Multi-Currency Engine (`src/data/exchange-rates.ts`, `useCurrency`):**
   - Base accounting in **SAR** with live conversion to **YER**, **USD**, and **IQD** (for Iraqi payment methods).
3. **Checkout & Regional Payments (`CheckoutWizard`, `src/data/payment-methods.ts`):**
   - 12 regional payment methods across 4 regions (`ye`: Jaib, OneCash, Floosak, Jawali, Kuraimi, Qutaibi; `sa`: Al Rajhi, Alinma, cards; `iq`: Asiacell; `global`: Binance USDT) plus **Wallet Payment**.
   - Client-side duplicate transaction reference (`txnId`) blocking and digital receipt generation (`ReceiptModal`).
4. **Digital Wallet (`WalletPage`, `DepositWizard`):**
   - SAR balance, deposit workflow via regional payment channels, and full `in`/`out` transaction ledger.
5. **Order Tracking & Saved IDs (`TrackOrderPage`, `OrdersModal`, `DashboardPage`):**
   - Order lookup by `#orderNum` or `playerId`, status tracking, and saved game/account IDs.
6. **Merchant Wholesale Portal (`MerchantPage`):**
   - Wholesale discount calculation (`merchantDiscount`), batch order queue (`merchantQueue`), bulk wallet deduction, and profit/spend analytics.
7. **Admin Panel (`AdminPage`):**
   - PIN-protected dashboard to filter/update order statuses, manually adjust wallet balances, manage `usedTxnIds`, configure store settings/exchange rates, and update payment destination accounts.
8. **Auth & Info Pages:**
   - `LoginPage`, `SignupPage`, `DashboardPage`, `AboutPage`, `FAQPage`, `TermsPage`, `PrivacyPage`, `ContactPage`, `NotFoundPage`.

---

## 2. Recommended Backend Technology & Database (API-First)

Because Raseed is a **fintech-adjacent digital commerce platform** handling wallet balances, multi-currency conversions, merchant batch orders, and transaction reference verification, the backend must be designed strictly as **stateless, versioned REST APIs** (`/api/v1/...`) with strong transactional integrity.

### Best Backend Technology: **NestJS (Node.js 22 + TypeScript)**
**Why NestJS is the optimal choice:**
1. **Full-Stack TypeScript & Zod Synergy:** The frontend already runs on Node 22 + TypeScript + Zod. NestJS lets you share validation rules, DTO types, and currency math directly with the frontend, eliminating contract drift.
2. **Clean API-First Modular Architecture:** Built-in dependency injection, module boundaries (`auth`, `catalog`, `wallet`, `orders`, `payments`, `merchant`, `admin`), `Guards` (JWT + RBAC for `user`, `merchant`, `admin`), `Interceptors`, and automatic **OpenAPI / Swagger** documentation.
3. **Production-Ready Security & Reliability:** Native support for rate-limiting (`@nestjs/throttler`), idempotency keys, webhook signature verification, and background job queues (**BullMQ**) for async top-up supplier fulfillment.

### Best Database: **PostgreSQL + Prisma ORM** (+ **Redis** for Cache/Queues)
**Why PostgreSQL is the optimal choice:**
1. **ACID Transactions & Row-Level Locking:** Wallet deposits, order deductions, and merchant batch checkouts require atomic updates (`SELECT ... FOR UPDATE` / `prisma.$transaction`). PostgreSQL prevents race conditions and negative-balance double-spending.
2. **Database-Level Replay Protection:** A `UNIQUE(payment_method_id, txn_reference)` constraint in PostgreSQL guarantees that a transfer reference (`txnId`) can **never** be reused—replacing the insecure client-side `usedTxnIds` array.
3. **Double-Entry Wallet Ledger:** Every wallet balance change is backed by an immutable `wallet_ledger` row (`type`, `amount_sar`, `balance_after`, `order_id`), ensuring full financial auditability.
4. **Relational + JSONB Flexibility:** Strict relational integrity for `users`, `wallets`, `orders`, and `ledger`, paired with `JSONB` columns for regional payment method metadata and external supplier responses.
5. **Redis (Recommended Companion):** Used for caching the 72-product catalog and exchange rates, JWT refresh-token blacklisting, API rate limiting, and **BullMQ** async order fulfillment queues.

---

## 3. Recommended Backend Folder & File Structure

```text
raseed-backend/
├── prisma/
│   ├── schema.prisma                 # PostgreSQL schema (Users, Wallets, Ledger, Products, Packages, Orders, PaymentMethods, Settings)
│   ├── migrations/                   # Versioned SQL migrations
│   └── seed.ts                       # Seeds the 72 products, packages, 12 payment methods, default rates & admin user
├── src/
│   ├── main.ts                       # App bootstrap, CORS, Helmet, global ValidationPipe, Swagger (/docs)
│   ├── app.module.ts                 # Root module importing Config, Throttler, Prisma, Redis, and feature modules
│   ├── common/
│   │   ├── decorators/
│   │   │   ├── current-user.decorator.ts
│   │   │   └── roles.decorator.ts    # @Roles('user' | 'merchant' | 'admin')
│   │   ├── filters/
│   │   │   └── http-exception.filter.ts
│   │   ├── guards/
│   │   │   ├── jwt-auth.guard.ts
│   │   │   └── roles.guard.ts
│   │   ├── interceptors/
│   │   │   └── idempotency.interceptor.ts  # Prevents duplicate POST /orders or /wallet/deposit requests
│   │   └── utils/
│   │       ├── currency.util.ts      # Server-side SAR/YER/USD/IQD conversion & rounding
│   │       └── order-number.util.ts  # Generates #ORD-... and #DEP-... identifiers
│   ├── config/
│   │   ├── env.validation.ts         # Zod validation for DATABASE_URL, REDIS_URL, JWT_SECRET, etc.
│   │   └── configuration.ts
│   ├── prisma/
│   │   ├── prisma.module.ts
│   │   └── prisma.service.ts
│   └── modules/
│       ├── auth/
│       │   ├── auth.module.ts
│       │   ├── auth.controller.ts    # POST /auth/signup, /auth/login, /auth/refresh, /auth/logout, GET /auth/me
│       │   ├── auth.service.ts       # Argon2/bcrypt hashing, JWT access + refresh tokens
│       │   ├── strategies/jwt.strategy.ts
│       │   └── dto/
│       ├── catalog/
│       │   ├── catalog.module.ts
│       │   ├── catalog.controller.ts # GET /catalog/categories, GET /catalog/products, GET /catalog/products/:slug
│       │   ├── catalog.service.ts    # Redis-cached catalog queries
│       │   └── dto/
│       ├── payments/
│       │   ├── payments.module.ts
│       │   ├── payments.controller.ts # GET /payments/methods, GET /payments/rates
│       │   ├── payments.service.ts
│       │   └── dto/
│       ├── wallet/
│       │   ├── wallet.module.ts
│       │   ├── wallet.controller.ts  # GET /wallet, GET /wallet/ledger, POST /wallet/deposit
│       │   ├── wallet.service.ts     # Atomic deposits & deductions with Prisma $transaction + txn replay check
│       │   └── dto/
│       ├── orders/
│       │   ├── orders.module.ts
│       │   ├── orders.controller.ts  # POST /orders, GET /orders, GET /orders/track/:query, GET /orders/:orderNum
│       │   ├── orders.service.ts     # Server-side price calculation, wallet/direct payment handling, serial code assignment
│       │   ├── orders.processor.ts   # BullMQ worker for async top-up fulfillment
│       │   └── dto/
│       ├── merchant/
│       │   ├── merchant.module.ts
│       │   ├── merchant.controller.ts # GET /merchant/catalog, POST /merchant/batch-orders, GET /merchant/stats
│       │   ├── merchant.service.ts   # Wholesale discount calculation & atomic batch deduction
│       │   └── dto/
│       ├── users/
│       │   ├── users.module.ts
│       │   ├── users.controller.ts   # PATCH /users/profile, GET/POST/DELETE /users/saved-ids, GET/POST/DELETE /users/favorites
│       │   ├── users.service.ts
│       │   └── dto/
│       └── admin/
│           ├── admin.module.ts
│           ├── admin.controller.ts   # GET/PATCH /admin/orders/:orderNum/status, POST /admin/wallet/adjust, GET/PATCH /admin/settings, PATCH /admin/payment-accounts
│           ├── admin.service.ts      # Audit-logged admin actions
│           └── dto/
├── test/
│   ├── app.e2e-spec.ts
│   └── wallet-concurrency.e2e-spec.ts
├── .env.example                      # DATABASE_URL (PostgreSQL), REDIS_URL, JWT_SECRET, etc.
├── nest-cli.json
├── package.json
└── tsconfig.json
```

---

## 4. Core REST API Endpoints Summary

| Module | Method & Endpoint | Auth | Purpose |
| :--- | :--- | :--- | :--- |
| **Auth** | `POST /api/v1/auth/signup` | Public | Register user/merchant + initialize SAR wallet |
| **Auth** | `POST /api/v1/auth/login` | Public | Authenticate & issue JWT access + refresh tokens |
| **Catalog** | `GET /api/v1/catalog/products` | Public | List products + packages (filter by category, search, `isNew`) |
| **Payments** | `GET /api/v1/payments/methods` | Public | Regional payment methods + current destination accounts |
| **Payments** | `GET /api/v1/payments/rates` | Public | Current exchange rates (`SAR`, `YER`, `USD`, `IQD`) |
| **Wallet** | `GET /api/v1/wallet` | User | Get current SAR balance & paginated ledger |
| **Wallet** | `POST /api/v1/wallet/deposit` | User | Submit deposit with `methodId`, `localAmount`, `txnId` (replay-checked) |
| **Orders** | `POST /api/v1/orders` | User | Create order (server recalculates SAR price; supports `wallet` or direct `txnId`) |
| **Orders** | `GET /api/v1/orders/track/:query` | User | Track order by `#orderNum` or `playerId` |
| **Merchant** | `POST /api/v1/merchant/batch-orders` | Merchant | Execute wholesale batch queue atomically from wallet |
| **Users** | `GET/POST/DELETE /api/v1/users/saved-ids` | User | Manage saved game/player IDs |
| **Users** | `GET/POST/DELETE /api/v1/users/favorites` | User | Manage product favorites |
| **Admin** | `PATCH /api/v1/admin/orders/:orderNum/status` | Admin | Approve/reject pending orders (triggers refund or serial code) |
| **Admin** | `POST /api/v1/admin/wallet/adjust` | Admin | Credit/debit user wallet with audit ledger entry |
| **Admin** | `PATCH /api/v1/admin/settings` | Admin | Update store name, WhatsApp, exchange rates, merchant discount |

---

## 5. Implementation Prompt (Copy & Paste)

Use the prompt below to instruct an AI coding agent or backend developer to build the entire API backend and prepare it for the Raseed Frontend:

```markdown
You are a Senior Backend Architect. Build a production-ready, API-first backend for **Raseed (رصيد)** — a digital top-up, gift card, and subscription platform whose React/TypeScript frontend is already built.

### Tech Stack
- **Runtime & Framework:** Node.js 22, NestJS, TypeScript (strict mode)
- **Database & ORM:** PostgreSQL 16 with Prisma ORM
- **Caching & Queues:** Redis 7 + BullMQ
- **Validation & Docs:** Zod / class-validator DTOs + OpenAPI (Swagger at `/docs`)
- **Auth & Security:** JWT (access + refresh tokens), Argon2 password hashing, RBAC (`user`, `merchant`, `admin`), Helmet, CORS, `@nestjs/throttler`, and `Idempotency-Key` support on mutating financial endpoints.

### Requirements
1. **Project Setup:**
   - Initialize a NestJS project in `raseed-backend/` connecting to PostgreSQL 16 and Redis 7 via `.env` (validated with Zod; no Docker required), and provide `.env.example`.
   - Prefix all routes with `/api/v1`.

2. **Prisma Database Schema (`prisma/schema.prisma`):**
   - `User` (`id`, `name`, `email` unique, `phone`, `passwordHash`, `role`: `USER | MERCHANT | ADMIN`, `preferredCurrency`: `SAR | YER | USD`, `createdAt`).
   - `Wallet` (`id`, `userId` unique, `balanceSar` `Decimal(12,2)` >= 0, `updatedAt`).
   - `WalletLedger` (`id`, `walletId`, `type`: `IN | OUT`, `orderNum`, `method`, `details`, `target`, `localAmount`, `sarAmount` `Decimal(12,2)`, `balanceAfter` `Decimal(12,2)`, `createdAt`).
   - `UsedTransaction` (`id`, `paymentMethodId`, `txnReference`, `userId`, `createdAt`) with `@@unique([paymentMethodId, txnReference])` to strictly prevent replay attacks.
   - `Product` & `Package` (supporting categories `games`, `cards`, `services`, `entertainment`, `chat`, `pc`, `inputType`, `hasCode`, `priceSAR`, `originalPriceSAR`, `badge`).
   - `Order` (`id`, `orderNum` unique, `userId`, `productId`, `packageId`, `appName`, `pkgName`, `playerId`, `payMethod`, `amountDisplay`, `amountSar` `Decimal(12,2)`, `wholesaleSar`, `profitSar`, `status`: `COMPLETED | PENDING | REJECTED`, `serialCode`, `contact`, `createdAt`).
   - `SavedPlayerId` (`id`, `userId`, `game`, `playerId`, `label`).
   - `Favorite` (`userId`, `productId` composite unique).
   - `PaymentMethod` (`id`, `country`, `category`, `name`, `accountNumber`, `accountName`, `currency`, `minAmount`, `instructions`, `isActive`).
   - `StoreSetting` (`key` unique, `value` JSON/string for `storeName`, `whatsapp`, `rates`, `merchantDiscount`).
   - Write `prisma/seed.ts` to seed default settings, all 12 regional payment methods, sample products/packages, and an initial admin account.

3. **Core Business Logic & Financial Safety:**
   - **Never trust client prices:** On `POST /api/v1/orders` and `POST /api/v1/merchant/batch-orders`, look up package `priceSAR` and `StoreSetting.merchantDiscount` on the server.
   - **Atomic Wallet Operations:** Wrap every wallet deduction/deposit in `prisma.$transaction` with row-level locking (`SELECT ... FOR UPDATE` on `Wallet`) so balance never goes negative under concurrent requests.
   - **Replay Protection:** For direct payment orders or wallet deposits, insert into `UsedTransaction` inside the same DB transaction; if the unique constraint fails, return `409 Conflict` (`Duplicate transaction reference`).
   - **Order Status Transitions (Admin):** When an admin marks a `PENDING` wallet-paid order as `REJECTED`, atomically refund `amountSar` back to the user's `Wallet` and record a `WalletLedger` `IN` entry.

4. **API Modules to Implement:**
   - `auth` (`/auth/signup`, `/auth/login`, `/auth/refresh`, `/auth/logout`, `/auth/me`)
   - `catalog` (`/catalog/categories`, `/catalog/products`, `/catalog/products/:slug`) — cached in Redis
   - `payments` (`/payments/methods`, `/payments/rates`)
   - `wallet` (`/wallet`, `/wallet/ledger`, `/wallet/deposit`)
   - `orders` (`/orders`, `/orders/track/:query`, `/orders/:orderNum`)
   - `merchant` (`/merchant/catalog`, `/merchant/batch-orders`, `/merchant/stats`) — restricted to `MERCHANT` / `ADMIN`
   - `users` (`/users/profile`, `/users/saved-ids`, `/users/favorites`)
   - `admin` (`/admin/orders`, `/admin/orders/:orderNum/status`, `/admin/wallet/adjust`, `/admin/settings`, `/admin/payment-accounts`) — restricted to `ADMIN`

5. **Testing & Verification:**
   - Write unit tests for currency conversion, wholesale discount math, and order creation.
   - Write an e2e concurrency test verifying that two simultaneous `POST /api/v1/orders` requests against a wallet with insufficient balance for both will succeed once and fail once with `400 Bad Request`.
   - Ensure `npm run build` and `npm test` pass cleanly.
```
