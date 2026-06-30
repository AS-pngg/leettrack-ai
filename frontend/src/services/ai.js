import axios from "axios";
import { getCompletedModules } from "../utils/storage";

export const generateAIPlan = async (
  stats,
  recentQuestions,
  topicCounts
) => {
  const completedModules = getCompletedModules();

  const response = await axios.post(
    "http://localhost:5000/ai-plan",
    {
      stats,
      recentQuestions,
      topicCounts,
      completedModules,
    }
  );

  return response.data;
};