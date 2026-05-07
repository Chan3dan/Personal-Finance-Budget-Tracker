# Personal Finance & Budget Tracker

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Recharts](https://img.shields.io/badge/Charts-Recharts-22c55e)
![License](https://img.shields.io/badge/License-MIT-blue)
![Status](https://img.shields.io/badge/Status-Portfolio%20Ready-success)

A modern, responsive, frontend-only React application that helps users record income and expenses, monitor their balance, understand spending habits, and manage a monthly budget effectively.

## Overview

**Personal Finance & Budget Tracker** is designed as a beginner-friendly but professional-level ReactJS project. It uses reusable functional components, React Hooks, localStorage persistence, theme switching, and interactive charts to create a complete personal finance dashboard without a backend or database.

This project is suitable for academic assessment, portfolio presentation, and frontend development practice.

## Features

- Responsive dashboard with total income, total expense, and current balance cards
- Animated number counting effect for financial summaries
- Add, edit, delete, search, filter, and sort transactions
- Category dropdown for Food, Rent, Salary, Shopping, Transport, Bills, Entertainment, Health, Education, and Others
- Monthly budget tracker with used, remaining, and percentage progress
- Warning state after 80% budget usage and alert state after 100%
- Category spending breakdown with animated progress bars
- Analytics charts using Recharts
- Income vs expense comparison
- Light mode and dark mode toggle
- Theme and data persistence with localStorage
- Toast notifications
- Delete confirmation
- CSV export
- Sample data import
- Reset all data action
- Clean reusable component architecture

## Screenshots

> Add screenshots after deployment or local preview.

| Dashboard | Transaction Management |
| --- | --- |
| `screenshots/dashboard.png` | `screenshots/transactions.png` |

| Analytics | Dark Mode |
| --- | --- |
| `screenshots/analytics.png` | `screenshots/dark-mode.png` |

## Tech Stack

- **ReactJS** - Frontend library
- **Vite** - Build tool and dev server
- **React Hooks** - State and side-effect management
- **React Icons** - UI icons
- **Recharts** - Data visualization
- **CSS** - Custom responsive styling
- **localStorage API** - Client-side persistence

## Installation

```bash
git clone https://github.com/Chan3dan/Personal-Finance-Budget-Tracker.git
cd Personal-Finance-Budget-Tracker
npm install
```

## Run Locally

```bash
npm run dev
```

Open the local URL shown in your terminal, usually:

```bash
http://localhost:5173
```

## Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Folder Structure

```text
src/
  components/
    AnalyticsSection.jsx
    BudgetTracker.jsx
    CategoryBreakdown.jsx
    DashboardCards.jsx
    FilterBar.jsx
    Footer.jsx
    Navbar.jsx
    Toast.jsx
    TransactionForm.jsx
    TransactionList.jsx
  hooks/
    useCountUp.js
    useLocalStorage.js
  pages/
    Home.jsx
  styles/
    global.css
  utils/
    constants.js
    finance.js
  App.jsx
  main.jsx
```

## Usage Guide

1. Use the transaction form to add income or expense records.
2. View totals in the dashboard cards.
3. Search, filter, sort, edit, or delete transactions from the history section.
4. Set a monthly budget and track spending progress.
5. Review category breakdown and analytics charts.
6. Toggle between light and dark mode.
7. Export transactions as CSV when needed.
8. Import sample data to quickly demonstrate the project.

## Deployment

This project is ready for deployment on:

- Vercel
- Netlify
- GitHub Pages

Deployment configuration files are included in the repository.

## Future Improvements

- Import transactions from CSV
- Add custom categories
- Add recurring transactions
- Add date-range filters
- Add downloadable PDF report
- Add multi-currency support
- Add chart export feature
- Add unit and integration tests

## Author

**Chandan**

- GitHub: [@Chan3dan](https://github.com/Chan3dan)
- Project: [Personal Finance & Budget Tracker](https://github.com/Chan3dan/Personal-Finance-Budget-Tracker)

## License

This project is licensed under the [MIT License](LICENSE).
