import {
  getRecommendations,
} from "./storage";

export function detectSolvedQuestions(
  recentQuestions
) {
  const recommended =
    getRecommendations();

  const solvedSlugs = new Set(
    recentQuestions.map(
      (q) => q.titleSlug
    )
  );

  const progress = JSON.parse(
    localStorage.getItem("focusProgress") || "{}"
  );

  recommended.forEach((question) => {
    if (solvedSlugs.has(question.slug)) {
      progress[question.slug] = true;
    }
  });

  localStorage.setItem(
    "focusProgress",
    JSON.stringify(progress)
  );
}