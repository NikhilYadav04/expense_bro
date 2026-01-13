import express from "express";
import cors from "cors";
import tripRoutes from "./routes/trip_routes.js";
import summaryRoutes from "./routes/summary_routes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World !");
});

app.use("api/trip", tripRoutes);
app.use("api/summary", summaryRoutes);

export default app;
