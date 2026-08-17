import * as store from "../data/feedbackStore.js";

export const createFeedback = (req, res) => {
  try {
    const { userName, workshopId, rating, comment } = req.body;

    if (!userName || typeof userName !== "string" || !userName.trim()) {
      return res.status(400).json({ error: "Validation Error: 'userName' is required and must be a string." });
    }

    if (!workshopId || typeof workshopId !== "string" || !workshopId.trim()) {
      return res.status(400).json({ error: "Validation Error: 'workshopId' is required and must be a string." });
    }

    const numericRating = Number(rating);
    if (isNaN(numericRating) || numericRating < 1 || numericRating > 5) {
      return res.status(400).json({ error: "Validation Error: 'rating' must be a number between 1 and 5." });
    }

    if (!comment || typeof comment !== "string" || !comment.trim()) {
      return res.status(400).json({ error: "Validation Error: 'comment' is required and must be a string." });
    }

    const isDuplicate = store.checkDuplicateFeedback(userName, workshopId);
    if (isDuplicate) {
      return res.status(409).json({
        error: `Conflict: User '${userName.trim()}' has already submitted feedback for workshop '${workshopId.trim()}'.`,
      });
    }

    const newFeedback = store.addFeedback({ userName, workshopId, rating: numericRating, comment });
    return res.status(201).json({
      message: "Feedback submitted successfully.",
      feedback: newFeedback,
    });
  } catch (err) {
    console.error("Error in createFeedback:", err);
    return res.status(500).json({ error: "Internal Server Error while creating feedback." });
  }
};

export const getAllFeedback = (req, res) => {
  try {
    const feedback = store.getAllFeedback();
    return res.json({ count: feedback.length, feedback });
  } catch (err) {
    console.error("Error in getAllFeedback:", err);
    return res.status(500).json({ error: "Internal Server Error while fetching feedback." });
  }
};

export const getFeedbackByWorkshop = (req, res) => {
  try {
    const { workshopId } = req.params;
    if (!workshopId) {
      return res.status(400).json({ error: "Workshop ID is required." });
    }

    const feedback = store.getFeedbackByWorkshop(workshopId);
    return res.json({ workshopId, count: feedback.length, feedback });
  } catch (err) {
    console.error("Error in getFeedbackByWorkshop:", err);
    return res.status(500).json({ error: "Internal Server Error while fetching feedback by workshop." });
  }
};

export const updateFeedback = (req, res) => {
  try {
    const { id } = req.params;
    const { userName, workshopId, rating, comment } = req.body;

    const existing = store.getFeedbackById(id);
    if (!existing) {
      return res.status(404).json({ error: `Feedback with ID '${id}' not found.` });
    }

    const finalUser = userName !== undefined ? userName : existing.userName;
    const finalWs = workshopId !== undefined ? workshopId : existing.workshopId;

    if (userName !== undefined && (!userName || !userName.trim())) {
      return res.status(400).json({ error: "Validation Error: 'userName' cannot be empty." });
    }
    if (workshopId !== undefined && (!workshopId || !workshopId.trim())) {
      return res.status(400).json({ error: "Validation Error: 'workshopId' cannot be empty." });
    }
    if (rating !== undefined) {
      const numRating = Number(rating);
      if (isNaN(numRating) || numRating < 1 || numRating > 5) {
        return res.status(400).json({ error: "Validation Error: 'rating' must be between 1 and 5." });
      }
    }
    if (comment !== undefined && (!comment || !comment.trim())) {
      return res.status(400).json({ error: "Validation Error: 'comment' cannot be empty." });
    }

    const isDuplicate = store.checkDuplicateFeedback(finalUser, finalWs, id);
    if (isDuplicate) {
      return res.status(409).json({
        error: `Conflict: User '${finalUser.trim()}' already has feedback for '${finalWs.trim()}'.`,
      });
    }

    const updated = store.updateFeedback(id, req.body);
    return res.json({ message: "Feedback updated successfully.", feedback: updated });
  } catch (err) {
    console.error("Error in updateFeedback:", err);
    return res.status(500).json({ error: "Internal Server Error while updating feedback." });
  }
};

export const deleteFeedback = (req, res) => {
  try {
    const { id } = req.params;
    const deleted = store.deleteFeedback(id);
    if (!deleted) {
      return res.status(404).json({ error: `Feedback with ID '${id}' not found.` });
    }
    return res.json({ message: `Feedback with ID '${id}' deleted successfully.` });
  } catch (err) {
    console.error("Error in deleteFeedback:", err);
    return res.status(500).json({ error: "Internal Server Error while deleting feedback." });
  }
};

export const getWorkshopAverageRating = (req, res) => {
  try {
    const { workshopId } = req.params;
    if (!workshopId) {
      return res.status(400).json({ error: "Workshop ID is required." });
    }

    const stats = store.getWorkshopAverageRating(workshopId);
    return res.json(stats);
  } catch (err) {
    console.error("Error in getWorkshopAverageRating:", err);
    return res.status(500).json({ error: "Internal Server Error while calculating average rating." });
  }
};
