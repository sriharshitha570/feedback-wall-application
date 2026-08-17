import React, { useState } from "react";
import { Star } from "lucide-react";

export const StarRating = ({
  rating,
  onRatingChange,
  interactive = false,
  size = 20,
  showText = false,
}) => {
  const [hoverRating, setHoverRating] = useState(null);

  const activeRating = hoverRating !== null ? hoverRating : rating;

  const labels = ["Poor", "Fair", "Good", "Very Good", "Excellent"];

  return (
    <div className="inline-flex items-center gap-2">
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = star <= activeRating;
          return (
            <button
              key={star}
              type="button"
              disabled={!interactive}
              onClick={() => interactive && onRatingChange && onRatingChange(star)}
              onMouseEnter={() => interactive && setHoverRating(star)}
              onMouseLeave={() => interactive && setHoverRating(null)}
              className={`p-0.5 rounded transition-transform duration-150 ${
                interactive
                  ? "cursor-pointer hover:scale-115 focus:outline-none"
                  : "cursor-default"
              }`}
              aria-label={`Rate ${star} out of 5 stars`}
            >
              <Star
                size={size}
                className={`transition-colors duration-150 ${
                  isFilled
                    ? "text-amber-400 fill-amber-400"
                    : "text-slate-200 fill-slate-100"
                }`}
              />
            </button>
          );
        })}
      </div>
      {showText && activeRating > 0 && (
        <span className="text-xs font-medium text-slate-600">
          {labels[activeRating - 1] || `${activeRating} Stars`}
        </span>
      )}
    </div>
  );
};
