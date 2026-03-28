import React from 'react';

const TransactionItem = ({ transaction, deleteTransaction }) => {
  const { id, description, amount, category, date } = transaction;
  const isIncome = amount > 0;

  const formatCurrency = (val) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(Math.abs(val));

  return (
    <li className={`transaction-item ${isIncome ? 'income-item' : 'expense-item'}`}>
      <div className={`transaction-bar ${isIncome ? 'income-bar' : 'expense-bar'}`} />

      <div className="transaction-info">
        <div className="transaction-top">
          <span className="transaction-desc">{description}</span>
          <span className={`transaction-amount ${isIncome ? 'income-text' : 'expense-text'}`}>
            {isIncome ? '+' : '−'}{formatCurrency(amount)}
          </span>
        </div>
        <div className="transaction-bottom">
          <span className="transaction-category">{category}</span>
          <span className="transaction-date">{date}</span>
        </div>
      </div>

      <button
        className="delete-btn"
        onClick={() => deleteTransaction(id)}
        title="Delete transaction"
        aria-label="Delete transaction"
      >
        ×
      </button>
    </li>
  );
};

export default TransactionItem;
