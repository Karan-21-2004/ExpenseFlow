
const express = require("express");
const router = express.Router();

const {
  getExpenses,
  addExpense,
  deleteExpense
} = require("../controllers/expenseController");

// GET all expenses
router.get("/", getExpenses);

// ADD expense
router.post("/", addExpense);

// DELETE expense
router.delete("/:id", deleteExpense);

module.exports = router;
