import express from "express";
import {
  creditAmount,
  debitAmount,
  getMyTransactions,
} from "../controllers/transactionController.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/credit", authenticate, creditAmount);
router.post("/debit", authenticate, debitAmount);
router.get("/", authenticate, getMyTransactions);

export default router;
