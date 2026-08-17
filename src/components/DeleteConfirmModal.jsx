import React, { useState } from "react";
import { Trash2, AlertTriangle } from "lucide-react";

export const DeleteConfirmModal = ({
  item,
  isOpen,
  onClose,
  onConfirmDelete,
}) => {
  if (!isOpen || !item) return null;

  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const success = await onConfirmDelete(item.id);
      if (success) {
        onClose();
      }
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content p-6 max-w-sm">
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>

          <div>
            <h3 className="text-base font-bold text-slate-800">Delete Feedback?</h3>
            <p className="text-xs text-slate-500 mt-1">
              Are you sure you want to delete feedback from <span className="font-semibold text-slate-700">{item.userName}</span>? This action cannot be undone.
            </p>
          </div>

          <div className="flex items-center justify-center gap-3 w-full pt-3">
            <button
              type="button"
              onClick={onClose}
              disabled={deleting}
              className="w-1/2 py-2 px-3 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="w-1/2 py-2 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-xs shadow-xs flex items-center justify-center gap-1.5 transition-colors disabled:opacity-60"
            >
              {deleting ? (
                <span>Deleting...</span>
              ) : (
                <>
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
