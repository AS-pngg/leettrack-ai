import { generateAIPlan } from "./ai";

// =======================
// Session
// =======================

export function saveSession(data) {
  localStorage.setItem(
    "leetcodeSession",
    JSON.stringify(data)
  );
}

export function loadSession() {
  return JSON.parse(
    localStorage.getItem("leetcodeSession")
  );
}

export function clearSession() {
  localStorage.removeItem("leetcodeSession");
}

// =======================
// Progress
// =======================

export function saveProgress(progress) {
  localStorage.setItem(
    "focusProgress",
    JSON.stringify(progress)
  );
}

export function loadProgress() {
  return (
    JSON.parse(
      localStorage.getItem("focusProgress")
    ) || {}
  );
}

export function clearProgress() {
  localStorage.removeItem("focusProgress");
}

// =======================
// Recommended Questions
// =======================

export function saveRecommendations(
  questions = []
) {
  localStorage.setItem(
    "recommendedQuestions",
    JSON.stringify(questions)
  );
}

export function loadRecommendations() {
  return (
    JSON.parse(
      localStorage.getItem(
        "recommendedQuestions"
      )
    ) || []
  );
}

// =======================
// Create Roadmap
// =======================

export async function createRoadmap(
  solved,
  recent,
  counts
) {
  const roadmap = await generateAIPlan(
    solved,
    recent,
    counts
  );

  saveRecommendations(
    roadmap.currentFocus?.questions || []
  );

  clearProgress();

  saveSession(roadmap);

  return roadmap;
}