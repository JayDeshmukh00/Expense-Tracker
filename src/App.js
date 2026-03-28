import React, { useState, useEffect } from 'react';
import './App.css';
import Balance from './components/Balance';
import ExpenseForm from './components/ExpenseForm';
import TransactionList from './components/TransactionList';

const STORAGE_KEY = 'expense_tracker_transactions';

function App() {
  // ── State: lazy initializer reads from localStorage only on first render ──
  const [transactions, setTransactions] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [toast, setToast] = useState(null);

  // ── useEffect 1: sync to localStorage whenever transactions change ──
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  // ── useEffect 2: auto-dismiss toast after 2.5s ──
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(timer); // cleanup function
  }, [toast]);

  // ── Add a new transaction (passed down as prop) ──
  const addTransaction = (transaction) => {
    setTransactions((prev) => [transaction, ...prev]);
    setToast({
      message: `✓ ${transaction.type === 'income' ? 'Income' : 'Expense'} added!`,
      type: transaction.type,
    });
  };

  // ── Delete a transaction by id ──
  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    setToast({ message: '🗑 Transaction removed', type: 'neutral' });
  };

  // ── Clear all transactions ──
  const clearAll = () => {
    if (window.confirm('Clear all transactions? This cannot be undone.')) {
      setTransactions([]);
      setToast({ message: '🧹 All transactions cleared', type: 'neutral' });
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="logo-area">
            <span className="logo-icon">◈</span>
            <div>
              <h1 className="app-title">Expensio</h1>
              <p className="app-subtitle">Personal Finance Tracker</p>
            </div>
          </div>
          {transactions.length > 0 && (
            <button className="clear-btn" onClick={clearAll}>
              Clear All
            </button>
          )}
        </div>
      </header>

      <main className="main-content">
        {/* Balance uses derived state — calculates totals from the array */}
        <Balance transactions={transactions} />

        <div className="panels">
          <ExpenseForm addTransaction={addTransaction} />
          <TransactionList
            transactions={transactions}
            deleteTransaction={deleteTransaction}
          />
        </div>
      </main>

      {/* Toast notification */}
      {toast && (
        <div className={`toast toast-${toast.type}`} role="status">
          {toast.message}
        </div>
      )}

      <footer className="app-footer">
        <p>Data saved locally in your browser · Week 3 MERN Stack Project</p>
      </footer>
    </div>
  );
}

export default App;
