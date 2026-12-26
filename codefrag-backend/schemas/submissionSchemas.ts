import { z } from "zod";
export const SubmitSchema = z.object({
  code: z.string().min(1),
  language: z.enum(["cpp", "java"]),
  problemId: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid problem ID"),
});
