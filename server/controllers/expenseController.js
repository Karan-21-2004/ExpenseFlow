
const Expense = require("../models/Expense");

// GET: Fetch all expenses
const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ expense_date: -1 });

    const formattedExpenses = expenses.map((expense) => ({
      id: expense._id,
      name: expense.name,
      price: expense.price,
      date: expense.expense_date
    }));

    res.status(200).json(formattedExpenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST: Add new expense
const addExpense = async (req, res) => {
  try {
    const { name, price, date } = req.body;

    if (!name || !Number.isFinite(Number(price)) || !date) {
      return res.status(400).json({
        message: "Name, valid price and date are required"
      });
    }

    const expense = await Expense.create({
      name,
      price: Number(price),
      expense_date: date
    });

    res.status(201).json({
      id: expense._id,
      name: expense.name,
      price: expense.price,
      date: expense.expense_date
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE: Delete expense
const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findByIdAndDelete(req.params.id);

    if (!expense) {
      return res.status(404).json({
        message: "Expense not found"
      });
    }

    res.status(200).json({
      message: "Expense deleted successfully"
    });
  } catch (error) {
    res.status(400).json({ message: "Invalid expense ID" });
  }
};

module.exports = {
  getExpenses,
  addExpense,
  deleteExpense
};
