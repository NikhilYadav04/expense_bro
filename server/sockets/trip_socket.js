import Trip from "../models/Trip.js";
import Expense, { getExpenseCountByTrip } from "../models/Expense.js";
import { calculateBalances } from "../services/balance_service.js";

export const tripSocket = (io, socket) => {
  socket.on("join_trip", async ({ tripCode, name, email }, ack) => {
    try {
      const trip = await Trip.findOne({ code: tripCode });

      if (!trip) return ack({ success: false });

      //* optional delay
      await delay(500);

      const exists = trip.members.find((m) => m.email === email);
      if (!exists) {
        trip.members.push({ name, email });
        await trip.save();
      }

      socket.join(tripCode);

      const expenses = await Expense.find({ tripCode }).sort({ createdAt: -1 });

      const balances = await calculateBalances(tripCode);

      ack({
        success: true,
        trip,
        expenses,
        balances,
      });

      socket.to(tripCode).emit("member_joined", { name, email });
    } catch {
      ack({ success: false });
    }
  });

  socket.on("add_expense", async ({ tripCode, expense }, ack) => {
    try {
      const count = await getExpenseCountByTrip(tripCode);

      if (count >= 100) {
        return ack({
          success: false,
          message: "Expense limit reached (100). Cannot add more expenses.",
        });
      }

      //* optional delay
      await delay(500);

      const saved = await Expense.create({
        ...expense,
        tripCode,
      });

      const balances = await calculateBalances(tripCode);

      io.to(tripCode).emit("expense_added", {
        expense: saved,
        balances,
      });

      ack({ success: true });
    } catch {
      ack({ success: false });
    }
  });

  socket.on("delete_expense", async ({ tripCode, expenseId }, ack) => {
    try {
      if (!tripCode || !expenseId) {
        return ack({ success: false, message: "Invalid payload" });
      }

      //* optional delay
      await delay(500);

      const deleted = await Expense.findByIdAndDelete(expenseId);

      if (!deleted) {
        return ack({ success: false, message: "Expense not found" });
      }

      const balances = await calculateBalances(tripCode);

      io.to(tripCode).emit("expense_deleted", {
        expenseId,
        balances,
      });

      ack({ success: true });
    } catch (error) {
      console.error("Delete Expense Socket Error:", error);
      ack({
        success: false,
        message: "Failed to delete expense",
      });
    }
  });


};
