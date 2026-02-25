import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/expenses/`);
      setExpenses(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch expenses. Make sure backend is running.');
      console.error('Error fetching expenses:', err);
    } finally {
      setLoading(false);
    }
  };

  const addExpense = async (expenseData) => {
    try {
      const response = await axios.post(`${API_URL}/api/expenses/`, expenseData);
      setExpenses([response.data, ...expenses]);
      setError(null);
    } catch (err) {
      setError('Failed to add expense. Please try again.');
      console.error('Error adding expense:', err);
    }
  };

  const deleteExpense = async (id) => {
    try {
      await axios.delete(`${API_URL}/api/expenses/${id}/`);
      setExpenses(expenses.filter(expense => expense.id !== id));
      setError(null);
    } catch (err) {
      setError('Failed to delete expense. Please try again.');
      console.error('Error deleting expense:', err);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const total = expenses.reduce((sum, expense) => sum + parseFloat(expense.amount), 0);

  return (
    <div className="app">
      <div className="header">
        <h1>💰 Expense Tracker</h1>
      </div>

      <div className="container">
        {error && <div className="error">{error}</div>}
        
        <ExpenseForm onAddExpense={addExpense} />
        
        {loading ? (
          <div className="loading">Loading expenses...</div>
        ) : (
          <ExpenseList 
            expenses={expenses} 
            onDeleteExpense={deleteExpense}
            total={total}
          />
        )}
      </div>
    </div>
  );
}

export default App;