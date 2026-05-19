import type { Request, Response } from "express";

import { Router } from "express";
export const submitionRouter = Router();


import Groq from "groq-sdk";

let api_key = process.env.api_key;

const client = new Groq({
  apiKey: api_key,
});


submitionRouter.post("/submitcode", async (req: Request, res: Response) => {
    const { code, language, problem } = req.body;

  // const system_prompt = `You are an expert DSA code reviewer.Evaluate the coded solution for given problem statement, constraints, return type`;
    const system_prompt = `You are an expert DSA code reviewer.Evaluate the coded solution for given problem statement`;
    const user_prompt = `The problem is ${problem}, coded solution is ${code} and language is ${language} and give a very brief evaluation focused on problem statement only.Reply should be in form of string as answer`;

    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "system", content: system_prompt },
        {role : "user", content : user_prompt}
      ],
    });

    const reply = response.choices[0]?.message?.content ?? "No response";

    console.log(reply);

   return res.status(200).json({succeed : true, evaluation : reply});
})

