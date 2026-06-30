function InterviewReadiness({
  readinessScore,
  weakTopics = [],
}) {
  const displayedTopics = weakTopics.slice(0, 2);

  return (
    <div className="bg-white rounded-xl shadow-lg p-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold">
          🎯 Interview Readiness
        </h2>

        <span className="text-2xl font-bold text-indigo-600">
          {readinessScore ?? 0}%
        </span>
      </div>

      <div className="w-full h-1.5 bg-gray-200 rounded-full mt-3 overflow-hidden">
        <div
          className="h-full bg-indigo-600 rounded-full transition-all duration-500"
          style={{
            width: `${readinessScore ?? 0}%`,
          }}
        />
      </div>

      {displayedTopics.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
            Focus Areas
          </p>

          <ul className="mt-2 space-y-1 text-sm text-gray-700">
            {displayedTopics.map((topic) => (
              <li
                key={topic}
                className="flex items-center gap-2"
              >
                <span className="text-red-500">•</span>
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default InterviewReadiness;