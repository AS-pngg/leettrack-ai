import FocusCard from "./FocusCard";

function AIPlan({
  aiPlan,
  progress,
  setProgress,
  onGenerateNextFocus,
  onSyncProgress,
  syncing,
}) {
  if (!aiPlan) return null;

  return (
    <FocusCard
      currentFocus={aiPlan.currentFocus}
      nextFocus={aiPlan.nextFocus}
      progress={progress}
      setProgress={setProgress}
      onGenerateNextFocus={onGenerateNextFocus}
      onSyncProgress={onSyncProgress}
      syncing={syncing}
    />
  );
}

export default AIPlan;