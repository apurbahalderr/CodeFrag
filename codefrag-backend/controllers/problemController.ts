import { Request, Response } from "express";
import Problem from "../models/Problem";
export const getProblems = async (req: Request, res: Response) => {
  try {
    const problems = await Problem.find().select("title difficulty _id");
    res.status(200).json(problems);
  } catch (error) {
    res.status(500).json({ message: "Error fetching problems" });
  }
};
export const getProblemById = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    if (!String(id).match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: "Invalid problem ID" });
    }
    const problem = await Problem.findById(id).select("-testCases");
    if(!problem){
      return res.status(404).json({ message: "Problem not found" });
    }
    res.status(200).json(problem);
  } catch (error) {
    res.status(500).json({ message: "Error fetching problem" });
  }
};
