import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { Navbar } from "./components/Navbar.jsx";
import { AverageRatingSection } from "./components/AverageRatingSection.jsx";
import { FeedbackForm } from "./components/FeedbackForm.jsx";
import { FeedbackCard } from "./components/FeedbackCard.jsx";
import { EditFeedbackModal } from "./components/EditFeedbackModal.jsx";
import { DeleteConfirmModal } from "./components/DeleteConfirmModal.jsx";
import { MessageSquare, Search, Filter, CheckCircle2, AlertCircle } from "lucide-react";

export default function App() {
  const [selectedWorkshop, setSelectedWorkshop] = useState("ALL");
  const [feedbackList, setFeedbackList] = useState([]);
  const [workshopStats, setWorkshopStats] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  // Modals
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);

  // Toast notification
  const [toast, setToast] = useState(null);

  const workshopsList = ["WS-101", "WS-102", "WS-103"];

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // Fetch feedback and statistics
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let feedbackUrl = "/feedback";
      if (selectedWorkshop !== "ALL") {
        feedbackUrl = `/feedback/${encodeURIComponent(selectedWorkshop)}`;
      }

      const res = await axios.get(feedbackUrl);
      const list = res.data.feedback || [];
      setFeedbackList(list);

      // Fetch stats for average rating card
      const statsWs = selectedWorkshop === "ALL" ? "WS-101" : selectedWorkshop;
      const statsRes = await axios.get(`/feedback/${encodeURIComponent(statsWs)}/average`);
      setWorkshopStats(statsRes.data);
    } catch (err) {
      console.error("Error fetching feedback:", err);
      setError("Unable to load feedback at this time.");
    } finally {
      setLoading(false);
    }
  }, [selectedWorkshop]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Submit new feedback
  const handleCreateFeedback = async (payload) => {
    try {
      await axios.post("/feedback", payload);
      showToast("Your feedback has been submitted successfully!");
      if (selectedWorkshop !== "ALL" && selectedWorkshop !== payload.workshopId) {
        setSelectedWorkshop(payload.workshopId);
      } else {
        await fetchData();
      }
      return true;
    } catch (err) {
      throw err;
    }
  };

  // Update feedback
  const handleUpdateFeedback = async (id, payload) => {
    try {
      await axios.put(`/feedback/${encodeURIComponent(id)}`, payload);
      showToast("Feedback updated successfully!");
      setEditingItem(null);
      await fetchData();
      return true;
    } catch (err) {
      throw err;
    }
  };

  // Delete feedback
  const handleDeleteFeedback = async (id) => {
    try {
      await axios.delete(`/feedback/${encodeURIComponent(id)}`);
      showToast("Feedback removed.");
      setDeletingItem(null);
      await fetchData();
      return true;
    } catch (err) {
      showToast("Failed to delete feedback.", "error");
      return false;
    }
  };

  const handleScrollToForm = () => {
    const el = document.getElementById("feedback-form-container");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Filter feedback items
  const filteredFeedback = feedbackList.filter((item) => {
    const matchesSearch =
      item.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.comment.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.workshopId.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesRating = ratingFilter === 0 || item.rating === ratingFilter;

    return matchesSearch && matchesRating;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 pb-16">
      {/* Navigation Header */}
      <Navbar
        selectedWorkshop={selectedWorkshop}
        onSelectWorkshop={(wsId) => setSelectedWorkshop(wsId)}
        onScrollToForm={handleScrollToForm}
        workshopsList={workshopsList}
      />

      {/* Floating Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-fade-in max-w-sm">
          <div
            className={`p-3.5 px-4 rounded-xl shadow-lg border flex items-center gap-2.5 text-xs font-semibold ${
              toast.type === "success"
                ? "bg-slate-900 text-white border-slate-800"
                : "bg-red-900 text-white border-red-800"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Main SaaS Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8 flex-1 w-full">
        {/* Dashboard Metric Summary Cards */}
        <AverageRatingSection
          stats={workshopStats}
          workshopId={selectedWorkshop}
          loading={loading}
        />

        {/* 2-Column SaaS Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form */}
          <div className="lg:col-span-5 space-y-6">
            <FeedbackForm
              initialWorkshopId={selectedWorkshop}
              onSubmit={handleCreateFeedback}
              workshopsList={workshopsList}
            />
          </div>

          {/* Right Column: Feedback List */}
          <div className="lg:col-span-7 space-y-4">
            {/* Header & Filter Toolbar */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search reviews or names..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 focus:border-indigo-500 text-slate-800 outline-none placeholder:text-slate-400"
                />
              </div>

              {/* Star Rating Filter */}
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Filter className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-xs font-semibold text-slate-600">Stars:</span>
                <select
                  value={ratingFilter}
                  onChange={(e) => setRatingFilter(Number(e.target.value))}
                  className="px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-medium bg-slate-50 text-slate-700 outline-none"
                >
                  <option value={0}>All Stars</option>
                  <option value={5}>5 Stars ★★★★★</option>
                  <option value={4}>4 Stars ★★★★☆</option>
                  <option value={3}>3 Stars ★★★☆☆</option>
                  <option value={2}>2 Stars ★★☆☆☆</option>
                  <option value={1}>1 Star ★☆☆☆☆</option>
                </select>
              </div>
            </div>

            {/* Feedback Cards / Loading / Empty State */}
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="bg-white p-5 rounded-2xl border border-slate-200 animate-pulse h-32" />
                ))}
              </div>
            ) : error ? (
              <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center text-slate-600 space-y-2">
                <AlertCircle className="w-6 h-6 text-red-500 mx-auto" />
                <p className="text-xs font-medium">{error}</p>
                <button
                  onClick={fetchData}
                  className="px-3.5 py-1.5 bg-indigo-600 text-white rounded-xl text-xs font-semibold hover:bg-indigo-700 transition-colors"
                >
                  Reload
                </button>
              </div>
            ) : filteredFeedback.length === 0 ? (
              <div className="bg-white p-12 rounded-2xl border border-slate-200/80 text-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-800 text-sm">No feedback yet</h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  {selectedWorkshop !== "ALL"
                    ? `No feedback entries recorded for ${selectedWorkshop}.`
                    : "No feedback matching your search query."}
                </p>
                <button
                  onClick={handleScrollToForm}
                  className="px-3.5 py-2 bg-indigo-600 text-white text-xs font-semibold rounded-xl shadow-xs hover:bg-indigo-700 transition-colors inline-block"
                >
                  Write first feedback
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between px-1 text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">Recent Feedback</span>
                  <span>{filteredFeedback.length} {filteredFeedback.length === 1 ? "review" : "reviews"}</span>
                </div>

                {filteredFeedback.map((item) => (
                  <FeedbackCard
                    key={item.id}
                    item={item}
                    onEdit={(item) => setEditingItem(item)}
                    onDelete={(item) => setDeletingItem(item)}
                    onSelectWorkshop={(wsId) => setSelectedWorkshop(wsId)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Edit Modal */}
      <EditFeedbackModal
        item={editingItem}
        isOpen={!!editingItem}
        onClose={() => setEditingItem(null)}
        onUpdate={handleUpdateFeedback}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        item={deletingItem}
        isOpen={!!deletingItem}
        onClose={() => setDeletingItem(null)}
        onConfirmDelete={handleDeleteFeedback}
      />
    </div>
  );
}
