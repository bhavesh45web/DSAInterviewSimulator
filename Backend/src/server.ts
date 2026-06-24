import express from "express";
import cors from "cors";

import 'dotenv/config';
const app = express();

import { authRouter } from "./routers/auth.js";

import { requestRouter } from "./routers/questionGenerate.js";
import { submitionRouter } from "./routers/codeEvaluation.js";
import { getSolutionRouter } from "./routers/generateSolution.js";
import { createTestRouter } from "./routers/generatetest.js";

app.use(cors());

app.use(express.json());

app.use("/auth", authRouter);
app.use("/user", requestRouter);
app.use("/user", submitionRouter);
app.use("/generatesolution", getSolutionRouter);
app.use("/generateTest", createTestRouter)

app.listen(3000);