import { useState } from "react";

function TopicAnalysis({ topicCounts }) {
  const [showAll, setShowAll] = useState(false);

  const sortedTopics = Object.entries(topicCounts).sort(
    (a, b) => b[1] - a[1]
  );

  const displayedTopics = showAll
    ? sortedTopics
    : sortedTopics.slice(0, 5);

  const maxCount =
    sortedTopics.length > 0 ? sortedTopics[0][1] : 1;

  return (
    <div className="mt-10 bg-white rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-2xl font-bold">
          📈 Topic Analysis
        </h2>

        {sortedTopics.length > 5 && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
          >
            {showAll ? "Show Less" : "View All"}
          </button>
        )}
      </div>

      {displayedTopics.length === 0 ? (
        <p className="text-gray-500">
          No topic data available.
        </p>
      ) : (
        <div className="space-y-4">
          {displayedTopics.map(([topic, count]) => {
            const percentage =
              (count / maxCount) * 100;

            return (
              <div key={topic}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium">
                    {topic}
                  </span>

                  <span className="font-bold text-indigo-600">
                    {count}
                  </span>
                </div>

                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                    style={{
                      width: `${percentage}%`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default TopicAnalysis;