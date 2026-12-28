import express from 'express';
import { authMiddleware } from '../../shared/middleware/authMiddleware.js';
import { checkPermission } from '../../shared/middleware/checkPermission.js';
import * as c from '../subjects/subjectController.js';

const router = express.Router();

router.get("/", authMiddleware, c.listSubjects); // scope + 403 are decided inside
router.post("/", authMiddleware, checkPermission("subjects", "CREATE"), c.createSubject);
router.put("/:id", authMiddleware, checkPermission("subjects", "UPDATE"), c.updateSubject);
router.delete("/:id", authMiddleware, checkPermission("subjects", "DELETE"), c.deleteSubject);
router.post("/:id/teachers", authMiddleware, checkPermission("subjects", "UPDATE"), c.assignTeacher);
router.delete("/:id/teachers/:teacherId", authMiddleware, checkPermission("subjects", "UPDATE"), c.unassignTeacher);

export default router;