import { Router } from "express";
import { submit } from "../controllers/submissionController";
import { requireAuth } from "../middleware/auth";
const router = Router();
router.post("/submit", requireAuth, submit);

export default router;