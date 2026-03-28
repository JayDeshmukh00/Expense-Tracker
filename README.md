# Expensio – Expense Tracker App
### Week 3 · MERN Stack Project

A React app to track income & expenses with localStorage persistence.

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm start
```

The app will open at **http://localhost:3000**

---

## 📁 Project Structure

```
expense-tracker/
│
├── public/
│   └── index.html          # HTML shell
│
├── src/
│   ├── components/
│   │   ├── Balance.js        # Derived state – totals calculation
│   │   ├── ExpenseForm.js    # Controlled form – add transactions
│   │   ├── TransactionList.js  # Filter + render list
│   │   └── TransactionItem.js  # Single transaction row
│   │
│   ├── App.js              # Root – state, localStorage, useEffect
│   ├── App.css             # All styles
│   └── index.js            # React DOM entry point
│
├── package.json
└── README.md
```

---

## 🧠 Concepts Covered

| Concept | Where |
|---|---|
| Multiple `useState` variables | `ExpenseForm.js` |
| Derived state (no redundant state) | `Balance.js` |
| `useEffect` for side effects | `App.js` |
| `localStorage` read/write | `App.js` |
| Conditional styling | `Balance.js`, `TransactionItem.js` |
| Controlled inputs | `ExpenseForm.js` |
| Lifting state up | `App.js` → children |
| List rendering + keys | `TransactionList.js` |

---

## ✨ Features

- ➕ Add income & expense transactions
- 🏷 Category tagging per transaction type
- 💰 Auto-calculated balance, income & expense totals
- 🔍 Filter transactions (All / Income / Expense)
- 🗑 Delete individual transactions
- 💾 Persistent storage via `localStorage`
- 📱 Responsive layout
- 🔔 Toast notifications on add/delete
