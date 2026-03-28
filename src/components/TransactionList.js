import React, { useState } from 'react';
import TransactionItem from './TransactionItem';

const TransactionList = ({ transactions, deleteTransaction }) => {
  const [filter, setFilter] = useState('all');

  const filtered = transactions.filter((t) => {
    if (filter === 'income') return t.amount > 0;
    if (filter === 'expense') return t.amount < 0;
    return true;
  });

  return (
    <div className="list-section">
      <div className="list-header">
        <h2 className="section-title">History</h2>
        <div className="filter-tabs">
          {['all', 'income', 'expense'].map((f) => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? 'filter-active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <p>No transactions yet</p>
          <span>Add an income or expense to get started</span>
        </div>
      ) : (
        <ul className="transaction-list">
          {filtered.map((t) => (
            <TransactionItem
              key={t.id}
              transaction={t}
              deleteTransaction={deleteTransaction}
            />
          ))}
        </ul>
      )}

      {transactions.length > 0 && (
        <p className="transaction-count">
          {filtered.length} of {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
        </p>
      )}
    </div>
  );
};

export default TransactionList;
