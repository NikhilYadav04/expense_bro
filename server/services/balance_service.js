import Expense from "../models/Expense.js";

export const calculateBalances = async (tripCode) => {
  const expenses = await Expense.find({ tripCode });
  const balances = {};

  expenses.forEach((e) => {
    Object.entries(e.split).forEach(([email, share]) => {
      balances[email] = (balances[email] || 0) - share;
    });
    balances[e.paidBy] = (balances[e.paidBy] || 0) + e.amount;
  });

  return balances;
};
