# Nexora Capital — Database Design

**Project:** Nexora Capital — Investment Management Platform  
**Version:** 1.0  
**Database:** PostgreSQL  
**ORM:** Prisma  
**Purpose:** Database design for an educational platform using simulated investment data only.

---

## 1. Database Overview

Nexora Capital uses a relational PostgreSQL database. The database stores user accounts, investor profiles, simulated investment accounts, investment products, portfolios, holdings, transactions, cash movements, historical prices, reports, and application activity.

PostgreSQL is suitable because the platform contains strongly related data and financial operations that must remain consistent. Foreign keys, unique constraints, database transactions, and indexes help protect data integrity.

Prisma ORM will be used by the Node.js backend to define models and communicate with PostgreSQL.

### 1.1 Main design principles

- **Relational structure:** Related records are connected using primary keys and foreign keys.
- **Data integrity:** Constraints prevent invalid references and duplicate records.
- **Financial accuracy:** Monetary and unit values use decimal database types rather than floating-point types.
- **Auditing:** Completed financial activity is preserved in transaction, ledger, and audit records.
- **Backend ownership:** The backend is responsible for authorization, validation, and financial calculations. The frontend cannot directly access the database.
- **Simulation only:** All products, prices, balances, returns, and transactions are fictional and simulated. The system does not accept real money or execute real trades.

### 1.2 Main entities

The initial database contains these entities:

1. `users`
2. `investor_profiles`
3. `investment_accounts`
4. `investment_products`
5. `portfolios`
6. `holdings`
7. `price_history`
8. `transactions`
9. `cash_ledger_entries`
10. `portfolio_snapshots`
11. `investment_goals`
12. `watchlist_items`
13. `notifications`
14. `ai_conversations`
15. `ai_messages`
16. `audit_logs`

---

## 2. Entity Relationship Diagram

The following ER diagram describes the main database relationships.

```mermaid
erDiagram
    USERS ||--o| INVESTOR_PROFILES : has
    USERS ||--o| INVESTMENT_ACCOUNTS : owns
    INVESTMENT_ACCOUNTS ||--|| PORTFOLIOS : has
    PORTFOLIOS ||--o{ HOLDINGS : contains
    INVESTMENT_PRODUCTS ||--o{ HOLDINGS : held_as
    INVESTMENT_PRODUCTS ||--o{ PRICE_HISTORY : has
    INVESTMENT_ACCOUNTS ||--o{ TRANSACTIONS : records
    INVESTMENT_PRODUCTS ||--o{ TRANSACTIONS : references
    USERS o|--o{ TRANSACTIONS : reviews
    INVESTMENT_ACCOUNTS ||--o{ CASH_LEDGER_ENTRIES : records
    TRANSACTIONS ||--o{ CASH_LEDGER_ENTRIES : generates
    PORTFOLIOS ||--o{ PORTFOLIO_SNAPSHOTS : records
    USERS ||--o{ INVESTMENT_GOALS : creates
    USERS ||--o{ WATCHLIST_ITEMS : owns
    INVESTMENT_PRODUCTS ||--o{ WATCHLIST_ITEMS : appears_in
    USERS ||--o{ NOTIFICATIONS : receives
    USERS ||--o{ AI_CONVERSATIONS : starts
    AI_CONVERSATIONS ||--o{ AI_MESSAGES : contains
    USERS o|--o{ AUDIT_LOGS : performs
```

**Notation:** `||` means exactly one, `o|` means zero or one, and `o{` means zero or many.

---

## 3. Table Descriptions and Fields

The field types below are logical PostgreSQL types. Exact Prisma model syntax and enum declarations will be implemented later.

### 3.1 `users`

Stores login credentials and the role assigned to each registered user.

| Field | PostgreSQL type | Rules / purpose |
|---|---|---|
| `id` | UUID | Primary key |
| `full_name` | VARCHAR(120) | Required |
| `email` | VARCHAR(255) | Required, unique; normalized to lowercase |
| `password_hash` | VARCHAR(255) | Required; stores a password hash, never a plain-text password |
| `role` | ENUM | `INVESTOR` or `ADMIN`; default `INVESTOR` |
| `is_active` | BOOLEAN | Required; default true |
| `created_at` | TIMESTAMPTZ | Required |
| `updated_at` | TIMESTAMPTZ | Required |

### 3.2 `investor_profiles`

Stores additional information about an investor. It is separate from login credentials.

