import axios from "axios";

export const fetchLeetCodeData = async (username) => {
  const response = await axios.get(
    `http://localhost:5000/leetcode/${username}`
  );

  return response.data;
};