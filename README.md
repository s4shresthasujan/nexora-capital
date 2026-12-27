# Nexora Capital

### Invest with Purpose. Grow with Confidence.

Nexora Capital is a modern investment management web application designed to demonstrate how investors can monitor portfolios, explore investment products, track simulated transactions, and make informed investment decisions through technology-driven insights.

The platform provides separate experiences for visitors, investors, and administrators, with a focus on transparency, security, usability, and long-term investment education.

> **Important Disclaimer:** Nexora Capital is an educational and demonstration project. All investment products, portfolio values, prices, returns, deposits, withdrawals, and transactions are simulated. This platform does not handle real money, execute real trades, provide custody services, or solicit public investments.

---

## 1. Project Objectives

The primary objectives of Nexora Capital are:

- Build a modern and responsive investment management platform.
- Provide investors with portfolio monitoring and performance insights.
- Demonstrate investment product and transaction management.
- Implement secure authentication and role-based access control.
- Maintain accurate financial calculations and transaction records.
- Provide AI-powered financial education and portfolio explanations.
- Demonstrate full-stack development using modern web technologies.

## 2. Key Features

### Public Website

- Professional company homepage.
- About, Services, and Investment Strategy pages.
- Investment product listings.
- Sample portfolio and simulated performance.
- Financial insights and educational articles.
- Compound interest calculator.
- Contact and FAQ sections.
- User registration and login.

### Investor Dashboard

- Portfolio overview.
- Total investment and portfolio valuation.
- Profit and loss calculations.
- Investment allocation charts.
- Holdings management.
- Simulated investment transactions.
- Transaction history.
- Investment goals.
- Watchlist.
- Notifications.
- Portfolio reports.
- AI-powered investment education.

### Admin Dashboard

- Dashboard statistics.
- User management.
- Investment product management.
- Transaction approval and rejection.
- Portfolio monitoring.
- Content management.
- Announcements.
- Audit logs.

### AI Features

- Financial education assistant.
- Portfolio explanation.
- Diversification and concentration insights.
- Investment article summaries.
- Investment goal planning assistance.

AI-generated content is educational and must not replace professional financial advice.

## 3. Technology Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Lucide React
- Recharts
- Sonner

### Backend

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL

### Authentication and Security

- JSON Web Tokens (JWT)
- HTTP-only cookies
- bcrypt password hashing
- Role-based access control (RBAC)
- Zod validation
- Helmet
- Express Rate Limit

### Additional Tools

- Git and GitHub
- Postman
- PDFKit
- AI provider SDK

## 4. Project Architecture

Nexora Capital follows a three-layer architecture.

```text
Nexora Capital
│
├── client/
│   └── React + Vite
│       ├── Components
│       ├── Pages
│       ├── Routes
│       ├── Context
│       ├── Services
│       └── Utils
│
├── server/
│   └── Node.js + Express
│       ├── Controllers
│       ├── Routes
│       ├── Services
│       ├── Middleware
│       ├── Validators
│       └── Prisma
│
├── docs/
│   ├── requirements.md
│   ├── architecture.md
│   ├── database-design.md
│   ├── design-system.md
│   ├── homepage-wireframe.md
│   ├── investor-dashboard-wireframe.md
│   ├── admin-dashboard-wireframe.md
│   └── application-page-map-and-frontend-architecture.md
│
├── README.md
└── .gitignore
```

The frontend communicates with the backend through REST APIs. The backend handles business logic, authentication, financial calculations, and database operations.

PostgreSQL stores application data, while Prisma manages database access and relationships.

## 5. Database Design

The application uses PostgreSQL as its relational database.

The planned database entities include:

- Users
- Investor Profiles
- Investment Accounts
- Investment Products
- Portfolios
- Holdings
- Price History
- Transactions
- Cash Ledger Entries
- Portfolio Snapshots
- Investment Goals
- Watchlist Items
- Notifications
- AI Conversations
- AI Messages
- Audit Logs

Financial data uses appropriate decimal database types rather than floating-point storage.

Cash balances are derived from completed ledger entries, and financial transaction history is designed to remain auditable.

See `docs/database-design.md` for the complete database documentation.

## 6. Financial Calculation Rules

The platform uses backend-controlled financial calculations.

**Portfolio Market Value**

Market Value = Σ (Units × Current Price)

