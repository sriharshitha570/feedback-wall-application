import React from "react";
import { StarRating } from "./StarRating.jsx";
import { Star, MessageCircle, BarChart3 } from "lucide-react";

export const AverageRatingSection = ({
  stats,
  workshopId,
  loading,
}) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 animate-pulse h-28" />
        ))}
      </div>
    );
  }

  const count = stats?.count || 0;
  const avg = stats?.averageRating || 0;
  const workshopLabel = workshopId === "ALL" ? "All Workshops" : workshopId;

  return (
    <div className="space-y-4">
      {/* Page Title Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">Workshop Feedback</h1>
          <p className="text-xs text-slate-500">Overview for {workshopLabel}</p>
        </div>
      </div>

      {/* 3 Metric Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Average Rating */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-slate-500 block mb-1">Average Rating</span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-slate-800 tracking-tight">
                {count > 0 ? avg.toFixed(1) : "0.0"}
              </span>
              <span className="text-xs text-slate-400 font-medium">/ 5.0</span>
            </div>
            <div className="mt-2">
              <StarRating rating={Math.round(avg)} size={16} />
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-500">
            <Star className="w-5 h-5 fill-amber-400" />
          </div>
        </div>

        {/* Card 2: Total Reviews */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-medium text-slate-500 block mb-1">Total Reviews</span>
            <span className="text-3xl font-extrabold text-slate-800 tracking-tight">
              {count}
            </span>
            <p className="text-xs text-slate-400 mt-2 font-medium">
              {count === 1 ? "1 review submitted" : `${count} reviews submitted`}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
            <MessageCircle className="w-5 h-5" />
          </div>
        </div>

        {/* Card 3: Rating Distribution */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 mb-2">
            <span className="flex items-center gap-1 font-semibold text-slate-700">
              <BarChart3 className="w-3.5 h-3.5 text-indigo-500" /> Distribution
            </span>
            <span>{count} Total</span>
          </div>

          <div className="space-y-1">
            {[5, 4, 3, 2, 1].map((star) => {
              const starCount = stats?.ratingCounts?.[star] || 0;
              const percentage = count > 0 ? Math.round((starCount / count) * 100) : 0;
              return (
                <div key={star} className="flex items-center text-[11px] gap-2">
                  <span className="w-4 font-semibold text-slate-600 text-right">{star}★</span>
                  <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-indigo-500 h-full rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="w-7 text-[10px] text-slate-400 text-right font-mono">{percentage}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
