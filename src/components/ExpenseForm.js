import React, { useState } from 'react';

const CATEGORIES = {
  income: ['💼 Salary', '💰 Freelance', '📈 Investment', '🎁 Gift', '🏦 Other Income'],
  expense: ['🍔 Food', '🚗 Transport', '🏠 Housing', '⚡ Utilities', '🛍️ Shopping', '🎭 Entertainment', '💊 Health', '📚 Education', '💳 Other Expense'],
};

const ExpenseForm = ({ addTransaction }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!description.trim() || !amount || isNaN(amount) || Number(amount) <= 0) {
      setError('Please enter a valid description and a positive amount.');
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    setError('');

    const transaction = {
      id: Date.now(),
      description: description.trim(),
      amount: type === 'income' ? +amount : -amount,
      category: category || (type === 'income' ? '🏦 Other Income' : '💳 Other Expense'),
      type,
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric',
      }),
    };

    addTransaction(transaction);
    setDescription('');
    setAmount('');
    setCategory('');
  };

  return (
    <div className={`form-section ${shake ? 'shake' : ''}`}>
      <h2 className="section-title">Add Transaction</h2>

      <div className="type-toggle">
        <button
          className={`toggle-btn ${type === 'expense' ? 'active expense-active' : ''}`}
          onClick={() => { setType('expense'); setCategory(''); }}
          type="button"
        >
          Expense
        </button>
        <button
          className={`toggle-btn ${type === 'income' ? 'active income-active' : ''}`}
          onClick={() => { setType('income'); setCategory(''); }}
          type="button"
        >
          Income
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <input
            id="description"
            type="text"
            placeholder="e.g. Grocery, Netflix, Salary..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={50}
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">— Select a category —</option>
            {CATEGORIES[type].map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="amount">Amount (₹)</label>
          <input
            id="amount"
            type="number"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="0"
            step="0.01"
          />
        </div>

        {error && <p className="error-msg">{error}</p>}

        <button type="submit" className={`submit-btn ${type === 'income' ? 'income-btn' : 'expense-btn'}`}>
          + Add {type === 'income' ? 'Income' : 'Expense'}
        </button>
      </form>
    </div>
  );
};

export default ExpenseForm;
