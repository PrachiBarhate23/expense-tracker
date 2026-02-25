import React, { useState } from 'react';
import './ExpenseForm.css';

function ExpenseForm({ onAddExpense }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim() || !amount) {
      alert('Please fill in all fields');
      return;
    }

    if (parseFloat(amount) <= 0) {
      alert('Amount must be greater than 0');
      return;
    }

    onAddExpense({
      title: title.trim(),
      amount: parseFloat(amount).toFixed(2)
    });

    setTitle('');
    setAmount('');
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <h2>➕ Add New Expense</h2>
      
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="title">Expense Title</label>
          <input
            type="text"
            id="title"
            placeholder="e.g., Groceries, Netflix, Dinner"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength="200"
          />
        </div>

        <div className="form-group">
          <label htmlFor="amount">Amount ($)</label>
          <input
            type="number"
            id="amount"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            step="0.01"
            min="0"
          />
        </div>
      </div>

      <button type="submit" className="btn-submit">
        Add Expense
      </button>
    </form>
  );
}

export default ExpenseForm;