import mongoose from 'mongoose';

/**
 * Budget Model - Main budget document
 * Only one budget document should exist in the database
 */
const budgetSchema = new mongoose.Schema({
  salary: {
    type: Number,
    required: [true, 'Salary is required'],
    min: [0, 'Salary cannot be negative'],
    default: 0
  }
}, {
  timestamps: true,
  toJSON: {
    transform: function(doc, ret) {
      delete ret.__v;
      return ret;
    }
  }
});

// Static method to ensure only one budget document exists
budgetSchema.statics.getOrCreate = async function() {
  let budget = await this.findOne();
  if (!budget) {
    budget = await this.create({ salary: 0 });
  }
  return budget;
};

export const Budget = mongoose.model('Budget', budgetSchema);

