const sampleData = require("../data/sampleData");

const listTraining = async () => sampleData.training;

const updateProgress = async (id, progress) => {
  const item = sampleData.training.find((training) => training.id === id);
  if (!item) return null;

  item.progress = Math.max(0, Math.min(100, Number(progress)));
  item.status = item.progress >= 100 ? "Completed" : item.progress > 0 ? "In Progress" : "Pending";
  return item;
};

module.exports = { listTraining, updateProgress };
