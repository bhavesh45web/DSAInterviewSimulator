import { Router } from "express";
export const createTestRouter = Router();
import Groq from "groq-sdk";
let api_key = process.env.api_key;
const client = new Groq({
    apiKey: api_key,
});
createTestRouter.post("", async (req, res) => {
    const topics = req.body.topics;
    const diff_level = req.body.diff_level;
    const system_prompt = `You are an expert DSA test creator. Generate a DSA test of 5 questions of given topics and difficulty level`;
    const user_prompt = `The topics are ${topics.join(", ")}, and difficulty level is ${diff_level}. please reply in form of an object containing only problem statements of each question`;
    const response = await client.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "system", content: system_prompt },
            { role: "user", content: user_prompt }
        ],
    });
    const reply = response.choices[0]?.message?.content ?? "No response";
    console.log(reply);
    return res.status(200).json({ succeed: true, evaluation: reply });
});
//# sourceMappingURL=generatetest.js.map