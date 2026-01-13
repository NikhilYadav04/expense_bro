import Trip from "../models/Trip.js";
import Expense from "../models/Expense.js";
import { calculateBalances } from "../services/balance_service.js";
import { generateSummary } from "../services/gemini_service.js";
import { sendEmails } from "../services/email_service.js";

export const generateAndSendSummary = async (req, res) => {
  try {
    const { tripCode } = req.body;

    //* validation
    if (!tripCode) {
      return res.status(400).json({
        success: false,
        message: "Trip code is required",
      });
    }

    const trip = await Trip.findOne({ code: tripCode });
    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    const expenses = await Expense.find({ tripCode });
    if (!expenses.length) {
      return res.status(400).json({
        success: false,
        message: "No expenses found for this trip",
      });
    }

    const balances = await calculateBalances(tripCode);

    const prompt = `
Trip: ${trip.name}
Expenses: ${expenses.map((e) => `${e.title} ₹${e.amount}`).join(", ")}
Balances: ${JSON.stringify(balances)}
Summarize clearly.
`;

    const summary = await generateSummary(prompt);

    if (!summary) {
      return res.status(500).json({
        success: false,
        message: "Failed to generate summary",
      });
    }

    const emails = trip.members.map((m) => m.email).filter(Boolean);

    if (!emails.length) {
      return res.status(400).json({
        success: false,
        message: "No member emails found",
      });
    }

    await sendEmails(emails, summary);

    return res.status(200).json({
      success: true,
      message: "Summary generated and sent successfully",
      summary,
    });
  } catch (error) {
    console.error("Generate & Send Summary Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while generating summary",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};
