# WalletApp Frontend

Personal finance web application built with React, TypeScript, and Tailwind CSS.

## Features

- **Authentication** — Login and register with JWT-based auth
- **Dashboard** — View balance, income, expenses summary and recent transactions
- **Transactions** — Create, list, filter, paginate and delete transactions
- **Categories** — Create and manage expense/income categories
- **Statistics** — Visual charts for expenses by category, monthly spending, and income vs expenses comparison

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build tool:** Vite
- **Styling:** Tailwind CSS (white + green brand colors)
- **Routing:** React Router v7
- **HTTP client:** Axios
- **Charts:** Recharts
- **Icons:** Lucide React

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env

# 3. Make sure the backend API is running (see ../api.wallet)
#    Default: http://localhost:3000

# 4. Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173`.

## Project Structure

```
src/
  api/            # API client (axios) and API functions
  components/     # Reusable UI components
    ui/           # Button, Input, Card, Modal
    Layout.tsx    # Sidebar + header layout
  contexts/       # AuthContext for authentication state
  hooks/          # useAuth hook
  pages/          # Page components
    Login.tsx
    Register.tsx
    Dashboard.tsx
    Transactions.tsx
    Statistics.tsx
  types/          # TypeScript type definitions
  utils/          # Utility functions
  App.tsx         # Routes and auth guards
  main.tsx        # Entry point
```

## Screenshots

- **Login/Register** — Clean auth forms with green accent
- **Dashboard** — Summary cards (balance, income, expenses), recent transactions, categories
- **Transactions** — Full CRUD with filters (type, category, date range) and pagination
- **Statistics** — Pie chart (expenses by category), bar chart (monthly spending), comparison chart

## API Integration

This frontend consumes the `api.wallet` backend. The API base URL is configured via `VITE_API_URL` environment variable.

### Endpoints used

| Endpoint | Purpose |
|---|---|
| `POST /api/auth/register` | User registration |
| `POST /api/auth/login` | User login |
| `POST /api/auth/logout` | User logout |
| `GET /api/auth/me` | Get current user |
| `GET /api/categories` | List categories |
| `POST /api/categories` | Create category |
| `GET /api/transactions` | List transactions (paginated, filterable) |
| `POST /api/transactions` | Create transaction |
| `DELETE /api/transactions/:id` | Delete transaction |
| `GET /api/transactions/summary` | Get income/expense summary |
| `GET /api/transactions/by-category` | Expenses by category |
| `GET /api/transactions/by-month` | Totals by month |
