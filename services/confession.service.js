const confessionStore = require("../data/confessions");
const { VALID_CATEGORIES } = require("../config/constants");

let nextConfessionId = 0;

// Validate confession before saving
function validateConfessionInput(confessionData) {
  if (!confessionData) {
    throw new Error("bad");
  }

  if (!confessionData.text) {
    throw new Error("need text");
  }

  if (confessionData.text.length === 0) {
    throw new Error("too short");
  }

  if (confessionData.text.length >= 500) {
    throw new Error("text too big, must be less than 500 characters long buddy");
  }

  if (!VALID_CATEGORIES.includes(confessionData.category)) {
    throw new Error("category not in stuff");
  }
}

// Save confession
function saveConfession(confessionData) {
  // Sequential IDs are used because this project has no database.
  const newConfession = {
    id: ++nextConfessionId,
    text: confessionData.text,
    category: confessionData.category,
    created_at: new Date(),
  };

  confessionStore.push(newConfession);

  return newConfession;
}

// Create confession
exports.createConfession = (confessionData) => {
  validateConfessionInput(confessionData);
  return saveConfession(confessionData);
};

// Get all confessions
exports.getAllConfessions = () => {
  // Copy before sorting to avoid mutating the original array.
  const sortedConfessions = [...confessionStore].sort(
    (firstConfession, secondConfession) =>
      secondConfession.created_at - firstConfession.created_at
  );

  return {
    data: sortedConfessions,
    count: sortedConfessions.length,
  };
};

// Get confession by ID
exports.getConfessionById = (confessionId) => {
  return confessionStore.find(
    (confession) => confession.id === confessionId
  );
};

// Get confessions by category
exports.getConfessionsByCategory = (category) => {
  if (!VALID_CATEGORIES.includes(category)) {
    throw new Error("invalid category");
  }

  return confessionStore
    .filter((confession) => confession.category === category)
    .reverse();
};

// Delete confession
exports.deleteConfession = (confessionId) => {
  const confessionIndex = confessionStore.findIndex(
    (confession) => confession.id === confessionId
  );

  if (confessionIndex === -1) {
    return null;
  }

  const deletedConfession = confessionStore.splice(confessionIndex, 1);

  return deletedConfession[0];
};