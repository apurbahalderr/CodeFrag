import { Request, Response } from "express";
import { SubmitSchema } from "../schemas/submissionSchemas";
import Problem from "../models/Problem";
import Submission from "../models/Submission";
import { evaluateSubmission, TestResult } from "../judge/evaluateSubmission";

export const submit = async (req: Request, res: Response) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const result = SubmitSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        message: "Invalid input",
        errors: result.error.issues,
      });
    }

    const { code, language, problemId } = result.data;

    const problem = await Problem.findById(problemId);
    if (!problem) {
      return res.status(404).json({ message: "Problem not found" });
    }
    const testResults: TestResult[] = await evaluateSubmission(
      code,
      language,
      problem.testCases,
    );

    const allPassed = testResults.every((test) => test.passed);

    await Submission.create({
      user: req.userId,
      language,
      code,
      passed: allPassed,
      testCasesPassed: testResults.filter((test) => test.passed).length,
      totalTestCases: testResults.length,
    });
    return res.status(200).json({
      passed: allPassed,
      testCasesPassed: testResults.filter((test) => test.passed).length,
      totalTestCases: testResults.length,
      testResults: testResults,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