| Field | PostgreSQL type | Rules / purpose |
|---|---|---|
| `id` | UUID | Primary key |
| `user_id` | UUID | Required, unique foreign key to `users.id` |
| `phone` | VARCHAR(30) | Optional |
| `address` | TEXT | Optional |
| `date_of_birth` | DATE | Optional |
| `risk_profile` | ENUM | `LOW`, `MODERATE`, `HIGH`; nullable until assessed |
| `created_at` | TIMESTAMPTZ | Required |
| `updated_at` | TIMESTAMPTZ | Required |

### 3.3 `investment_accounts`

Represents an investor's simulated investment account.

| Field | PostgreSQL type | Rules / purpose |
|---|---|---|
| `id` | UUID | Primary key |
| `user_id` | UUID | Required, unique foreign key to `users.id` |
| `account_number` | VARCHAR(40) | Required, unique simulated account number |
| `status` | ENUM | `ACTIVE`, `SUSPENDED`, `CLOSED` |
| `created_at` | TIMESTAMPTZ | Required |
| `updated_at` | TIMESTAMPTZ | Required |

For the first version, each user has one investment account. The unique constraint on `user_id` enforces this rule.

### 3.4 `investment_products`

Stores the simulated products investors can explore and hold.

| Field | PostgreSQL type | Rules / purpose |
|---|---|---|
| `id` | UUID | Primary key |
| `name` | VARCHAR(150) | Required |
| `slug` | VARCHAR(180) | Required, unique URL-friendly identifier |
| `description` | TEXT | Required |
| `category` | VARCHAR(80) | Required; e.g. equity, fixed income, or fund |
| `risk_level` | ENUM | `LOW`, `MODERATE`, `HIGH` |
| `current_price` | DECIMAL(20,8) | Latest simulated unit price; non-negative |
| `minimum_investment` | DECIMAL(20,2) | Non-negative |
| `currency` | CHAR(3) | ISO currency code; use `NPR` for the initial demo |
| `is_active` | BOOLEAN | Required; default true |
| `created_at` | TIMESTAMPTZ | Required |
| `updated_at` | TIMESTAMPTZ | Required |

`current_price` is the latest displayed simulated price. Historical observations are stored separately in `price_history`. The backend must update these consistently.

### 3.5 `portfolios`

Stores an investor's portfolio container.

| Field | PostgreSQL type | Rules / purpose |
|---|---|---|
| `id` | UUID | Primary key |
| `account_id` | UUID | Required, unique foreign key to `investment_accounts.id` |
| `name` | VARCHAR(120) | Required |
| `created_at` | TIMESTAMPTZ | Required |
| `updated_at` | TIMESTAMPTZ | Required |

The unique `account_id` means each investment account has one portfolio in the initial version.

### 3.6 `holdings`

Stores the quantity and average cost of each product held in a portfolio.

| Field | PostgreSQL type | Rules / purpose |
|---|---|---|
| `id` | UUID | Primary key |
| `portfolio_id` | UUID | Required foreign key to `portfolios.id` |
| `product_id` | UUID | Required foreign key to `investment_products.id` |
| `units` | DECIMAL(24,8) | Required; quantity currently held |
| `average_cost` | DECIMAL(20,8) | Required; weighted average cost per unit |
| `updated_at` | TIMESTAMPTZ | Required |

A unique constraint on (`portfolio_id`, `product_id`) prevents duplicate holding rows for the same product in one portfolio. A holding with zero units may be retained for history or removed according to the chosen service policy; the transaction ledger remains the historical record.

### 3.7 `price_history`

Stores historical simulated prices for each investment product.

| Field | PostgreSQL type | Rules / purpose |
|---|---|---|
| `id` | UUID | Primary key |
| `product_id` | UUID | Required foreign key to `investment_products.id` |
| `price` | DECIMAL(20,8) | Required; must be greater than or equal to zero |
| `recorded_at` | TIMESTAMPTZ | Required |

Create an index on (`product_id`, `recorded_at`) to efficiently retrieve a product's price history.

### 3.8 `transactions`

Stores investor requests and their processing status. It records deposits, withdrawals, purchases, and sales in the simulated environment.

