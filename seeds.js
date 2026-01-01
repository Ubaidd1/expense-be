import dotenv from 'dotenv';
import { connectDB, disconnectDB } from './config/database.js';
import { Budget } from './models/Budget.js';
import { Expense } from './models/Expense.js';
import { Bill } from './models/Bill.js';
import { Saving } from './models/Saving.js';
import { Debt } from './models/Debt.js';

// Load environment variables
dotenv.config();

/**
 * Seed the database with dummy data
 */
const seedDatabase = async () => {
  try {
    // Connect to database
    console.log('Connecting to MongoDB...');
    await connectDB();

    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log('Clearing existing data...');
    await Budget.deleteMany({});
    await Expense.deleteMany({});
    await Bill.deleteMany({});
    await Saving.deleteMany({});
    await Debt.deleteMany({});

    // Create Budget
    console.log('Creating budget...');
    const budget = await Budget.create({
      salary: 5000
    });
    console.log(`✓ Budget created with salary: $${budget.salary}`);

    // Create Expenses
    console.log('Creating expenses...');
    const expenses = await Expense.insertMany([
      {
        name: 'Groceries',
        planned: 500,
        actual: 450
      },
      {
        name: 'Transportation',
        planned: 200,
        actual: 180
      },
      {
        name: 'Entertainment',
        planned: 300,
        actual: 320
      },
      {
        name: 'Dining Out',
        planned: 400,
        actual: 380
      },
      {
        name: 'Shopping',
        planned: 250,
        actual: 275
      }
    ]);
    console.log(`✓ Created ${expenses.length} expenses`);

    // Create Bills
    console.log('Creating bills...');
    const bills = await Bill.insertMany([
      {
        name: 'Rent',
        planned: 1200,
        actual: 1200
      },
      {
        name: 'Electricity',
        planned: 150,
        actual: 145
      },
      {
        name: 'Internet',
        planned: 80,
        actual: 80
      },
      {
        name: 'Phone Bill',
        planned: 100,
        actual: 95
      },
      {
        name: 'Water',
        planned: 60,
        actual: 58
      }
    ]);
    console.log(`✓ Created ${bills.length} bills`);

    // Create Savings
    console.log('Creating savings...');
    const savings = await Saving.insertMany([
      {
        name: 'Emergency Fund',
        planned: 500,
        actual: 500
      },
      {
        name: 'Vacation Fund',
        planned: 300,
        actual: 250
      },
      {
        name: 'Investment Account',
        planned: 400,
        actual: 400
      },
      {
        name: 'Retirement Fund',
        planned: 600,
        actual: 600
      }
    ]);
    console.log(`✓ Created ${savings.length} savings`);

    // Create Debts
    console.log('Creating debts...');
    const debts = await Debt.insertMany([
      {
        name: 'Credit Card Payment',
        planned: 200,
        actual: 200
      },
      {
        name: 'Student Loan',
        planned: 300,
        actual: 300
      },
      {
        name: 'Car Loan',
        planned: 350,
        actual: 350
      }
    ]);
    console.log(`✓ Created ${debts.length} debts`);

    // Calculate totals
    const totalExpenses = expenses.reduce((sum, e) => sum + e.actual, 0);
    const totalBills = bills.reduce((sum, b) => sum + b.actual, 0);
    const totalSavings = savings.reduce((sum, s) => sum + s.actual, 0);
    const totalDebts = debts.reduce((sum, d) => sum + d.actual, 0);
    const totalSpent = totalExpenses + totalBills + totalSavings + totalDebts;
    const amountLeft = budget.salary - totalSpent;

    console.log('\n=== Seed Summary ===');
    console.log(`Salary: $${budget.salary}`);
    console.log(`Total Expenses: $${totalExpenses}`);
    console.log(`Total Bills: $${totalBills}`);
    console.log(`Total Savings: $${totalSavings}`);
    console.log(`Total Debts: $${totalDebts}`);
    console.log(`Total Spent: $${totalSpent}`);
    console.log(`Amount Left: $${amountLeft}`);
    console.log('===================\n');

    console.log('✓ Database seeded successfully!');

  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  } finally {
    // Disconnect from database
    await disconnectDB();
    process.exit(0);
  }
};

// Run seed function
seedDatabase();

