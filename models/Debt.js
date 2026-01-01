import mongoose from 'mongoose';

/**
 * Debt Model
 */
const debtSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Debt name is required'],
    trim: true,
    maxlength: [100, 'Debt name cannot exceed 100 characters']
  },
  planned: {
    type: Number,
    required: [true, 'Planned amount is required'],
    min: [0, 'Planned amount cannot be negative']
  },
  actual: {
    type: Number,
    required: [true, 'Actual amount is required'],
    min: [0, 'Actual amount cannot be negative'],
    default: 0
  },
  month: {
    type: Number,
    min: [1, 'Month must be between 1 and 12'],
    max: [12, 'Month must be between 1 and 12'],
    default: () => new Date().getMonth() + 1
  },
  year: {
    type: Number,
    min: [2000, 'Year must be valid'],
    default: () => new Date().getFullYear()
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for calculating percentage
debtSchema.virtual('percentage').get(function() {
  if (this.planned === 0) return 0;
  return Math.round((this.actual / this.planned) * 100);
});

// Ensure virtuals are included in JSON output
debtSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    delete ret.__v;
    return ret;
  }
});

export const Debt = mongoose.model('Debt', debtSchema);

