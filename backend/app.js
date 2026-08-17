import express from "express";
import feedbackRoutes from "./routes/feedbackRoutes.js";

const app = express();

app.use(express.json());

// Mount the /feedback endpoint routes
app.use("/feedback", feedbackRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

export default app;
