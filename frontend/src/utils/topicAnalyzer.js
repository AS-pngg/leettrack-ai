export function analyseTopics(questionDetails) {
  const counts = {};

  questionDetails.forEach((question) => {
    question.topicTags.forEach((topic) => {
      counts[topic.name] = (counts[topic.name] || 0) + 1;
    });
  });

  return counts;
}