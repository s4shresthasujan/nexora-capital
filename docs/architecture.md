# Nexora Capital — System Architecture

## 1. Architecture Pattern

Nexora Capital uses a three-layer client-server architecture.

1. Presentation Layer — React frontend.
2. Application Layer — Node.js and Express backend.
3. Data Layer — PostgreSQL database with Prisma ORM.

## 2. Presentation Layer

The frontend is responsible for:

- Displaying public company pages.
- Providing investor and administrator dashboards.
- Handling user interactions.
- Displaying portfolio charts and financial information.
- Communicating with backend REST APIs.

Technologies: React, Vite, Tailwind CSS, React Router, Recharts and Lucide React.

## 3. Application Layer

The backend handles:

- Authentication and authorization.
- User and product management.
- Portfolio calculations.
- Simulated investment transactions.
- Administrative operations.
- AI assistant integration.
- Notifications and PDF report generation.

Technologies: Node.js, Express.js, Prisma and Zod.

## 4. Data Layer

PostgreSQL stores:

- User accounts and investor profiles.
- Investment products.
- Investment accounts.
- Portfolios and holdings.
- Transactions and audit logs.
- Price history.
- Watchlists and investment goals.
- Notifications and AI conversations.

Prisma ORM provides structured database access.

## 5. External Services

The backend may communicate with an external AI provider to generate educational responses and portfolio explanations.

AI API credentials must remain on the backend and must never be exposed to the frontend.

## 6. Communication Flow

1. Users interact with the React frontend.
2. React sends HTTP requests to the Express REST API.
3. Express middleware handles authentication, authorization and validation.
4. Controllers receive and process requests.
5. Services execute business logic.
6. Prisma communicates with PostgreSQL.
7. Express returns responses to the frontend.
8. React updates the user interface.

## 7. Security Architecture

- Use secure password hashing.
- Use HTTP-only authentication cookies.
- Enforce role-based access control.
- Validate incoming requests.
- Verify resource ownership.
- Protect sensitive API endpoints.
- Use database transactions for financial operations.
- Maintain auditable financial records.
- Keep API credentials in environment variables.

## 8. Financial Data Integrity

All investment activity is simulated.

Financial calculations must happen on the backend. Related financial updates must use database transactions. Processed requests must not be processed a second time.

Historical transaction records and audit logs must be preserved.
