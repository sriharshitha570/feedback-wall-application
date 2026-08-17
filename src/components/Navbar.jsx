import React from "react";
import { MessageSquare, Plus, ChevronDown } from "lucide-react";

export const Navbar = ({
  selectedWorkshop,
  onSelectWorkshop,
  onScrollToForm,
  workshopsList,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left Side: Brand Name */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-xs">
              <MessageSquare className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg text-slate-800 tracking-tight">
              Feedback Wall
            </span>
          </div>

          {/* Right Side: Workshop Dropdown & Add Feedback Button */}
          <div className="flex items-center gap-3">
            {/* Workshop Selector Dropdown */}
            <div className="relative">
              <select
                value={selectedWorkshop}
                onChange={(e) => onSelectWorkshop(e.target.value)}
                className="appearance-none bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold text-xs py-2 pl-3.5 pr-8 rounded-xl cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-colors"
                aria-label="Select Workshop"
              >
                <option value="ALL">All Workshops</option>
                {workshopsList.map((ws) => (
                  <option key={ws} value={ws}>
                    {ws}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Add Feedback Button */}
            <button
              onClick={onScrollToForm}
              className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Feedback</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
