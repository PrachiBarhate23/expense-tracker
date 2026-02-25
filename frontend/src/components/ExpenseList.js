import React from 'react';
import './ExpenseList.css';

function ExpenseList({ expenses, onDeleteExpense, total }) {
  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="expense-list">
      <div className="list-header">
        <h2>📊 Your Expenses</h2>
        <div className="total">
          <span className="total-label">Total:</span>
          <span className="total-amount">${total.toFixed(2)}</span>
        </div>
      </div>

      {expenses.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <p>No expenses yet!</p>
          <p className="empty-subtitle">Add your first expense above to get started</p>
        </div>
      ) : (
        <div className="expenses">
          {expenses.map((expense) => (
            <div key={expense.id} className="expense-item">
              <div className="expense-info">
                <h3 className="expense-title">{expense.title}</h3>
                <p className="expense-date">
                  🕒 {formatDate(expense.created_at)}
                </p>
              </div>
              <div className="expense-actions">
                <span className="expense-amount">
                  ${parseFloat(expense.amount).toFixed(2)}
                </span>
                <button 
                  className="btn-delete"
                  onClick={() => {
                    if (window.confirm(`Delete "${expense.title}"?`)) {
                      onDeleteExpense(expense.id);
                    }
                  }}
                  title="Delete expense"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ExpenseList;