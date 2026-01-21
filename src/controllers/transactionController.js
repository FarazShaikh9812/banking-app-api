import * as transactionService from "../services/transactionService.js";

export const creditAmount = async (req, res) => {
  try {
    const userId = req.user.userId; // from JWT
    const { amount, description } = req.body;

    const tx = await transactionService.credit(userId, amount, description);

    res.status(201).json({
      success: true,
      transaction: tx,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const debitAmount = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { amount, description } = req.body;

    const tx = await transactionService.debit(userId, amount, description);

    res.status(201).json({
      success: true,
      transaction: tx,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getMyTransactions = async (req, res) => {
  const userId = req.user.userId;

  const transactions = await transactionService.getTransactions(userId);

  res.json({
    success: true,
    count: transactions.length,
    data: transactions,
  });
};
