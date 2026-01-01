# Expense Tracker Backend

Express.js backend API for the expense tracker budget planner with MongoDB integration, optimized for Vercel deployment.

## Features

- **MongoDB Database** - Persistent data storage with Mongoose ODM
- **Proper MVC Structure** - Models, Controllers, and Routes separation
- **Budget Planner API** with support for:
  - Salary management
  - Expenses (name, planned, actual, percentage)
  - Bills (name, planned, actual, percentage)
  - Savings (name, planned, actual, percentage)
  - Debts (name, planned, actual, percentage)
  - Automatic calculation of amount left
- **Class-based Models** - Mongoose schemas with validation and virtuals

## API Endpoints

### Budget Overview
- `GET /api/budget` - Get entire budget with calculated amount left

### Salary
- `PUT /api/budget/salary` - Update salary
  ```json
  {
    "salary": 5000
  }
  ```

### Expenses
- `GET /api/budget/expenses` - Get all expenses
- `POST /api/budget/expenses` - Create new expense
  ```json
  {
    "name": "Groceries",
    "planned": 500,
    "actual": 450
  }
  ```
- `PUT /api/budget/expenses/:id` - Update expense
- `DELETE /api/budget/expenses/:id` - Delete expense

### Bills
- `GET /api/budget/bills` - Get all bills
- `POST /api/budget/bills` - Create new bill
- `PUT /api/budget/bills/:id` - Update bill
- `DELETE /api/budget/bills/:id` - Delete bill

### Savings
- `GET /api/budget/savings` - Get all savings
- `POST /api/budget/savings` - Create new saving
- `PUT /api/budget/savings/:id` - Update saving
- `DELETE /api/budget/savings/:id` - Delete saving

### Debts
- `GET /api/budget/debts` - Get all debts
- `POST /api/budget/debts` - Create new debt
- `PUT /api/budget/debts/:id` - Update debt
- `DELETE /api/budget/debts/:id` - Delete debt

### Health Check
- `GET /api/health` - Check API status

## Project Structure

```
expense-backend/
├── config/
│   └── database.js          # MongoDB connection configuration
├── controllers/
│   └── budgetController.js   # Business logic for budget operations
├── models/
│   ├── Budget.js            # Budget model (salary)
│   ├── Expense.js           # Expense model
│   ├── Bill.js              # Bill model
│   ├── Saving.js            # Saving model
│   └── Debt.js              # Debt model
├── routes/
│   └── budget.js            # API route definitions
├── utils/
│   └── calculations.js      # Calculation utilities
├── index.js                 # Express app entry point
├── vercel.json              # Vercel deployment config
└── package.json
```

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```env
MONGODB_URI=mongodb://localhost:27017/expense-tracker
PORT=3000
NODE_ENV=development
```

For MongoDB Atlas (cloud), use:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/expense-tracker
```

### 3. Seed Database (Optional)

Populate the database with dummy data:

```bash
npm run seed
```

This will create:
- Budget with salary of $5000
- 5 sample expenses
- 5 sample bills
- 4 sample savings
- 3 sample debts

**Note:** The seed script will clear all existing data before inserting new data. Comment out the delete operations in `seeds.js` if you want to keep existing data.

### 4. Local Development

Make sure MongoDB is running locally, then:

```bash
npm run dev
```

Server will run on `http://localhost:3000`

## Vercel Deployment

1. Install Vercel CLI: `npm i -g vercel`
2. Set environment variables in Vercel dashboard:
   - `MONGODB_URI` - Your MongoDB connection string
3. Deploy: `vercel`
4. The `vercel.json` configuration is already set up

## Database Models

### Budget Model
- `salary` (Number, required, min: 0)
- Static method: `getOrCreate()` - Ensures only one budget document exists

### Expense/Bill/Saving/Debt Models
Each model includes:
- `name` (String, required, max: 100 chars)
- `planned` (Number, required, min: 0)
- `actual` (Number, required, min: 0, default: 0)
- `percentage` (Virtual) - Automatically calculated: `(actual / planned) * 100`
- `createdAt` & `updatedAt` (Timestamps)

## Notes

- All percentage calculations are automatic based on actual vs planned amounts
- Amount left is automatically calculated: `salary - (expenses + bills + savings + debts)`
- MongoDB connection is established on server start
- Models use Mongoose validation and virtuals for computed properties

