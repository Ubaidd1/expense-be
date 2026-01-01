import express from 'express';
import {
  getBudget,
  updateSalary,
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
  getBills,
  createBill,
  updateBill,
  deleteBill,
  getSavings,
  createSaving,
  updateSaving,
  deleteSaving,
  getDebts,
  createDebt,
  updateDebt,
  deleteDebt,
  getMonthlyCashFlow,
  getMonthlyTable
} from '../controllers/budgetController.js';

const router = express.Router();

// Budget overview
router.get('/', getBudget);
router.put('/salary', updateSalary);

// Expenses routes
router.get('/expenses', getExpenses);
router.post('/expenses', createExpense);
router.put('/expenses/:id', updateExpense);
router.delete('/expenses/:id', deleteExpense);

// Bills routes
router.get('/bills', getBills);
router.post('/bills', createBill);
router.put('/bills/:id', updateBill);
router.delete('/bills/:id', deleteBill);

// Savings routes
router.get('/savings', getSavings);
router.post('/savings', createSaving);
router.put('/savings/:id', updateSaving);
router.delete('/savings/:id', deleteSaving);

// Debts routes
router.get('/debts', getDebts);
router.post('/debts', createDebt);
router.put('/debts/:id', updateDebt);
router.delete('/debts/:id', deleteDebt);

// Monthly reports routes
router.get('/cashflow', getMonthlyCashFlow);
router.get('/monthly-table', getMonthlyTable);

export { router as budgetRouter };