| Field | PostgreSQL type | Rules / purpose |
|---|---|---|
| `id` | UUID | Primary key |
| `account_id` | UUID | Required foreign key to `investment_accounts.id` |
| `product_id` | UUID | Nullable; required for `BUY` and `SELL` |
| `type` | ENUM | `DEPOSIT`, `WITHDRAWAL`, `BUY`, `SELL` |
| `status` | ENUM | `PENDING`, `COMPLETED`, `REJECTED`, `FAILED` |
| `amount` | DECIMAL(20,2) | Requested monetary amount; positive |
| `units` | DECIMAL(24,8) | Nullable; required for product trades |
| `requested_unit_price` | DECIMAL(20,8) | Nullable; simulated price when request is submitted |
| `executed_unit_price` | DECIMAL(20,8) | Nullable until execution |
| `idempotency_key` | VARCHAR(100) | Required unique key for preventing duplicate submissions or processing |
| `reviewed_by` | UUID | Nullable foreign key to `users.id` |
| `reviewed_at` | TIMESTAMPTZ | Nullable |
| `rejection_reason` | TEXT | Nullable |
| `created_at` | TIMESTAMPTZ | Required |
| `updated_at` | TIMESTAMPTZ | Required |
| `executed_at` | TIMESTAMPTZ | Nullable; set when completed |

A pending request is not a completed financial movement. Only a successfully processed request may create cash ledger entries and update holdings. The backend must validate the relationship between `type`, `product_id`, `units`, and `amount`.

### 3.9 `cash_ledger_entries`

Stores the signed cash movements generated by completed transactions. This ledger is the source of truth for simulated cash balance.

| Field | PostgreSQL type | Rules / purpose |
|---|---|---|
| `id` | UUID | Primary key |
| `account_id` | UUID | Required foreign key to `investment_accounts.id` |
| `transaction_id` | UUID | Required foreign key to `transactions.id` |
| `amount` | DECIMAL(20,2) | Signed amount; positive adds cash, negative removes cash |
| `entry_type` | ENUM | `DEPOSIT`, `WITHDRAWAL`, `BUY`, `SELL`, `ADJUSTMENT` |
| `created_at` | TIMESTAMPTZ | Required |

Each ledger entry is immutable after creation. For the initial workflow, a completed transaction creates the appropriate ledger movement. A unique constraint on (`transaction_id`, `entry_type`) can prevent duplicate entries of the same type for a transaction. If a correction is needed, create a compensating entry rather than editing an existing entry.

### 3.10 `portfolio_snapshots`

Stores periodic portfolio valuation snapshots for performance charts.

| Field | PostgreSQL type | Rules / purpose |
|---|---|---|
| `id` | UUID | Primary key |
| `portfolio_id` | UUID | Required foreign key to `portfolios.id` |
| `cash_value` | DECIMAL(20,2) | Cash balance at snapshot time |
| `holdings_value` | DECIMAL(20,2) | Total market value of holdings |
| `total_value` | DECIMAL(20,2) | Cash value plus holdings value |
| `recorded_at` | TIMESTAMPTZ | Required |

Snapshots are historical observations. They should not be silently rewritten when current prices change.

### 3.11 `investment_goals`

Stores financial goals created by investors.

| Field | PostgreSQL type | Rules / purpose |
|---|---|---|
| `id` | UUID | Primary key |
| `user_id` | UUID | Required foreign key to `users.id` |
| `title` | VARCHAR(150) | Required |
| `description` | TEXT | Optional |
| `target_amount` | DECIMAL(20,2) | Required, greater than zero |
| `target_date` | DATE | Required |
| `status` | ENUM | `ACTIVE`, `COMPLETED`, `CANCELLED` |
| `created_at` | TIMESTAMPTZ | Required |
| `updated_at` | TIMESTAMPTZ | Required |

### 3.12 `watchlist_items`

Connects users to products they want to follow.

| Field | PostgreSQL type | Rules / purpose |
|---|---|---|
| `id` | UUID | Primary key |
| `user_id` | UUID | Required foreign key to `users.id` |
| `product_id` | UUID | Required foreign key to `investment_products.id` |
| `created_at` | TIMESTAMPTZ | Required |

A unique constraint on (`user_id`, `product_id`) prevents a user from adding the same product more than once.

### 3.13 `notifications`

Stores notifications for users.

| Field | PostgreSQL type | Rules / purpose |
|---|---|---|
| `id` | UUID | Primary key |
| `user_id` | UUID | Required foreign key to `users.id` |
| `title` | VARCHAR(150) | Required |
| `message` | TEXT | Required |
| `is_read` | BOOLEAN | Required; default false |
| `created_at` | TIMESTAMPTZ | Required |