**Cost Basis**

Cost Basis = Units × Average Purchase Cost

**Unrealized Profit/Loss**

Unrealized P/L = Market Value − Cost Basis

**Portfolio Value**

Portfolio Value = Cash Balance + Total Holdings Market Value

**Investment Allocation**

Allocation (%) = (Holding Market Value / Portfolio Value) × 100

All financial calculations must be validated on the backend. The frontend must not be treated as the source of truth for financial information.

## 7. Security Considerations

Security and financial integrity are important design principles.

The application is designed to include:

- Password hashing.
- Secure HTTP-only authentication cookies.
- Role-based access control.
- Server-side input validation.
- Protected API routes.
- Resource ownership verification.
- Rate limiting.
- Secure environment variable management.
- Database transactions for financial operations.
- Idempotency protections against duplicate processing.
- Append-only financial ledger records.
- Administrative audit logs.

## 8. Installation and Setup

### Prerequisites

Install the following before running the application:

- Node.js
- npm
- PostgreSQL
- Git

### Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```bash
cd nexora-capital
```

### Frontend Setup

Navigate to the client directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will normally run at:

```text
http://localhost:5173
```

### Backend Setup

The backend setup instructions will be added after the Express server, Prisma, and PostgreSQL configuration are implemented.

## 9. Environment Variables

Sensitive information must be stored in environment variables and must never be committed to GitHub.

The backend will use a `.env` file for configuration such as:

- Database connection URL.
- JWT secrets.
- Frontend origin.
- AI provider API key.
- Application environment.
- Backend port.

A `.env.example` file will document the required variables without exposing actual secrets.

## 10. Project Development Roadmap

The project is being developed in phases.

| Phase  | Description                                              |
| ------ | -------------------------------------------------------- |
| Day 1  | Requirements, planning, architecture and database design |
| Day 2  | UI/UX design and wireframes                              |
| Day 3  | Frontend foundation and public website                   |
| Day 4  | Investor dashboard frontend                              |
| Day 5  | Backend and database setup                               |
| Day 6  | Authentication and authorization                         |
| Day 7  | Investment product management                            |
| Day 8  | Portfolio and holdings engine                            |
| Day 9  | Simulated transaction lifecycle                          |
| Day 10 | Admin dashboard                                          |
| Day 11 | Reports and notifications                                |
| Day 12 | AI educational assistant                                 |
| Day 13 | AI portfolio analysis                                    |
| Day 14 | Testing and security                                     |
| Day 15 | Deployment                                               |
| Day 16 | Final documentation and polishing                        |

## 11. Design System

Nexora Capital follows a premium financial brand identity.

| Element         | Value     |
| --------------- | --------- |
| Primary Navy    | `#101B30` |
| Secondary Navy  | `#172842` |
| Gold            | `#D6B46A` |
| Page Background | `#F7F8FA` |
| White           | `#FFFFFF` |
| Secondary Text  | `#64748B` |
| Success         | `#16A36A` |
| Danger          | `#DC5555` |

**Typography**

- Playfair Display for headings.
- Inter for body text and user interfaces.

The design emphasizes simplicity, readability, consistency, and responsiveness.

## 12. Current Development Status

The project is currently under active development.

Completed:

- Project requirements and documentation.
- System architecture documentation.
- Database design documentation.
- Design system documentation.
- Public homepage wireframe.
- Investor dashboard wireframe.
- Admin dashboard wireframe.
- Application page map.
- React and Vite setup.
- Tailwind CSS configuration.
- Frontend dependencies.
- Frontend folder architecture.
- Reusable Logo component.
- Responsive Navbar component.

Upcoming:

- Footer component.
- Public website layout.
- Homepage implementation.
- Remaining public pages.
- Investor dashboard.
- Backend and database integration.

## 13. Future Improvements

Potential future enhancements include:

- Advanced portfolio analytics.
- More comprehensive investment risk analysis.
- Additional AI-powered educational tools.
- Improved reporting and visualization.
- Two-factor authentication.
- Real-time market data integration for educational display.

Any real financial services or transactions would require appropriate legal and regulatory authorization before implementation.

## 14. License

This project is currently developed for educational and portfolio demonstration purposes.

A formal open-source license can be added if the project is later released for public reuse.

---

**Nexora Capital**

_Invest with Purpose. Grow with Confidence._
