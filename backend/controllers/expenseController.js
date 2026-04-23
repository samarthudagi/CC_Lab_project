const Expense = require('../models/Expense');

const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user._id }).sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching expenses' });
  }
};

const addExpense = async (req, res) => {
  const { title, amount, category, date } = req.body;
  try {
    if (!title || !amount) {
      return res.status(400).json({ message: 'Title and amount are required' });
    }
    const expense = new Expense({
      user: req.user._id,
      title,
      amount,
      category,
      date
    });
    const createdExpense = await expense.save();
    res.status(201).json(createdExpense);
  } catch (err) {
    res.status(500).json({ message: 'Error adding expense' });
  }
};

const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }
    
    // Check if user owns the expense
    if (expense.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await expense.deleteOne();
    res.json({ message: 'Expense removed' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting expense' });
  }
};

module.exports = { getExpenses, addExpense, deleteExpense };
