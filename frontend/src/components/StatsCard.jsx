function StatsCard({ title, value }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition">
      <p className="text-sm text text-center text-gray-500 font-medium">
        {title}
      </p>

      <p className="text-3xl font-bold text-center text-slate-800 mt-1">
        {value}
      </p>
    </div>
  );
}

export default StatsCard;