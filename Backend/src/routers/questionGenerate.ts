import { Router } from "express";
import type { Request, Response } from "express";
import Groq from "groq-sdk";
import { prisma } from "../prisma.config";

export const requestRouter = Router();

let api_key = process.env.api_key;

const client = new Groq({
  apiKey: api_key,
});

requestRouter.post("/sendAPIrequest", async (req: Request, res: Response) => {
  try {
    const topics = req.body.topics as string[];
    const language = req.body.language;
    const diff_level = req.body.diff_level as string;

    const userId = req.params.userId || "";

    //query database for if problem exists for given diff and topics for this user

    const problem_exist = await prisma.problem.findFirst({
      where : {difficulty: diff_level, topics: topics,
        submissions: {
          none: { userId: Number(userId) },
        }
      },
    });

    if(problem_exist) {
      return res.status(200).json({succeed: true, data: problem_exist});
    }
    const systemPrompt = `Your role is to generate 1 DSA problem combining given topics and it should be a object containing only key value pairs of Problem title, Problem_statement,Return_type, Constraints, 2 Examples and a function in ${language} coded format containing parameters which we will return as the solution`
    const userprompt = `Topics are : ${topics.join(", ")} and difficulty level is ${diff_level}`;
    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "system", content: systemPrompt },{role : "user", content : userprompt}
      ],
    });

    const reply = response.choices[0]?.message?.content ?? "No response";

    const parsed_reply = JSON.parse(reply);

    await prisma.problem.create({
      data : {
        title : parsed_reply.title,
        statement : parsed_reply.Problem_statement,
        difficulty : diff_level,
        topics : topics,
      }
    })
    
    res.status(200).json({ succeed: true, data: parsed_reply });

  } catch (error) {
    console.error("Groq API Error:", error);
    res.status(500).json({ error: "Failed to fetch AI response" });
  }
});