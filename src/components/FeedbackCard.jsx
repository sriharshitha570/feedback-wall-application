import React from "react";
import { StarRating } from "./StarRating.jsx";
import { Edit2, Trash2 } from "lucide-react";

export const FeedbackCard = ({
  item,
  onEdit,
  onDelete,
  onSelectWorkshop,
}) => {
  const getAvatarBg = (name) => {
    const bgList = [
      "bg-indigo-600",
      "bg-slate-700",
      "bg-blue-600",
      "bg-emerald-600",
      "bg-amber-600",
      "bg-purple-600",
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return bgList[Math.abs(hash) % bgList.length];
  };

  const initials = item.userName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const formattedDate = new Date(item.createdAt).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="saas-card p-5 flex flex-col justify-between group">
      <div>
        {/* Card Header: Avatar, Name, Date & Workshop Pill */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs text-white shadow-2xs ${getAvatarBg(
                item.userName
              )}`}
            >
              {initials || "U"}
            </div>

            <div>
              <h3 className="font-bold text-slate-800 text-sm">{item.userName}</h3>
              <p className="text-[11px] text-slate-400">{formattedDate}</p>
            </div>
          </div>

          <button
            onClick={() => onSelectWorkshop(item.workshopId)}
            className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
            title={`View ${item.workshopId}`}
          >
            {item.workshopId}
          </button>
        </div>

        {/* Stars */}
        <div className="mb-3">
          <StarRating rating={item.rating} size={15} />
        </div>

        {/* Feedback Comment */}
        <p className="text-xs text-slate-600 leading-relaxed font-normal">
          "{item.comment}"
        </p>
      </div>

      {/* Card Actions */}
      <div className="flex items-center justify-end gap-2 pt-3 mt-4 border-t border-slate-100">
        <button
          onClick={() => onEdit(item)}
          className="px-2.5 py-1 text-xs font-semibold text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors flex items-center gap-1"
        >
          <Edit2 className="w-3.5 h-3.5" />
          <span>Edit</span>
        </button>

        <button
          onClick={() => onDelete(item)}
          className="px-2.5 py-1 text-xs font-semibold text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-1"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Delete</span>
        </button>
      </div>
    </div>
  );
};
