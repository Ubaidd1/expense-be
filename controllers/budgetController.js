import { Budget } from '../models/Budget.js';
import { Expense } from '../models/Expense.js';
import { Bill } from '../models/Bill.js';
import { Saving } from '../models/Saving.js';
import { Debt } from '../models/Debt.js';
import { 
  calculateAmountLeft, 
  calculateMonthlyCashFlow, 
  calculateMonthlyTableData,
  getMonthName 
} from '../utils/calculations.js';

/**
 * Get entire budget with all items and calculated amount left
 */
export const getBudget = async (req, res) => {
  try {
    const budget = await Budget.getOrCreate();
    const expenses = await Expense.find();
    const bills = await Bill.find();
    const savings = await Saving.find();
    const debts = await Debt.find();
    
    const amountLeft = await calculateAmountLeft({
      salary: budget.salary,
      expenses,
      bills,
      savings,
      debts
    });
    
    res.json({
      salary: budget.salary,
      amountLeft,
      expenses,
      bills,
      savings,
      debts
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Update salary
 */
export const updateSalary = async (req, res) => {
  try {
    const { salary } = req.body;
    
    if (typeof salary !== 'number' || salary < 0) {
      return res.status(400).json({ error: 'Salary must be a positive number' });
    }
    
    const budget = await Budget.getOrCreate();
    budget.salary = salary;
    await budget.save();
    
    const expenses = await Expense.find();
    const bills = await Bill.find();
    const savings = await Saving.find();
    const debts = await Debt.find();
    
    const amountLeft = await calculateAmountLeft({
      salary: budget.salary,
      expenses,
      bills,
      savings,
      debts
    });
    
    res.json({
      salary: budget.salary,
      amountLeft
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get all expenses
 */
export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ createdAt: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Create new expense
 */
export const createExpense = async (req, res) => {
  try {
    const { name, planned, actual, month, year } = req.body;
    
    if (!name || typeof planned !== 'number' || typeof actual !== 'number') {
      return res.status(400).json({ error: 'Name, planned, and actual are required' });
    }
    
    const expenseData = { name, planned, actual };
    if (month) expenseData.month = month;
    if (year) expenseData.year = year;
    
    const expense = await Expense.create(expenseData);
    
    const budget = await Budget.getOrCreate();
    const expenses = await Expense.find();
    const bills = await Bill.find();
    const savings = await Saving.find();
    const debts = await Debt.find();
    
    const amountLeft = await calculateAmountLeft({
      salary: budget.salary,
      expenses,
      bills,
      savings,
      debts
    });
    
    res.status(201).json({
      expense,
      amountLeft
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Update expense
 */
export const updateExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, planned, actual, month, year } = req.body;
    
    const expense = await Expense.findById(id);
    if (!expense) {
      return res.status(404).json({ error: 'Expense not found' });
    }
    
    if (name) expense.name = name;
    if (typeof planned === 'number') expense.planned = planned;
    if (typeof actual === 'number') expense.actual = actual;
    if (month) expense.month = month;
    if (year) expense.year = year;
    
    await expense.save();
    
    const budget = await Budget.getOrCreate();
    const expenses = await Expense.find();
    const bills = await Bill.find();
    const savings = await Saving.find();
    const debts = await Debt.find();
    
    const amountLeft = await calculateAmountLeft({
      salary: budget.salary,
      expenses,
      bills,
      savings,
      debts
    });
    
    res.json({
      expense,
      amountLeft
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Delete expense
 */
export const deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;
    
    const expense = await Expense.findByIdAndDelete(id);
    if (!expense) {
      return res.status(404).json({ error: 'Expense not found' });
    }
    
    const budget = await Budget.getOrCreate();
    const expenses = await Expense.find();
    const bills = await Bill.find();
    const savings = await Saving.find();
    const debts = await Debt.find();
    
    const amountLeft = await calculateAmountLeft({
      salary: budget.salary,
      expenses,
      bills,
      savings,
      debts
    });
    
    res.json({
      message: 'Expense deleted',
      amountLeft
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get all bills
 */
export const getBills = async (req, res) => {
  try {
    const bills = await Bill.find().sort({ createdAt: -1 });
    res.json(bills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Create new bill
 */
export const createBill = async (req, res) => {
  try {
    const { name, planned, actual, month, year } = req.body;
    
    if (!name || typeof planned !== 'number' || typeof actual !== 'number') {
      return res.status(400).json({ error: 'Name, planned, and actual are required' });
    }
    
    const billData = { name, planned, actual };
    if (month) billData.month = month;
    if (year) billData.year = year;
    
    const bill = await Bill.create(billData);
    
    const budget = await Budget.getOrCreate();
    const expenses = await Expense.find();
    const bills = await Bill.find();
    const savings = await Saving.find();
    const debts = await Debt.find();
    
    const amountLeft = await calculateAmountLeft({
      salary: budget.salary,
      expenses,
      bills,
      savings,
      debts
    });
    
    res.status(201).json({
      bill,
      amountLeft
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Update bill
 */
export const updateBill = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, planned, actual, month, year } = req.body;
    
    const bill = await Bill.findById(id);
    if (!bill) {
      return res.status(404).json({ error: 'Bill not found' });
    }
    
    if (name) bill.name = name;
    if (typeof planned === 'number') bill.planned = planned;
    if (typeof actual === 'number') bill.actual = actual;
    if (month) bill.month = month;
    if (year) bill.year = year;
    
    await bill.save();
    
    const budget = await Budget.getOrCreate();
    const expenses = await Expense.find();
    const bills = await Bill.find();
    const savings = await Saving.find();
    const debts = await Debt.find();
    
    const amountLeft = await calculateAmountLeft({
      salary: budget.salary,
      expenses,
      bills,
      savings,
      debts
    });
    
    res.json({
      bill,
      amountLeft
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Delete bill
 */
export const deleteBill = async (req, res) => {
  try {
    const { id } = req.params;
    
    const bill = await Bill.findByIdAndDelete(id);
    if (!bill) {
      return res.status(404).json({ error: 'Bill not found' });
    }
    
    const budget = await Budget.getOrCreate();
    const expenses = await Expense.find();
    const bills = await Bill.find();
    const savings = await Saving.find();
    const debts = await Debt.find();
    
    const amountLeft = await calculateAmountLeft({
      salary: budget.salary,
      expenses,
      bills,
      savings,
      debts
    });
    
    res.json({
      message: 'Bill deleted',
      amountLeft
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get all savings
 */
export const getSavings = async (req, res) => {
  try {
    const savings = await Saving.find().sort({ createdAt: -1 });
    res.json(savings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Create new saving
 */
export const createSaving = async (req, res) => {
  try {
    const { name, planned, actual, month, year } = req.body;
    
    if (!name || typeof planned !== 'number' || typeof actual !== 'number') {
      return res.status(400).json({ error: 'Name, planned, and actual are required' });
    }
    
    const savingData = { name, planned, actual };
    if (month) savingData.month = month;
    if (year) savingData.year = year;
    
    const saving = await Saving.create(savingData);
    
    const budget = await Budget.getOrCreate();
    const expenses = await Expense.find();
    const bills = await Bill.find();
    const savings = await Saving.find();
    const debts = await Debt.find();
    
    const amountLeft = await calculateAmountLeft({
      salary: budget.salary,
      expenses,
      bills,
      savings,
      debts
    });
    
    res.status(201).json({
      saving,
      amountLeft
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Update saving
 */
export const updateSaving = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, planned, actual, month, year } = req.body;
    
    const saving = await Saving.findById(id);
    if (!saving) {
      return res.status(404).json({ error: 'Saving not found' });
    }
    
    if (name) saving.name = name;
    if (typeof planned === 'number') saving.planned = planned;
    if (typeof actual === 'number') saving.actual = actual;
    if (month) saving.month = month;
    if (year) saving.year = year;
    
    await saving.save();
    
    const budget = await Budget.getOrCreate();
    const expenses = await Expense.find();
    const bills = await Bill.find();
    const savings = await Saving.find();
    const debts = await Debt.find();
    
    const amountLeft = await calculateAmountLeft({
      salary: budget.salary,
      expenses,
      bills,
      savings,
      debts
    });
    
    res.json({
      saving,
      amountLeft
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Delete saving
 */
export const deleteSaving = async (req, res) => {
  try {
    const { id } = req.params;
    
    const saving = await Saving.findByIdAndDelete(id);
    if (!saving) {
      return res.status(404).json({ error: 'Saving not found' });
    }
    
    const budget = await Budget.getOrCreate();
    const expenses = await Expense.find();
    const bills = await Bill.find();
    const savings = await Saving.find();
    const debts = await Debt.find();
    
    const amountLeft = await calculateAmountLeft({
      salary: budget.salary,
      expenses,
      bills,
      savings,
      debts
    });
    
    res.json({
      message: 'Saving deleted',
      amountLeft
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get all debts
 */
export const getDebts = async (req, res) => {
  try {
    const debts = await Debt.find().sort({ createdAt: -1 });
    res.json(debts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Create new debt
 */
export const createDebt = async (req, res) => {
  try {
    const { name, planned, actual, month, year } = req.body;
    
    if (!name || typeof planned !== 'number' || typeof actual !== 'number') {
      return res.status(400).json({ error: 'Name, planned, and actual are required' });
    }
    
    const debtData = { name, planned, actual };
    if (month) debtData.month = month;
    if (year) debtData.year = year;
    
    const debt = await Debt.create(debtData);
    
    const budget = await Budget.getOrCreate();
    const expenses = await Expense.find();
    const bills = await Bill.find();
    const savings = await Saving.find();
    const debts = await Debt.find();
    
    const amountLeft = await calculateAmountLeft({
      salary: budget.salary,
      expenses,
      bills,
      savings,
      debts
    });
    
    res.status(201).json({
      debt,
      amountLeft
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Update debt
 */
export const updateDebt = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, planned, actual, month, year } = req.body;
    
    const debt = await Debt.findById(id);
    if (!debt) {
      return res.status(404).json({ error: 'Debt not found' });
    }
    
    if (name) debt.name = name;
    if (typeof planned === 'number') debt.planned = planned;
    if (typeof actual === 'number') debt.actual = actual;
    if (month) debt.month = month;
    if (year) debt.year = year;
    
    await debt.save();
    
    const budget = await Budget.getOrCreate();
    const expenses = await Expense.find();
    const bills = await Bill.find();
    const savings = await Saving.find();
    const debts = await Debt.find();
    
    const amountLeft = await calculateAmountLeft({
      salary: budget.salary,
      expenses,
      bills,
      savings,
      debts
    });
    
    res.json({
      debt,
      amountLeft
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Delete debt
 */
export const deleteDebt = async (req, res) => {
  try {
    const { id } = req.params;
    
    const debt = await Debt.findByIdAndDelete(id);
    if (!debt) {
      return res.status(404).json({ error: 'Debt not found' });
    }
    
    const budget = await Budget.getOrCreate();
    const expenses = await Expense.find();
    const bills = await Bill.find();
    const savings = await Saving.find();
    const debts = await Debt.find();
    
    const amountLeft = await calculateAmountLeft({
      salary: budget.salary,
      expenses,
      bills,
      savings,
      debts
    });
    
    res.json({
      message: 'Debt deleted',
      amountLeft
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get monthly cash flow data (horizontal format)
 * Returns cash flow for all months or a specific month
 */
export const getMonthlyCashFlow = async (req, res) => {
  try {
    const { month, year } = req.query;
    const currentDate = new Date();
    const currentMonth = month ? parseInt(month) : currentDate.getMonth() + 1;
    const currentYear = year ? parseInt(year) : currentDate.getFullYear();
    
    const expenses = await Expense.find();
    const bills = await Bill.find();
    const savings = await Saving.find();
    const debts = await Debt.find();
    
    // If specific month requested, return that month's data
    if (month && year) {
      const cashFlow = calculateMonthlyCashFlow(
        { expenses, bills, savings, debts },
        currentMonth,
        currentYear
      );
      
      const cashFlowData = [
        {
          name: 'Expenses',
          planned: cashFlow.expenses.planned,
          actual: cashFlow.expenses.actual,
        },
        {
          name: 'Bills',
          planned: cashFlow.bills.planned,
          actual: cashFlow.bills.actual,
        },
        {
          name: 'Savings',
          planned: cashFlow.savings.planned,
          actual: cashFlow.savings.actual,
        },
        {
          name: 'Debt',
          planned: cashFlow.debts.planned,
          actual: cashFlow.debts.actual,
        },
      ];
      
      return res.json({
        month: currentMonth,
        year: currentYear,
        monthName: getMonthName(currentMonth),
        data: cashFlowData
      });
    }
    
    // Otherwise, return data for last 6 months
    const monthsData = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const monthNum = date.getMonth() + 1;
      const yearNum = date.getFullYear();
      
      const cashFlow = calculateMonthlyCashFlow(
        { expenses, bills, savings, debts },
        monthNum,
        yearNum
      );
      
      const cashFlowData = [
        {
          name: 'Expenses',
          planned: cashFlow.expenses.planned,
          actual: cashFlow.expenses.actual,
        },
        {
          name: 'Bills',
          planned: cashFlow.bills.planned,
          actual: cashFlow.bills.actual,
        },
        {
          name: 'Savings',
          planned: cashFlow.savings.planned,
          actual: cashFlow.savings.actual,
        },
        {
          name: 'Debt',
          planned: cashFlow.debts.planned,
          actual: cashFlow.debts.actual,
        },
      ];
      
      monthsData.push({
        month: monthNum,
        year: yearNum,
        monthName: getMonthName(monthNum),
        data: cashFlowData
      });
    }
    
    res.json(monthsData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get monthly table data with Salary, Expense, Planned, Actual, Percentage
 * Returns table data for all months or a specific month
 */
export const getMonthlyTable = async (req, res) => {
  try {
    const { month, year } = req.query;
    const currentDate = new Date();
    const budget = await Budget.getOrCreate();
    
    const expenses = await Expense.find();
    const bills = await Bill.find();
    const savings = await Saving.find();
    const debts = await Debt.find();
    
    // If specific month requested, return that month's data
    if (month && year) {
      const monthNum = parseInt(month);
      const yearNum = parseInt(year);
      
      const tableData = calculateMonthlyTableData(
        { salary: budget.salary, expenses, bills, savings, debts },
        monthNum,
        yearNum
      );
      
      return res.json(tableData);
    }
    
    // Otherwise, return data for last 6 months
    const monthsData = [];
    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const monthNum = date.getMonth() + 1;
      const yearNum = date.getFullYear();
      
      const tableData = calculateMonthlyTableData(
        { salary: budget.salary, expenses, bills, savings, debts },
        monthNum,
        yearNum
      );
      
      monthsData.push(tableData);
    }
    
    res.json(monthsData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

