import Trip from "../models/Trip.js";
import { generateTripCode } from "../utils/generateCode.js";

export const createTrip = async (req, res) => {
  try {
    const { name, member } = req.body;

    if (!name || !member) {
      return res.status(400).json({
        success: false,
        message: "Trip name and member are required",
      });
    }

    const trip = await Trip.create({
      name,
      code: generateTripCode(),
      members: [member],
    });

    return res.status(201).json({
      success: true,
      message: "Trip created successfully",
      data: trip,
    });
  } catch (error) {
    console.error("Create Trip Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create trip",
      error: error.message,
    });
  }
};

export const deleteTrip = async (req, res) => {
  try {
    const { tripCode } = req.params;

    if (!tripCode) {
      return res.status(400).json({
        success: false,
        message: "Trip code is required",
      });
    }

    const trip = await Trip.findOneAndDelete({ code: tripCode });

    if (!trip) {
      return res.status(404).json({
        success: false,
        message: "Trip not found",
      });
    }

    // optional: delete all related expenses
    // await Expense.deleteMany({ tripCode });

    return res.status(200).json({
      success: true,
      message: "Trip deleted successfully",
      data: trip,
    });
  } catch (error) {
    console.error("Delete Trip Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete trip",
      error: error.message,
    });
  }
};

export const getTripsByCodes = async (req, res) => {
  try {
    const { tripCodes } = req.body;

    if (!Array.isArray(tripCodes) || tripCodes.length === 0) {
      return res.status(400).json({
        success: false,
        message: "tripCodes must be a non-empty array",
      });
    }

    const trips = await Trip.find({
      code: { $in: tripCodes },
    });

    return res.status(200).json({
      success: true,
      count: trips.length,
      data: trips,
    });
  } catch (error) {
    console.error("Get Trips Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch trips",
      error: error.message,
    });
  }
};
