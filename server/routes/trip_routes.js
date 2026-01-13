import express from "express";
import { createTrip, deleteTrip, getTripsByCodes } from "../controllers/trip_controller.js";

const router = express.Router();

router.post("/", createTrip);

router.delete("/:tripCode", deleteTrip);

router.get("/", getTripsByCodes);

export default router;
