import { useState, useEffect } from "react";

import { fetchLeetCodeData } from "../services/leetcode";
import { fetchQuestion } from "../services/question";
import { generateAIPlan } from "../services/ai";

import { analyseTopics } from "../utils/topicAnalyzer";

import {
  saveRecommendations,
  clearProgress,
  saveSession,
  getSession,
} from "../utils/storage";

import { detectSolvedQuestions } from "../utils/questionDetector";
import { syncSolvedQuestions } from "../utils/syncSolvedQuestions";

export default function useDashboard() {
  const session = getSession();

  // ==========================
  // State
  // ==========================

  const [username, setUsername] = useState(
    session?.username || ""
  );

  const [stats, setStats] = useState(
    session?.stats || null
  );

  const [recentQuestions, setRecentQuestions] =
    useState(session?.recentQuestions || []);

  const [topicCounts, setTopicCounts] =
    useState(session?.topicCounts || {});

  const [aiPlan, setAiPlan] = useState(
    session?.aiPlan || null
  );

  const [progress, setProgress] = useState(
    session?.progress ||
      JSON.parse(localStorage.getItem("focusProgress")) ||
      {}
  );

  const [loadingProfile, setLoadingProfile] =
    useState(false);

  const [loadingAI, setLoadingAI] =
    useState(false);

  // ==========================
  // Persist Progress
  // ==========================

  useEffect(() => {
    localStorage.setItem(
      "focusProgress",
      JSON.stringify(progress)
    );
  }, [progress]);

  // ==========================
  // Load Profile
  // ==========================

  const loadProfile = async (user) => {
    const data = await fetchLeetCodeData(user);

    const solved =
      data.data.matchedUser.submitStats
        .acSubmissionNum;

    const recent =
      data.data.recentAcSubmissionList ?? [];

    detectSolvedQuestions(recent);

    const details = await Promise.all(
      recent.map((question) =>
        fetchQuestion(question.titleSlug)
      )
    );

    const counts = analyseTopics(details);

    setStats(solved);
    setRecentQuestions(recent);
    setTopicCounts(counts);

    return {
      solved,
      recent,
      counts,
    };
  };

  // ==========================
  // Fetch Profile
  // ==========================

  const handleFetch = async () => {
    if (!username.trim()) {
      alert("Enter a username.");
      return;
    }

    try {
      setLoadingProfile(true);

      const profile = await loadProfile(username);

      if (aiPlan?.currentFocus) {
        const updated = syncSolvedQuestions(
          aiPlan.currentFocus,
          profile.recent
        );

        if (updated) {
          const saved =
            JSON.parse(
              localStorage.getItem(
                "focusProgress"
              )
            ) || {};

          setProgress(saved);

          setAiPlan((prev) => ({
            ...prev,
          }));
        }
      }
    } catch (err) {
      console.error(err);
      alert("Unable to fetch profile.");
    } finally {
      setLoadingProfile(false);
    }
  };

  // ==========================
  // Generate First Roadmap
  // ==========================

  const handleAI = async () => {
    try {
      setLoadingAI(true);

      const profile = await loadProfile(username);

      const roadmap =
        await generateAIPlan(
          profile.solved,
          profile.recent,
          profile.counts
        );

      if (!roadmap?.currentFocus) {
        throw new Error(
          "Invalid AI response."
        );
      }

      saveRecommendations(
        roadmap.currentFocus.questions
      );

      clearProgress();
      setProgress({});

      setAiPlan(roadmap);
    } catch (err) {
      console.error(err);
      alert("Failed to generate roadmap.");
    } finally {
      setLoadingAI(false);
    }
  };

  // ==========================
  // Sync Progress
  // ==========================

  const handleSyncProgress = async () => {
    try {
      setLoadingProfile(true);

      const profile = await loadProfile(username);

      if (!aiPlan?.currentFocus) return;

      const updated = syncSolvedQuestions(
        aiPlan.currentFocus,
        profile.recent
      );

      if (updated) {
        const saved =
          JSON.parse(
            localStorage.getItem(
              "focusProgress"
            )
          ) || {};

        setProgress(saved);

        setAiPlan((prev) => ({
          ...prev,
        }));
      }
    } catch (err) {
      console.error(err);
      alert("Unable to sync progress.");
    } finally {
      setLoadingProfile(false);
    }
  };

  // ==========================
  // Generate Next Focus
  // ==========================

  const handleGenerateNextFocus =
    async () => {
      try {
        setLoadingAI(true);

        const profile =
          await loadProfile(username);

        const roadmap =
          await generateAIPlan(
            profile.solved,
            profile.recent,
            profile.counts
          );

        if (!roadmap?.currentFocus) {
          throw new Error(
            "Invalid AI response."
          );
        }

        saveRecommendations(
          roadmap.currentFocus.questions
        );

        clearProgress();
        setProgress({});

        setAiPlan(roadmap);
      } catch (err) {
        console.error(err);
        alert(
          "Failed to generate next focus."
        );
      } finally {
        setLoadingAI(false);
      }
    };

  // ==========================
  // Auto Save Session
  // ==========================

  useEffect(() => {
    saveSession({
      username,
      stats,
      recentQuestions,
      topicCounts,
      aiPlan,
      progress,
    });
  }, [
    username,
    stats,
    recentQuestions,
    topicCounts,
    aiPlan,
    progress,
  ]);

  // ==========================
  // Auto Sync Every 5 Minutes
  // ==========================

  useEffect(() => {
    if (!username || !aiPlan) return;

    const interval = setInterval(() => {
      handleSyncProgress();
    }, 5 * 60 * 1000);

    return () =>
      clearInterval(interval);
  }, [username, aiPlan]);

  // ==========================
  // Hook API
  // ==========================

  return {
    username,
    setUsername,

    stats,
    recentQuestions,
    topicCounts,
    aiPlan,

    progress,
    setProgress,

    loadingAI,
    loadingProfile,

    handleFetch,
    handleAI,
    handleSyncProgress,
    handleGenerateNextFocus,
  };
}