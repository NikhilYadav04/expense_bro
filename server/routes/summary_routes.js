import express from "express";
import { generateAndSendSummary } from "../controllers/summary_controller.js";

const router = express.Router();

router.post("/generate", generateAndSendSummary);

export default router;
