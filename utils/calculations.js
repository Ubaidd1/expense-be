/**
 * Calculate percentage of actual vs planned
 * @param {number} actual - Actual amount
 * @param {number} planned - Planned amount
 * @returns {number} Percentage (0-100)
 */
export function calculatePercentage(actual, planned) {
  if (planned === 0) return 0;
  return Math.round((actual / planned) * 100);
}

/**
 * Calculate amount left from salary after all expenses, bills, savings, and debts
 * @param {Object} budgetData - Budget data object with salary and arrays of items
 * @returns {Promise<number>} Amount left
 */
export async function calculateAmountLeft(budgetData) {
  const { salary, expenses, bills, savings, debts } = budgetData;
  
  // Handle both MongoDB documents and plain objects
  const getActual = (item) => {
    if (item && typeof item === 'object') {
      return item.actual || 0;
    }
    return 0;
  };
  
  const totalExpenses = Array.isArray(expenses) 
    ? expenses.reduce((sum, e) => sum + getActual(e), 0)
    : 0;
  const totalBills = Array.isArray(bills)
    ? bills.reduce((sum, b) => sum + getActual(b), 0)
    : 0;
  const totalSavings = Array.isArray(savings)
    ? savings.reduce((sum, s) => sum + getActual(s), 0)
    : 0;
  const totalDebts = Array.isArray(debts)
    ? debts.reduce((sum, d) => sum + getActual(d), 0)
    : 0;
  
  const totalSpent = totalExpenses + totalBills + totalSavings + totalDebts;
  
  return Math.max(0, salary - totalSpent);
}

/**
 * Get month name from month number
 * @param {number} month - Month number (1-12)
 * @returns {string} Month name
 */
export function getMonthName(month) {
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return monthNames[month - 1] || '';
}

/**
 * Calculate monthly cash flow data
 * @param {Object} data - Budget data with expenses, bills, savings, debts
 * @param {number} month - Month number (1-12)
 * @param {number} year - Year
 * @returns {Object} Cash flow data for the month
 */
export function calculateMonthlyCashFlow(data, month, year) {
  const { expenses, bills, savings, debts } = data;
  
  const filterByMonth = (items) => {
    return items.filter(item => {
      const itemMonth = item.month || new Date(item.createdAt).getMonth() + 1;
      const itemYear = item.year || new Date(item.createdAt).getFullYear();
      return itemMonth === month && itemYear === year;
    });
  };
  
  const monthExpenses = filterByMonth(expenses);
  const monthBills = filterByMonth(bills);
  const monthSavings = filterByMonth(savings);
  const monthDebts = filterByMonth(debts);
  
  return {
    expenses: {
      planned: monthExpenses.reduce((sum, e) => sum + (e.planned || 0), 0),
      actual: monthExpenses.reduce((sum, e) => sum + (e.actual || 0), 0)
    },
    bills: {
      planned: monthBills.reduce((sum, b) => sum + (b.planned || 0), 0),
      actual: monthBills.reduce((sum, b) => sum + (b.actual || 0), 0)
    },
    savings: {
      planned: monthSavings.reduce((sum, s) => sum + (s.planned || 0), 0),
      actual: monthSavings.reduce((sum, s) => sum + (s.actual || 0), 0)
    },
    debts: {
      planned: monthDebts.reduce((sum, d) => sum + (d.planned || 0), 0),
      actual: monthDebts.reduce((sum, d) => sum + (d.actual || 0), 0)
    }
  };
}

/**
 * Calculate monthly table data
 * @param {Object} data - Budget data with salary, expenses, bills, savings, debts
 * @param {number} month - Month number (1-12)
 * @param {number} year - Year
 * @returns {Object} Monthly table data
 */
export function calculateMonthlyTableData(data, month, year) {
  const { salary, expenses, bills, savings, debts } = data;
  
  const filterByMonth = (items) => {
    return items.filter(item => {
      const itemMonth = item.month || new Date(item.createdAt).getMonth() + 1;
      const itemYear = item.year || new Date(item.createdAt).getFullYear();
      return itemMonth === month && itemYear === year;
    });
  };
  
  const monthExpenses = filterByMonth(expenses);
  const monthBills = filterByMonth(bills);
  const monthSavings = filterByMonth(savings);
  const monthDebts = filterByMonth(debts);
  
  const totalExpensesPlanned = monthExpenses.reduce((sum, e) => sum + (e.planned || 0), 0);
  const totalExpensesActual = monthExpenses.reduce((sum, e) => sum + (e.actual || 0), 0);
  const totalBillsPlanned = monthBills.reduce((sum, b) => sum + (b.planned || 0), 0);
  const totalBillsActual = monthBills.reduce((sum, b) => sum + (b.actual || 0), 0);
  const totalSavingsPlanned = monthSavings.reduce((sum, s) => sum + (s.planned || 0), 0);
  const totalSavingsActual = monthSavings.reduce((sum, s) => sum + (s.actual || 0), 0);
  const totalDebtsPlanned = monthDebts.reduce((sum, d) => sum + (d.planned || 0), 0);
  const totalDebtsActual = monthDebts.reduce((sum, d) => sum + (d.actual || 0), 0);
  
  const totalPlanned = totalExpensesPlanned + totalBillsPlanned + totalSavingsPlanned + totalDebtsPlanned;
  const totalActual = totalExpensesActual + totalBillsActual + totalSavingsActual + totalDebtsActual;
  const totalExpense = totalExpensesActual + totalBillsActual; // Total expenses (expenses + bills)
  
  const percentage = calculatePercentage(totalActual, totalPlanned);
  
  return {
    month,
    year,
    monthName: getMonthName(month),
    salary: salary || 0,
    expense: totalExpense,
    planned: totalPlanned,
    actual: totalActual,
    percentage
  };
}

