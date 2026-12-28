import express from 'express';
import { authMiddleware } from "../../shared/middleware/authMiddleware.js";
import { checkPermission } from "../../shared/middleware/checkPermission.js";
import { resolveQuestionScope } from "../questions/questionScope.js";
import * as c from "../questions/questionController.js";
const router = express.Router();

router.get("/", authMiddleware, resolveQuestionScope, c.listQuestions);
router.get("/:id", authMiddleware, resolveQuestionScope, c.getQuestion);

// Writes need the permission AND (inside the controller) a subject assigned to the teacher.
router.post("/", authMiddleware, checkPermission("questions", "CREATE"), resolveQuestionScope, c.createQuestion);
router.put("/:id", authMiddleware, checkPermission("questions", "UPDATE"), resolveQuestionScope, c.updateQuestion);
router.delete("/:id", authMiddleware, checkPermission("questions", "DELETE"), resolveQuestionScope, c.deleteQuestion);

export default router;