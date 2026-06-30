export function syncSolvedQuestions(currentFocus, recentQuestions) {
  if (!currentFocus) return [];

  const recommendedSlugs = new Set(
    currentFocus.questions.map((q) => q.slug)
  );

  const solvedSlugs = [];

  recentQuestions.forEach((question) => {
    if (recommendedSlugs.has(question.titleSlug)) {
      solvedSlugs.push(question.titleSlug);
    }
  });

  return solvedSlugs;
}