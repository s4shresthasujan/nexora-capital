# Nexora Capital

## Software Requirements Specification (SRS)

**Project:** Nexora Capital — Investment Management Platform  
**Version:** 1.0  
**Location:** Kathmandu, Nepal  
**Project type:** Full-stack web application

## 1. Project Overview

Nexora Capital is a simulated investment management platform designed to demonstrate how investors can monitor portfolios, explore investment products, track transactions, and receive AI-powered financial education.

The platform will provide three main experiences:

- Public company website.
- Investor dashboard.
- Administrator dashboard.

**Important:** This is an educational software project. All investment products, prices, returns, transactions, and portfolio values are simulated. The platform will not accept real money, execute real trades, or provide actual investment management services.

## 2. Project Objectives

1. Build a professional investment company website.
2. Allow users to register and securely log in.
3. Provide investors with portfolio tracking and performance analytics.
4. Simulate investment transactions.
5. Allow administrators to manage users, products, and transaction requests.
6. Provide AI-powered financial education and portfolio explanations.
7. Demonstrate secure backend development and relational database management.

## 3. User Roles

### 3.1 Visitor

- View the homepage and company information.
- Explore investment products and strategies.
- Read financial articles.
- Use the compound-interest calculator.
- Register or log in.

### 3.2 Investor

- View a personal dashboard.
- View portfolio value, invested amount, profit/loss, and returns.
- Explore available simulated investment products.
- View holdings and asset allocation.
- Submit simulated investment or withdrawal requests.
- Track transaction history and request status.
- Set investment goals.
- Complete a risk assessment questionnaire.
- Manage a watchlist.
- Receive notifications.
- Generate portfolio reports.
- Ask the AI assistant financial education questions.

### 3.3 Administrator

- View platform statistics.
- View and manage registered users.
- Create, update, and deactivate investment products.
- Review simulated investment and withdrawal requests.
- Approve or reject eligible requests.
- Manage educational articles and announcements.
- View audit logs and transaction history.

Administrators must not silently modify historical financial records. Financial actions must have an auditable record.

## 4. Functional Requirements

### FR-01: Public Website

The system shall provide:

- Home page.
- About Us page.
- Services page.
- Investment Strategy page.
- Investment Products page.
- Sample Portfolio and Performance pages.
- Team page.
- Insights or Blog page.
- Contact page.
- FAQ page.
- Login and Registration pages.

### FR-02: Authentication and Authorization

The system shall:

- Allow users to register and log in.
- Hash passwords securely.
- Allow users to log out.
- Provide authenticated user information.
- Restrict investor and administrator routes according to roles.
- Prevent users from accessing another investor's private data.

### FR-03: Investor Dashboard

The dashboard shall display:

- Total portfolio market value.
- Total invested amount.
- Unrealized profit or loss.
- Portfolio return percentage.
- Portfolio performance chart.
- Asset allocation chart.
- Recent transactions.
- Portfolio holdings.

### FR-04: Investment Products

The system shall allow investors to:

- Browse available investment products.
- View product descriptions and risk levels.
- Filter and search products.
- View simulated historical performance.

Administrators shall manage product information.

### FR-05: Portfolio Management

The system shall:

- Maintain investor portfolios.
- Track asset holdings and quantities.
- Calculate market value and unrealized profit/loss.
- Calculate portfolio allocation percentages.
- Display historical portfolio performance.

Portfolio calculations must be performed by the backend using stored data.

### FR-06: Simulated Transactions

Investors shall be able to submit simulated investment and withdrawal requests.

The system shall:

- Record each request.
- Maintain request statuses.
- Allow administrators to approve or reject eligible requests.
- Update relevant simulated portfolio records after approval.
- Preserve transaction history.
- Prevent duplicate processing of the same request.

### FR-07: Investment Goals and Risk Assessment

The system shall allow investors to:

- Set financial goals.
- Specify target amounts and target dates.
- Track goal progress.
- Complete a risk assessment questionnaire.
- View an indicative risk profile based on questionnaire responses.

### FR-08: Watchlist and Notifications

The system shall allow investors to:

- Add and remove assets from a watchlist.
- View simulated asset prices.
- Receive notifications about relevant account and transaction events.

### FR-09: Reports

The system shall:

- Display portfolio summaries.
- Provide transaction history.
- Generate downloadable PDF portfolio reports.

### FR-10: AI Financial Assistant

The AI assistant shall:

- Explain basic financial concepts.
- Explain portfolio metrics calculated by the backend.
- Explain diversification and concentration risk.
- Summarize educational articles.
- Help users understand investment goals.

The AI assistant must not guarantee returns, invent portfolio information, execute transactions, or present educational responses as personalized professional financial advice.

### FR-11: Administrator Dashboard

The administrator dashboard shall provide:

- User statistics.
- Product management.
- Transaction request management.
- Educational content management.
- Announcements.
- Audit log access.

## 5. Non-Functional Requirements

### Security

- Passwords must be hashed.
- Authentication must use secure session handling.
- Role-based access control must be enforced by the backend.
- All incoming data must be validated.
- Private user data must be protected.
- API requests must be rate-limited where appropriate.
- Secrets and API keys must never be exposed in frontend code.

### Performance

- Pages should load efficiently.
- Database queries should be appropriately indexed.
- Portfolio calculations should be performed efficiently.

### Usability

- The interface should be responsive.
- Navigation should be clear.
- Financial information should be easy to understand.
- Errors should provide understandable messages.

### Reliability

- Financial changes must be handled consistently.
- Database transactions should protect related updates.
- Historical financial records must be auditable.

### Maintainability

- Frontend and backend code should be organized into separate modules.
- Reusable components and services should be used.
- API routes, controllers, and business logic should have clear responsibilities.

## 6. Technology Stack

| Layer           | Technology                 |
| --------------- | -------------------------- |
| Frontend        | React, Vite                |
| Styling         | Tailwind CSS               |
| Routing         | React Router               |
| Charts          | Recharts                   |
| Icons           | Lucide React               |
| Backend         | Node.js, Express.js        |
| Database        | PostgreSQL                 |
| ORM             | Prisma                     |
| Authentication  | JWT with HTTP-only cookies |
| Validation      | Zod                        |
| AI              | Backend-integrated AI API  |
| PDF Reports     | PDFKit                     |
| API Testing     | Postman                    |
| Version Control | Git and GitHub             |

## 7. Project Scope and Limitations

The first version will use simulated financial data and simulated investment transactions.

The project will not include:

- Real deposits or withdrawals.
- Real stock market trading.
- Real custody of investor funds.
- Real investment execution.
- Guaranteed returns.
- Real payment gateway integration.

Any real-world financial services would require appropriate legal and regulatory authorization.

## 8. MVP Completion Criteria

The first version will be considered complete when:

1. Visitors can browse the public website.
2. Users can register and log in.
3. Investor and administrator roles work correctly.
4. Investors can view their own dashboards.
5. Portfolio values and performance metrics are calculated correctly.
6. Investors can submit simulated transaction requests.
7. Administrators can approve or reject requests.
8. Financial changes and administrative actions are auditable.
9. The AI assistant can answer supported educational questions.
10. The application is responsive and deployed.
11. The README explains installation, configuration, features, and limitations.
