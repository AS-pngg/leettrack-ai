

const KEYS = {
  SESSION: "leettrack_session",
  PROGRESS: "leettrack_progress",
  RECOMMENDATIONS: "leettrack_recommendations",
  COMPLETED: "leettrack_completed_modules",
};

// ==========================
// Generic Helpers
// ==========================

function get(key, defaultValue) {
  try {
    const value = localStorage.getItem(key);

    return value ? JSON.parse(value) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function set(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function remove(key) {
  localStorage.removeItem(key);
}

// ==========================
// Session
// ==========================

export function getSession() {
  return get(KEYS.SESSION, {
    username: "",
    stats: null,
    recentQuestions: [],
    topicCounts: {},
    aiPlan: null,
  });
}

export function saveSession(session) {
  set(KEYS.SESSION, session);
}

export function clearSession() {
  remove(KEYS.SESSION);
}

// ==========================
// Progress
// ==========================

export function getProgress() {
  return get(KEYS.PROGRESS, {});
}

export function saveProgress(progress) {
  set(KEYS.PROGRESS, progress);
}

export function clearProgress() {
  remove(KEYS.PROGRESS);
}

export function updateProgress(key, value = true) {
  const progress = getProgress();

  progress[key] = value;

  saveProgress(progress);

  return progress;
}

// ==========================
// Recommendations
// ==========================

export function getRecommendations() {
  return get(KEYS.RECOMMENDATIONS, []);
}

export function saveRecommendations(questions) {
  set(KEYS.RECOMMENDATIONS, questions);
}

export function addRecommendations(questions) {
  const existing = getRecommendations();

  const map = new Map();

  [...existing, ...questions].forEach((q) =>
    map.set(q.slug, q)
  );

  saveRecommendations([...map.values()]);
}

export function getRecommendedSlugs() {
  return getRecommendations().map((q) => q.slug);
}

export function clearRecommendations() {
  remove(KEYS.RECOMMENDATIONS);
}

// ==========================
// Completed Modules
// ==========================

export function getCompletedModules() {
  return get(KEYS.COMPLETED, []);
}

export function saveCompletedModule(module) {
  const completed = getCompletedModules();

  completed.push({
    ...module,
    completedAt: new Date().toISOString(),
  });

  set(KEYS.COMPLETED, completed);
}

export function clearCompletedModules() {
  remove(KEYS.COMPLETED);
}

// ==========================
// Reset Everything
// ==========================

export function clearAllStorage() {
  clearSession();
  clearProgress();
  clearRecommendations();
  clearCompletedModules();
}