### 3.14 `ai_conversations`

Stores AI assistant conversation sessions.

| Field | PostgreSQL type | Rules / purpose |
|---|---|---|
| `id` | UUID | Primary key |
| `user_id` | UUID | Required foreign key to `users.id` |
| `title` | VARCHAR(180) | Optional |
| `created_at` | TIMESTAMPTZ | Required |
| `updated_at` | TIMESTAMPTZ | Required |

### 3.15 `ai_messages`

Stores messages belonging to an AI conversation.

| Field | PostgreSQL type | Rules / purpose |
|---|---|---|
| `id` | UUID | Primary key |
| `conversation_id` | UUID | Required foreign key to `ai_conversations.id` |
| `role` | ENUM | `USER` or `ASSISTANT` |
| `content` | TEXT | Required |
| `created_at` | TIMESTAMPTZ | Required |

### 3.16 `audit_logs`

Records sensitive actions, especially administrative and financial workflow events.

| Field | PostgreSQL type | Rules / purpose |
|---|---|---|
| `id` | UUID | Primary key |
| `actor_id` | UUID | Nullable foreign key to `users.id`; nullable for system-generated events |
| `action` | VARCHAR(100) | Required; e.g. `TRANSACTION_APPROVED` |
| `entity_type` | VARCHAR(80) | Required; e.g. `TRANSACTION` |
| `entity_id` | UUID | Identifier of the affected record |
| `details` | JSONB | Optional structured event details; do not store passwords or secrets |
| `created_at` | TIMESTAMPTZ | Required |

Audit records should be append-only for normal application users. Access to audit logs must be restricted.

---

## 4. Relationships

The main relationships are:

| Parent entity | Child entity | Relationship | Explanation |
|---|---|---|---|
| `users` | `investor_profiles` | One-to-zero-or-one | A user may have one investor profile |
| `users` | `investment_accounts` | One-to-zero-or-one | Each user may have one simulated account |
| `investment_accounts` | `portfolios` | One-to-one | Each account has one portfolio |
| `portfolios` | `holdings` | One-to-many | A portfolio can contain many product holdings |
| `investment_products` | `holdings` | One-to-many | A product can be held in many portfolios |
| `investment_products` | `price_history` | One-to-many | A product has many historical price observations |
| `investment_accounts` | `transactions` | One-to-many | An account can have many transaction requests |
| `investment_accounts` | `cash_ledger_entries` | One-to-many | An account has many cash movements |
| `transactions` | `cash_ledger_entries` | One-to-many | A completed transaction may create one or more ledger entries |
| `portfolios` | `portfolio_snapshots` | One-to-many | A portfolio can have many historical snapshots |
| `users` | `investment_goals` | One-to-many | A user can create multiple goals |
| `users` | `watchlist_items` | One-to-many | A user can have multiple watchlist entries |
| `investment_products` | `watchlist_items` | One-to-many | A product can appear in many users' watchlists |
| `users` | `notifications` | One-to-many | A user can receive multiple notifications |
| `users` | `ai_conversations` | One-to-many | A user can start multiple conversations |
| `ai_conversations` | `ai_messages` | One-to-many | A conversation contains multiple messages |
| `users` | `audit_logs` | One-to-many | A user may perform multiple recorded actions |

Foreign keys will enforce these relationships in the database. The backend must also check that the authenticated user owns the account, portfolio, goal, watchlist, or conversation being accessed.

---

## 5. Financial Calculation Rules

All financial calculations must be performed by backend services using trusted database values. The frontend may display returned results but must not be treated as the source of financial truth.

### 5.1 Cash balance

Cash balance is calculated from all posted ledger entries for an account:

```text
Cash Balance = SUM(cash_ledger_entries.amount)
```

Pending and rejected requests do not affect cash balance.

### 5.2 Holding market value

For each holding:

```text
Holding Market Value = Units Held × Current Unit Price
```

### 5.3 Holding cost basis

Using the weighted-average-cost method:

```text
Holding Cost Basis = Units Held × Average Cost per Unit
```

### 5.4 Unrealized profit or loss

```text
Unrealized P/L = Holding Market Value − Holding Cost Basis
```

### 5.5 Portfolio holdings value

```text
Holdings Value = SUM(all holding market values)
```

### 5.6 Total portfolio value

```text
Portfolio Value = Cash Balance + Holdings Value
```

### 5.7 Portfolio allocation

For an individual holding:

```text
Allocation (%) = (Holding Market Value / Portfolio Value) × 100
```

If portfolio value is zero, allocation should be returned as zero or treated as unavailable; the backend must avoid division by zero.

### 5.8 Portfolio return

For a simple unrealized return calculation:

```text
Unrealized Return (%) =
((Current Holdings Value − Holdings Cost Basis) / Holdings Cost Basis) × 100
```

If cost basis is zero, the backend must avoid division by zero. This metric does not represent a complete time-weighted or money-weighted investment return. Deposits, withdrawals, and cash flows must be considered separately for more advanced performance calculations.

### 5.9 Buy and sell processing

- A buy request must be validated against available simulated cash and product rules.
- A sell request must be validated against the investor's available units.
- A completed buy reduces cash and increases the holding quantity and cost basis.
- A completed sell increases cash and reduces the holding quantity and cost basis.
- The selected cost-basis method for the MVP is weighted average cost.
- Transaction processing, ledger creation, and holding updates must occur atomically in one database transaction.

### 5.10 Decimal precision

Use PostgreSQL `DECIMAL` / Prisma `Decimal` for money, prices, units, and calculated financial values. Do not use JavaScript `Number` for authoritative financial arithmetic. Define rounding rules at the service boundary and use the currency's appropriate precision for displayed monetary amounts.

---

## 6. Database Constraints and Security Rules

### 6.1 Primary keys

Every table must have a primary key. UUIDs will be used for record identifiers.

### 6.2 Foreign keys

Foreign keys must prevent records from referencing nonexistent users, accounts, products, portfolios, transactions, or conversations.

### 6.3 Unique constraints

At minimum, enforce:

- `users.email`
- `investment_accounts.user_id`
- `investment_accounts.account_number`
- `portfolios.account_id`
- `investment_products.slug`
- (`holdings.portfolio_id`, `holdings.product_id`)
- `transactions.idempotency_key`
- (`watchlist_items.user_id`, `watchlist_items.product_id`)

### 6.4 Check constraints and validation

Where practical, enforce database checks such as:

- Monetary amounts must be positive for transaction requests.
- Product prices and minimum investment values must not be negative.
- Holding units must not be negative.
- Average cost must not be negative.
- Goal target amounts must be greater than zero.
- Portfolio snapshot values must not be negative.

The backend must validate more complex rules, including transaction type, product requirements, available cash, available units, account status, and transaction status transitions.

### 6.5 Transaction integrity

- Process a financial request only once.
- Use an idempotency key to prevent duplicate submissions or processing.
- Use a database transaction when updating a transaction, cash ledger, and holding.
- Lock or otherwise safely coordinate affected account and holding records when concurrent requests could overspend cash or units.
- A pending request must not change the cash ledger or holdings.
- Only authorized administrators may approve or reject requests.
- Store who reviewed a request and when it was reviewed.
- Do not silently edit or delete completed transaction and cash ledger history.
- Correct mistakes with compensating records and an audit event.

### 6.6 Authentication and authorization

- Store only securely hashed passwords.
- Never store plain-text passwords.
- Enforce role-based access control in backend middleware and services.
- Check record ownership on every investor-specific operation.
- Do not rely on frontend route protection as the only security control.
- Use secure HTTP-only cookies for authentication.
- Keep secrets and database credentials in environment variables.

### 6.7 Privacy and audit logging

- Restrict access to personal and financial information.
- Do not store passwords, session tokens, or API secrets in audit log details.
- Record sensitive administrative actions.
- Restrict audit log access to authorized administrators.
- Use append-only application behavior for audit logs and financial ledger entries.

### 6.8 Indexes

Add indexes to fields commonly used for lookup and filtering, including:

- `users.email`
- `investment_accounts.account_number`
- `transactions.account_id`
- `transactions.status`
- `transactions.created_at`
- `holdings.portfolio_id`
- `price_history(product_id, recorded_at)`
- `notifications(user_id, is_read)`
- `audit_logs(created_at)`
- `ai_conversations.user_id`

### 6.9 Deletion policy

Avoid cascading deletion of financial history. Deactivate users and products where appropriate instead of deleting records referenced by transactions, ledger entries, holdings, or audit logs. Define explicit deletion behavior for non-financial data before implementing it.

### 6.10 Simulation disclaimer

This database supports a software demonstration only. All account balances, investment products, prices, portfolio values, and transaction activity are simulated. No real funds are accepted, held, transferred, or invested.
