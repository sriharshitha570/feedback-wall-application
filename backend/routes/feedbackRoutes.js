import express from "express";
import {
  createFeedback,
  getAllFeedback,
  getFeedbackByWorkshop,
  updateFeedback,
  deleteFeedback,
  getWorkshopAverageRating,
} from "../controllers/feedbackController.js";

const router = express.Router();

router.post("/", createFeedback);
router.get("/", getAllFeedback);
router.get("/:workshopId", getFeedbackByWorkshop);
router.get("/:workshopId/average", getWorkshopAverageRating);
router.put("/:id", updateFeedback);
router.delete("/:id", deleteFeedback);

export default router;
