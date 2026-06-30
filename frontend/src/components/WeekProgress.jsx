function WeekProgress({ completed, total }) {
  const percentage =
    total === 0
      ? 0
      : Math.round((completed / total) * 100);

  return (
    <div className="mt-6">
      <div className="flex justify-between text-sm mb-2">
        <span className="font-medium">
          Progress
        </span>

        <span className="font-bold">
          {completed}/{total} ({percentage}%)
        </span>
      </div>

      <div className="w-full h-3 rounded-full bg-gray-200 overflow-hidden">
        <div
          className="h-full bg-green-500 transition-all duration-500"
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>
    </div>
  );
}

export default WeekProgress;