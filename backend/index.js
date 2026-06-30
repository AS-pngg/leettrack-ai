console.log("Index file loaded");

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const axios = require("axios");

const generatePlan = require("./services/gemini");

const app = express();

app.use(express.json());
app.use(cors());

/* ------------------ LeetCode Profile ------------------ */

app.get("/leetcode/:username", async (req, res) => {
  try {
    const username = req.params.username;

    const query = {
      query: `
      query getUserProfile($username: String!) {
        matchedUser(username: $username) {
          submitStats {
            acSubmissionNum {
              difficulty
              count
            }
          }

          submissionCalendar
        }

        recentAcSubmissionList(username: $username) {
          id
          title
          titleSlug
          timestamp
        }
      }
      `,
      variables: {
        username,
      },
    };

    const response = await axios.post(
      "https://leetcode.com/graphql",
      query
    );

    res.json(response.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Failed to fetch data",
    });
  }
});

/* ------------------ Question Details ------------------ */

app.get("/question/:titleSlug", async (req, res) => {
  try {
    const { titleSlug } = req.params;

    const query = {
      query: `
      query questionData($titleSlug: String!) {
        question(titleSlug: $titleSlug) {
          questionFrontendId
          title
          difficulty

          topicTags {
            name
          }
        }
      }
      `,
      variables: {
        titleSlug,
      },
    };

    const response = await axios.post(
      "https://leetcode.com/graphql",
      query
    );

    res.json(response.data.data.question);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to fetch question details",
    });
  }
});

/* ------------------ AI Test ------------------ */

app.get("/test-ai", async (req, res) => {
  try {
    const result = await generatePlan({
      easy: 50,
      medium: 20,
      hard: 5,
    });

    res.send(result);
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
});

/* ------------------ AI Plan ------------------ */

app.post("/ai-plan", async (req, res) => {
  try {
    const { stats, recentQuestions, topicCounts, completedModules, } = req.body;

    const result = await generatePlan(
      stats,
      recentQuestions,
      topicCounts,
      completedModules
    );

    console.log("Sending AI Result:");
    console.log(result);

    res.json(result);

  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: err.message,
    });
  }
});
/* ------------------ Home ------------------ */

app.get("/", (req, res) => {
  res.send("Backend is running");
});

console.log("About to start server");

app.listen(5000, () => {
  console.log("Server running on port 5000");
});