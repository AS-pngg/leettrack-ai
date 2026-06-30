function SearchBar({
  username,
  setUsername,
  handleFetch,
  handleAI,
  loadingAI,
  stats,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-slate-800">
        Analyze Your LeetCode Profile
      </h2>

      <p className="text-gray-500 mt-2">
        Enter your LeetCode username to generate an AI-powered personalized roadmap.
      </p>

      <div className="flex flex-col md:flex-row gap-4 mt-6">
        <input
          type="text"
          placeholder="Enter LeetCode Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={() => handleFetch(username)}
          className="px-6 py-3 rounded-lg bg-slate-800 text-white hover:bg-slate-900 transition"
        >
          Analyze
        </button>

        <button
          disabled={!stats || loadingAI}
          onClick={handleAI}
          className="px-6 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
        >
          {loadingAI ? "Generating..." : "Generate AI Plan"}
        </button>
      </div>
    </div>
  );
}

export default SearchBar;