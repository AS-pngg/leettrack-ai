import useDashboard from "../hooks/useDashboard";
import SearchBar from "../components/SearchBar";
import StatsSection from "../components/StatsSection";
import RecentQuestions from "../components/RecentQuestions";
import TopicAnalysis from "../components/TopicAnalysis";
import AIPlan from "../components/AIPlan";
import InterviewReadiness from "../components/InterviewReadiness";

export default function Dashboard() {
  const dashboard = useDashboard();

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left Section */}
          <div className="lg:col-span-2 space-y-8">

            {/* Header */}
            <div>
              <h1 className="text-5xl font-bold text-slate-800">
                LeetTrack AI
              </h1>

              <p className="text-gray-600 mt-3 text-lg">
                Personalized AI-powered roadmap for mastering LeetCode.
              </p>
            </div>

            {/* Search */}
            <SearchBar
              username={dashboard.username}
              setUsername={dashboard.setUsername}
              handleFetch={dashboard.handleFetch}
              handleAI={dashboard.handleAI}
              loadingProfile={dashboard.loadingProfile}
              loadingAI={dashboard.loadingAI}
              stats={dashboard.stats}
            />

            {/* AI Plan */}
            {dashboard.aiPlan?.currentFocus && (
              <AIPlan
                aiPlan={dashboard.aiPlan}
                progress={dashboard.progress}
                setProgress={dashboard.setProgress}
                syncing={dashboard.loadingProfile}
                onSyncProgress={dashboard.handleSyncProgress}
                onGenerateNextFocus={
                  dashboard.handleGenerateNextFocus
                }
              />
            )}
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6 lg:sticky lg:top-5 h-fit">
            
            {dashboard.stats && (
              <StatsSection
                stats={dashboard.stats}
              />
            )}

            {dashboard.aiPlan && (
              <InterviewReadiness
                readinessScore={dashboard.aiPlan.readinessScore}
                weakTopics={dashboard.aiPlan.weakTopics}
              />
            )}

            {dashboard.recentQuestions.length > 0 && (
              <RecentQuestions
                recentQuestions={
                  dashboard.recentQuestions
                }
              />
            )}

            {Object.keys(dashboard.topicCounts).length >
              0 && (
              <TopicAnalysis
                topicCounts={
                  dashboard.topicCounts
                }
              />
            )}

          </div>

        </div>
      </div>
    </div>
  );
}