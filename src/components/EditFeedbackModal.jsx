import React, { useState, useEffect } from "react";
import { StarRating } from "./StarRating.jsx";
import { X, Save, AlertCircle } from "lucide-react";

export const EditFeedbackModal = ({
  item,
  isOpen,
  onClose,
  onUpdate,
}) => {
  if (!isOpen || !item) return null;

  const [userName, setUserName] = useState(item.userName);
  const [workshopId, setWorkshopId] = useState(item.workshopId);
  const [rating, setRating] = useState(item.rating);
  const [comment, setComment] = useState(item.comment);

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    if (item) {
      setUserName(item.userName);
      setWorkshopId(item.workshopId);
      setRating(item.rating);
      setComment(item.comment);
      setErrorMessage(null);
    }
  }, [item]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!userName.trim() || !workshopId.trim() || !comment.trim()) {
      setErrorMessage("All fields are required.");
      return;
    }

    setLoading(true);

    try {
      const success = await onUpdate(item.id, {
        userName: userName.trim(),
        workshopId: workshopId.trim().toUpperCase(),
        rating,
        comment: comment.trim(),
      });

      if (success) {
        onClose();
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        setErrorMessage(err.response.data.error);
      } else {
        setErrorMessage("Failed to update feedback.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content p-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
          <h2 className="text-base font-bold text-slate-800">Edit Feedback</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {errorMessage && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-red-700 text-xs font-medium">
            <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Name
            </label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              required
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:border-indigo-500 text-slate-800 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Workshop
            </label>
            <input
              type="text"
              value={workshopId}
              onChange={(e) => setWorkshopId(e.target.value)}
              required
              className="w-full px-3.5 py-2 text-xs font-mono uppercase rounded-xl border border-slate-200 focus:border-indigo-500 text-slate-800 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Rating
            </label>
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
              <StarRating
                rating={rating}
                onRatingChange={(newRating) => setRating(newRating)}
                interactive={true}
                size={22}
                showText={true}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Comment
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              required
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:border-indigo-500 text-slate-800 outline-none resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-xs flex items-center gap-1.5 transition-colors"
            >
              {loading ? (
                <span>Saving...</span>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  <span>Update</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
