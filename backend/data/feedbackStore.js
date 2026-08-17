// In-memory data store using a standard JavaScript array
let feedbackDatabase = [
  {
    id: "fb-1",
    userName: "Alex Johnson",
    workshopId: "WS-101",
    rating: 5,
    comment: "Awesome React workshop! The step-by-step breakdown was super clear.",
    createdAt: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
  },
  {
    id: "fb-2",
    userName: "Priya Sharma",
    workshopId: "WS-101",
    rating: 4,
    comment: "Great content on custom hooks and state management. Would love more live coding examples.",
    createdAt: new Date(Date.now() - 3600000 * 18).toISOString(),
  },
  {
    id: "fb-3",
    userName: "Michael Chen",
    workshopId: "WS-102",
    rating: 5,
    comment: "Express REST API structure explanations were spot on. Loved controller separation!",
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
  {
    id: "fb-4",
    userName: "Sophia Taylor",
    workshopId: "WS-103",
    rating: 5,
    comment: "Full-stack integration using Express + Vite was seamless. Highly recommend!",
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
  }
];

export const getAllFeedback = () => {
  return [...feedbackDatabase];
};

export const getFeedbackByWorkshop = (workshopId) => {
  const normalizedWsId = workshopId.trim().toLowerCase();
  return feedbackDatabase.filter(
    (item) => item.workshopId.trim().toLowerCase() === normalizedWsId
  );
};

export const getFeedbackById = (id) => {
  return feedbackDatabase.find((item) => item.id === id);
};

export const checkDuplicateFeedback = (userName, workshopId, excludeId) => {
  const normUser = userName.trim().toLowerCase();
  const normWs = workshopId.trim().toLowerCase();

  return feedbackDatabase.some(
    (item) =>
      item.userName.trim().toLowerCase() === normUser &&
      item.workshopId.trim().toLowerCase() === normWs &&
      item.id !== excludeId
  );
};

export const addFeedback = (data) => {
  const newFeedback = {
    id: `fb-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    userName: data.userName.trim(),
    workshopId: data.workshopId.trim(),
    rating: Number(data.rating),
    comment: data.comment.trim(),
    createdAt: new Date().toISOString(),
  };

  feedbackDatabase.unshift(newFeedback);
  return newFeedback;
};

export const updateFeedback = (id, data) => {
  const index = feedbackDatabase.findIndex((item) => item.id === id);
  if (index === -1) return null;

  const current = feedbackDatabase[index];

  const updatedItem = {
    ...current,
    userName: data.userName !== undefined ? data.userName.trim() : current.userName,
    workshopId: data.workshopId !== undefined ? data.workshopId.trim() : current.workshopId,
    rating: data.rating !== undefined ? Number(data.rating) : current.rating,
    comment: data.comment !== undefined ? data.comment.trim() : current.comment,
  };

  feedbackDatabase[index] = updatedItem;
  return updatedItem;
};

export const deleteFeedback = (id) => {
  const initialLength = feedbackDatabase.length;
  feedbackDatabase = feedbackDatabase.filter((item) => item.id !== id);
  return feedbackDatabase.length < initialLength;
};

export const getWorkshopAverageRating = (workshopId) => {
  const list = getFeedbackByWorkshop(workshopId);
  if (list.length === 0) {
    return {
      workshopId,
      count: 0,
      averageRating: 0,
      ratingCounts: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    };
  }

  const sum = list.reduce((acc, item) => acc + item.rating, 0);
  const averageRating = Number((sum / list.length).toFixed(1));

  const ratingCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  list.forEach((item) => {
    if (item.rating >= 1 && item.rating <= 5) {
      ratingCounts[item.rating]++;
    }
  });

  return {
    workshopId,
    count: list.length,
    averageRating,
    ratingCounts,
  };
};
