import {Router} from "express";
import type { Request, Response } from "express";
import Groq from "groq-sdk";

export const getSolutionRouter = Router();

let api_key = process.env.api_key;

const client = new Groq({
  apiKey: api_key,
});

getSolutionRouter.post("/", async (req: Request, res: Response) => {
    const {Problem_statement, Return_type, Constraints, Examples} = req.body.problem_info;

    const language = req.body.language;

    const systemPrompt = "Your role is to generate a coded solution of a given problem with very brief explaination with comments between and reply should be a string" ;
    const user_prompt = `Generate a coded solution in ${language} language problem statement is ${Problem_statement} with constraints ${Constraints}, return type is ${Return_type} with Examples ${Examples}`
    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "system", content: systemPrompt },{role : "user", content : user_prompt}
      ],
    });

    const reply = response.choices[0]?.message?.content ?? "No response";
    console.log(reply);
    
    res.status(200).json({ succeed: true, solution : reply });


});