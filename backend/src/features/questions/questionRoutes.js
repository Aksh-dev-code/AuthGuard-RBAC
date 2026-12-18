import express from 'express';
import { authMiddleware } from "../../shared/middleware/authMiddleware";
import { checkPermission } from "../../shared/middleware/checkPermission";
import { resolveQuestionScope } from "../questions/questionScope";
import c from "../questions/questionController";
const router = express.Router();

router.get("/", authMiddleware, resolveQuestionScope, c.listQuestions);
router.get("/:id", authMiddleware, resolveQuestionScope, c.getQuestion);

// Writes need the permission AND (inside the controller) a subject assigned to the teacher.
router.post("/", authMiddleware, checkPermission("questions", "CREATE"), resolveQuestionScope, c.createQuestion);
router.put("/:id", authMiddleware, checkPermission("questions", "UPDATE"), resolveQuestionScope, c.updateQuestion);
router.delete("/:id", authMiddleware, checkPermission("questions", "DELETE"), resolveQuestionScope, c.deleteQuestion);

export default router;