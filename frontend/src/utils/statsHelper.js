export function getStats(stats) {
  return {
    all:
      stats?.find((item) => item.difficulty === "All")?.count || 0,

    easy:
      stats?.find((item) => item.difficulty === "Easy")?.count || 0,

    medium:
      stats?.find((item) => item.difficulty === "Medium")?.count || 0,

    hard:
      stats?.find((item) => item.difficulty === "Hard")?.count || 0,
  };
}