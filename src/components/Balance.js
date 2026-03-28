import React from 'react';

const Balance = ({ transactions }) => {
  // Derived state: calculate totals from transactions array
  const amounts = transactions.map((t) => t.amount);
  const balance = amounts.reduce((acc, item) => acc + item, 0);

  const income = amounts
    .filter((a) => a > 0)
    .reduce((acc, item) => acc + item, 0);

  const expense = amounts
    .filter((a) => a < 0)
    .reduce((acc, item) => acc + item, 0);

  const formatCurrency = (val) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(Math.abs(val));

  return (
    <div className="balance-section">
      <p className="balance-label">YOUR BALANCE</p>
      <h1 className={`balance-amount ${balance < 0 ? 'negative' : 'positive'}`}>
        {balance < 0 ? '−' : '+'}{formatCurrency(balance)}
      </h1>

      <div className="income-expense-grid">
        <div className="stat-card income-card">
          <div className="stat-icon">↑</div>
          <div className="stat-info">
            <span className="stat-label">INCOME</span>
            <span className="stat-value income-value">{formatCurrency(income)}</span>
          </div>
        </div>
        <div className="divider-v" />
        <div className="stat-card expense-card">
          <div className="stat-icon expense-icon">↓</div>
          <div className="stat-info">
            <span className="stat-label">EXPENSE</span>
            <span className="stat-value expense-value">{formatCurrency(expense)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Balance;
