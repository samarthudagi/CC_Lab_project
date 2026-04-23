import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [expenses, setExpenses] = useState([]);
  
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Others');

  const fetchExpenses = async () => {
    try {
      const { data } = await api.get('/expenses');
      setExpenses(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleAddExpense = async (e) => {
    e.preventDefault();
    try {
      await api.post('/expenses', { title, amount: Number(amount), category });
      setTitle('');
      setAmount('');
      fetchExpenses();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/expenses/${id}`);
      fetchExpenses();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <h2>ExpenseTracker</h2>
        <div className="user-profile">
          <span>Welcome, {user.username}</span>
          <button onClick={logout} className="btn-secondary">Log Out</button>
        </div>
      </nav>

      <main className="dashboard-main">
        <div className="add-expense-card">
          <h3>Add New Expense</h3>
          <form onSubmit={handleAddExpense}>
            <div className="form-group">
              <input type="text" placeholder="Expense Title" value={title} onChange={e => setTitle(e.target.value)} required />
            </div>
            <div className="form-group">
              <input type="number" placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} required min="0" />
            </div>
            <div className="form-group">
              <select value={category} onChange={e => setCategory(e.target.value)}>
                <option value="Food">Food</option>
                <option value="Transport">Transport</option>
                <option value="Utilities">Utilities</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Others">Others</option>
              </select>
            </div>
            <button type="submit" className="btn-primary">Add Expense</button>
          </form>
        </div>

        <div className="expense-list-card">
          <h3>Recent Expenses</h3>
          {expenses.length === 0 ? (
            <p>No expenses found. Add some!</p>
          ) : (
            <ul className="expense-list">
              {expenses.map(exp => (
                <li key={exp._id} className="expense-item">
                  <div className="expense-info">
                    <span className="expense-title">{exp.title}</span>
                    <span className="expense-category">{exp.category}</span>
                  </div>
                  <div className="expense-action">
                    <span className="expense-amount">${exp.amount}</span>
                    <button onClick={() => handleDelete(exp._id)} className="btn-danger">x</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
