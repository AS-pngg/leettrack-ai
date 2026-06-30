import axios from "axios";

export const fetchQuestion = async (titleSlug) => {
  const response = await axios.get(
    `http://localhost:5000/question/${titleSlug}`
  );

  return response.data;
};