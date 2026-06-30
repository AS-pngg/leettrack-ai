import { useState } from "react";

function RecentQuestions({ recentQuestions = [] }) {
  const [showAll, setShowAll] = useState(false);

  const displayedQuestions = showAll
    ? recentQuestions
    : recentQuestions.slice(0, 5);

  return (
    <div className="mt-10 bg-white p-6 rounded-xl shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">
          📜 Solved Questions
        </h2>

        {recentQuestions.length > 5 && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition"
          >
            {showAll ? "Show Less" : "View All"}
          </button>
        )}
      </div>

      {displayedQuestions.length === 0 ? (
        <p className="text-gray-500">
          No recently solved questions.
        </p>
      ) : (
        <ul className="space-y-2">
          {displayedQuestions.map((question) => (
            <li
              key={question.id}
              className="flex items-center gap-2 border-b pb-2 last:border-b-0"
            >
              <span className="text-green-600 font-bold">
                ✓
              </span>

              <span className="text-gray-700">
                {question.title}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default RecentQuestions;