const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const roadmapSchema = {
  type: "object",

  properties: {
    readinessScore: {
      type: "number",
    },

    weakTopics: {
      type: "array",
      items: {
        type: "string",
      },
    },

    currentFocus: {
      type: "object",

      properties: {
        title: {
          type: "string",
        },

        reason: {
          type: "string",
        },

        estimatedHours: {
          type: "string",
        },

        difficulty: {
          type: "integer",
        },

        topics: {
          type: "array",
          minItems: 4,
          maxItems: 6,
          items: {
            type: "string",
          },
        },

        questions: {
          type: "array",
          minItems: 4,
          maxItems: 6,

          items: {
            type: "object",

            properties: {
              number: {
                type: "integer",
              },

              title: {
                type: "string",
              },

              slug: {
                type: "string",
              },

              difficulty: {
                type: "string",
                enum: ["Easy", "Medium", "Hard"],
              },

              topic: {
                type: "string",
              },

              reason: {
                type: "string",
              },
            },

            required: [
              "number",
              "title",
              "slug",
              "difficulty",
              "topic",
              "reason",
            ],
          },
        },
      },

      required: [
        "title",
        "reason",
        "estimatedHours",
        "difficulty",
        "topics",
        "questions",
      ],
    },

    nextFocus: {
      type: "string",
    },
  },

  required: [
    "readinessScore",
    "weakTopics",
    "currentFocus",
    "nextFocus",
  ],
};

async function generatePlan(stats, recentQuestions, topicCounts, completedModules = []) {
  const prompt = `
You are an expert FAANG Software Engineer, Senior DSA Mentor, and LeetCode Interview Coach.

Your task is to analyze a user's LeetCode profile and recommend the SINGLE best topic they should study next.

=========================
USER DATA
=========================

LeetCode Stats:
${JSON.stringify(stats)}

Recent Solved Questions:
${JSON.stringify(recentQuestions)}

Topic Frequency Analysis:
${JSON.stringify(topicCounts)}

=========================
COMPLETED MODULES
=========================

${JSON.stringify(completedModules)}

=========================
OBJECTIVES
=========================

1. Estimate the user's interview readiness score (0-100).

2. Identify weak DSA topics.

3. Select ONE highest-priority topic to study next.

4. Recommend ONLY real LeetCode questions.

5. Never recommend problems already present in Recent Solved Questions.

6. Never repeat questions.

7. Balance question difficulty according to the user's skill level.

8. Every recommendation should improve interview readiness.

9. Never generate a module that already exists inside Completed Learning Modules.

10. Generate ONLY the next highest priority topic.

11. Avoid recommending questions that were already
recommended in previous completed modules.

12. Continue building the user's learning journey.

=========================
CURRENT FOCUS
=========================

Create ONE learning module.

The learning module must contain:

- title
- reason
- estimatedHours
- difficulty (1-5)
- 4-6 topics
- 4-6 LeetCode questions

Each question must include:

- number
- title
- slug
- difficulty
- topic
- reason

=========================
NEXT FOCUS
=========================

Suggest ONLY the next topic the user should study after completing the current one.

Do NOT generate another module.

=========================
IMPORTANT RULES
=========================

- Recommend ONLY existing LeetCode problems.
- Never invent titles or slugs.
- Never recommend solved questions.
- Return ONLY valid JSON.
- Do NOT include markdown.
- Do NOT wrap the JSON inside \`\`\`.
- Do NOT explain anything.
- The response must be directly parsable using JSON.parse().

=========================
EXPECTED JSON FORMAT
=========================

{
  "readinessScore": 72,

  "weakTopics": [
    "Trees",
    "Graphs",
    "Dynamic Programming"
  ],

  "currentFocus": {
    "title": "Trees",

    "reason": "Trees appear infrequently in the user's solved problems and are heavily tested in technical interviews.",

    "estimatedHours": "5-6 hours",

    "difficulty": 2,

    "topics": [
      "Tree Traversal",
      "DFS",
      "BFS",
      "Binary Search Trees",
      "Lowest Common Ancestor"
    ],

    "questions": [
      {
        "number": 104,
        "title": "Maximum Depth of Binary Tree",
        "slug": "maximum-depth-of-binary-tree",
        "difficulty": "Easy",
        "topic": "Trees",
        "reason": "Learn recursive DFS."
      },
      {
        "number": 94,
        "title": "Binary Tree Inorder Traversal",
        "slug": "binary-tree-inorder-traversal",
        "difficulty": "Easy",
        "topic": "Trees",
        "reason": "Master inorder traversal."
      },
      {
        "number": 98,
        "title": "Validate Binary Search Tree",
        "slug": "validate-binary-search-tree",
        "difficulty": "Medium",
        "topic": "BST",
        "reason": "Practice BST properties."
      },
      {
        "number": 102,
        "title": "Binary Tree Level Order Traversal",
        "slug": "binary-tree-level-order-traversal",
        "difficulty": "Medium",
        "topic": "BFS",
        "reason": "Learn breadth-first traversal."
      }
    ]
  },

  "nextFocus": "Graphs"
}

IMPORTANT

The JSON MUST exactly match this structure.

readinessScore → number

weakTopics → array of strings

currentFocus → object

currentFocus.title → string

currentFocus.reason → string

currentFocus.estimatedHours → string

currentFocus.difficulty → integer (1-5)

currentFocus.topics → array of 4-6 strings

currentFocus.questions → array of 4-6 objects

Each question MUST contain:

number -> integer

title -> string

slug -> string

difficulty -> "Easy" | "Medium" | "Hard"

topic -> string

reason -> string

nextFocus -> string

Do not add any extra fields.

Do not omit any required fields.
`;

  const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",

  contents: prompt,

  config: {
  responseMimeType: "application/json",
  responseSchema: roadmapSchema,
  temperature: 0.2,
  topP: 0.8,
  topK: 20,
},
});
console.log(JSON.stringify(response, null, 2));

const text =
  typeof response.text === "function"
    ? response.text()
    : response.text;

return JSON.parse(text);
}

module.exports = generatePlan;