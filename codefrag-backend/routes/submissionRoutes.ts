import { Router } from "express";
import { submit } from "../controllers/submissionController";

const router = Router();
router.post("/submit", submit);

export default router;