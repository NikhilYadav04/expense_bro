import mongoose from "mongoose";

const memberSchema = new mongoose.Schema({
  name: String,
  email: String,
});

const tripSchema = new mongoose.Schema({
  name: String,
  code: { type: String, unique: true, index: true },
  members: [memberSchema],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Trip", tripSchema);
