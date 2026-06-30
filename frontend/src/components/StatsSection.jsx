import StatsCard from "./StatsCard";
import { getStats } from "../utils/statsHelper";

function StatsSection({ stats }) {
  const { all, easy, medium, hard } = getStats(stats);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
        <StatsCard title="Total" value={all} />
        <StatsCard title="Easy" value={easy} />
        <StatsCard title="Medium" value={medium} />
        <StatsCard title="Hard" value={hard} />
      </div>
    </>
  );
}

export default StatsSection;