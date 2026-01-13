import Groq from "groq-sdk";
import { ENV } from "../config/env.js";

const groq = new Groq({
  apiKey: ENV.GROQ_API_KEY,
});

export const generateSummary = async (prompt) => {
  const completion = await groq.chat.completions.create({
    model: "llama3-70b-8192", // or llama3-8b-8192
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  return completion.choices[0].message.content;
};
