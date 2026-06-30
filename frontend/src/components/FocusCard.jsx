import { useEffect } from "react";
import WeekProgress from "./WeekProgress";
import { saveCompletedModule } from "../utils/storage";

function FocusCard({
  currentFocus,
  nextFocus,
  progress = {},
  setProgress,
  onGenerateNextFocus,
  onSyncProgress,
  syncing,
}) {
  const topics = currentFocus?.topics ?? [];
  const questions = currentFocus?.questions ?? [];

  const toggle = (key) => {
    setProgress((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const safeProgress = progress ?? {};

  const completedTopics = topics.filter(
    (topic) => safeProgress[topic]
  ).length;

  const completedQuestions = questions.filter(
    (q) => safeProgress[q.slug]
  ).length;

  const completed = completedTopics + completedQuestions;
  const total = topics.length + questions.length;

  useEffect(() => {
    if (completed === total && total > 0) {
      saveCompletedModule(currentFocus);
    }
  }, [completed, total, currentFocus]);

  const difficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-700";
      case "Medium":
        return "bg-yellow-100 text-yellow-700";
      case "Hard":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">

      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">
          🎯 Current Focus
        </h2>

        <button
          onClick={onSyncProgress}
          disabled={syncing}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition disabled:opacity-50"
        >
          {syncing ? "Syncing..." : "🔄 Sync"}
        </button>
      </div>

      {/* Module Info */}
      <div className="mt-6 bg-slate-50 border rounded-xl p-5">
        <h3 className="text-2xl font-bold">
          {currentFocus.title}
        </h3>

        <p className="text-gray-600 mt-2">
          {currentFocus.reason}
        </p>

        <div className="flex items-center gap-8 mt-4 text-gray-700">
          <span>⏱ {currentFocus.estimatedHours}</span>

          <span>
            {"⭐".repeat(currentFocus.difficulty)}
          </span>
        </div>
      </div>

      {/* Progress */}
      <WeekProgress
        completed={completed}
        total={total}
      />

      {/* Completed */}
      {completed === total && total > 0 && (
        <div className="mt-6 bg-green-100 border border-green-400 rounded-xl p-5">
          <h3 className="font-bold text-green-700 text-lg">
            🎉 Module Completed!
          </h3>

          <p className="mt-2 text-sm text-gray-700">
            Excellent! You've completed this learning module.
          </p>

          <button
            onClick={onGenerateNextFocus}
            className="mt-4 px-5 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition"
          >
            Generate Next Focus →
          </button>
        </div>
      )}

      {/* Topics */}
      <div className="mt-8">
        <h3 className="text-xl font-bold mb-4">
          📚 Topics
        </h3>

        <div className="space-y-2">
          {topics.map((topic) => (
            <label
              key={topic}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition cursor-pointer"
            >
              <input
                type="checkbox"
                checked={!!progress[topic]}
                onChange={() => toggle(topic)}
              />

              <span
                className={
                  progress[topic]
                    ? "line-through text-gray-400"
                    : ""
                }
              >
                {topic}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Problems */}
      <div className="mt-8">
        <h3 className="text-xl font-bold mb-4">
          💻 Recommended Problems
        </h3>

        <div className="space-y-4">
          {questions.map((q) => (
            <div
              key={q.slug}
              className="border rounded-xl p-5 hover:shadow-md transition"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-lg font-bold">
                    {q.number}. {q.title}
                  </h4>

                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-sm text-gray-500">
                      {q.topic}
                    </span>

                    <span
                      className={`text-xs px-2 py-1 rounded-full font-semibold ${difficultyColor(
                        q.difficulty
                      )}`}
                    >
                      {q.difficulty}
                    </span>
                  </div>

                  <p className="mt-3 text-gray-700">
                    {q.reason}
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={!!progress[q.slug]}
                  onChange={() => toggle(q.slug)}
                />
              </div>

              <a
                href={`https://leetcode.com/problems/${q.slug}`}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-4 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                Solve on LeetCode →
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Next Focus */}
      <div className="mt-8 border-t pt-5">
        <h3 className="text-xl font-bold">
          🚀 Up Next
        </h3>

        <p className="mt-2 text-gray-700">
          {nextFocus}
        </p>
      </div>
    </div>
  );
}

export default FocusCard;