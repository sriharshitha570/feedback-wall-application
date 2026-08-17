import React, { useState, useEffect } from "react";
import { StarRating } from "./StarRating.jsx";
import { Send, AlertCircle, CheckCircle2 } from "lucide-react";

export const FeedbackForm = ({
  initialWorkshopId,
  onSubmit,
  workshopsList,
}) => {
  const [userName, setUserName] = useState("");
  const [workshopId, setWorkshopId] = useState(
    initialWorkshopId === "ALL" ? "WS-101" : initialWorkshopId
  );
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  useEffect(() => {
    if (initialWorkshopId && initialWorkshopId !== "ALL") {
      setWorkshopId(initialWorkshopId);
    }
  }, [initialWorkshopId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!userName.trim()) {
      setErrorMessage("Please enter your name.");
      return;
    }

    if (!workshopId.trim()) {
      setErrorMessage("Please select or enter a workshop.");
      return;
    }

    if (!comment.trim()) {
      setErrorMessage("Please enter your comment.");
      return;
    }

    setLoading(true);

    try {
      const success = await onSubmit({
        userName: userName.trim(),
        workshopId: workshopId.trim().toUpperCase(),
        rating,
        comment: comment.trim(),
      });

      if (success) {
        setSuccessMessage(`Thank you! Your feedback for ${workshopId.trim().toUpperCase()} was submitted.`);
        setComment("");
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        setErrorMessage(err.response.data.error);
      } else {
        setErrorMessage("Unable to submit feedback. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="feedback-form-container" className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
      <div className="mb-5 pb-3 border-b border-slate-100">
        <h2 className="text-base font-bold text-slate-800 tracking-tight">Share Your Feedback</h2>
        <p className="text-xs text-slate-500">We value your review to help improve future workshops</p>
      </div>

      {/* Messages */}
      {errorMessage && (
        <div className="mb-4 p-3.5 bg-red-50 border border-red-200/80 rounded-xl flex items-start gap-2 text-red-700 text-xs font-medium">
          <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {successMessage && (
        <div className="mb-4 p-3.5 bg-emerald-50 border border-emerald-200/80 rounded-xl flex items-center gap-2 text-emerald-700 text-xs font-medium">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name Input */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Name <span className="text-indigo-600">*</span>
          </label>
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="e.g. Alex Johnson"
            required
            className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 text-slate-800 outline-none transition-all placeholder:text-slate-400"
          />
        </div>

        {/* Workshop Selection */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Workshop <span className="text-indigo-600">*</span>
          </label>
          <div className="flex gap-2 mb-2">
            {workshopsList.map((ws) => (
              <button
                key={ws}
                type="button"
                onClick={() => setWorkshopId(ws)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                  workshopId === ws
                    ? "bg-indigo-50 text-indigo-600 border-indigo-200"
                    : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                }`}
              >
                {ws}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={workshopId}
            onChange={(e) => setWorkshopId(e.target.value)}
            placeholder="or type custom ID e.g. WS-104"
            required
            className="w-full px-3.5 py-2 text-xs font-mono uppercase rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 text-slate-800 outline-none transition-all placeholder:text-slate-400"
          />
        </div>

        {/* Star Rating */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Rating <span className="text-indigo-600">*</span>
          </label>
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
            <StarRating
              rating={rating}
              onRatingChange={(newRating) => setRating(newRating)}
              interactive={true}
              size={24}
              showText={true}
            />
          </div>
        </div>

        {/* Comment Textarea */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Comment <span className="text-indigo-600">*</span>
          </label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={4}
            placeholder="Write your thoughts about the workshop..."
            required
            className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 text-slate-800 outline-none transition-all resize-none placeholder:text-slate-400"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl shadow-xs flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
        >
          {loading ? (
            <span>Submitting...</span>
          ) : (
            <>
              <Send className="w-3.5 h-3.5" />
              <span>Submit Feedback</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
