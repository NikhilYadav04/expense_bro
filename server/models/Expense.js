import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    tripCode: {
      type: String,
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    paidBy: {
      type: String,
      required: true,
      trim: true,
    },
    split: {
      type: Object,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

expenseSchema.index({ tripCode: 1, createdAt: -1 });

const Expense = mongoose.model("Expense", expenseSchema);

export default Expense;

export const getExpenseCountByTrip = async (tripCode) => {
  if (!tripCode) {
    throw new Error("tripCode is required");
  }

  return await Expense.countDocuments({ tripCode });
};
