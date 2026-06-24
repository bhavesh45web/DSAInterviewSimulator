import { Router } from "express";
import Groq from "groq-sdk";
export const requestRouter = Router();
let api_key = process.env.api_key;
const client = new Groq({
    apiKey: api_key,
});
requestRouter.post("/sendAPIrequest", async (req, res) => {
    try {
        const topics = req.body.topics;
        const diff_level = req.body.diff_level;
        if (!topics || topics.length == 0) {
            return res.status(400).json({ error: "Query text is required" });
        }
        const systemPrompt = "Your role is to generate 1 DSA problem combining given topics and it should be a object containing only key value pairs of Problem_statement,Return_type, Constraints, 2 Examples and a function which will be returned after submitting the solution only";
        const userprompt = `Topics are : ${topics.join(", ")} and difficulty level is ${diff_level}`;
        const response = await client.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [{ role: "system", content: systemPrompt }, { role: "user", content: userprompt }
            ],
        });
        const reply = response.choices[0]?.message?.content ?? "No response";
        console.log(reply);
        res.status(200).json({ succeed: true, data: reply });
    }
    catch (error) {
        console.error("Groq API Error:", error);
        res.status(500).json({ error: "Failed to fetch AI response" });
    }
});
//# sourceMappingURL=request.js.map