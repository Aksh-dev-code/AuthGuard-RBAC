import express from 'express';
import { authMiddleware } from '../../shared/middleware/authMiddleware.js';
import { checkPermission } from '../../shared/middleware/checkPermission.js';
import * as c from '../classes/enrollmentController.js';
const router = express.Router();

router.get("/", authMiddleware, checkPermission("enrollment", "READ"), c.listEnrollments);
router.post("/", authMiddleware, checkPermission("enrollment", "CREATE"), c.enroll);
router.put("/:studentId", authMiddleware, checkPermission("enrollment", "UPDATE"), c.moveStudent);
router.delete("/:studentId", authMiddleware, checkPermission("enrollment", "DELETE"), c.unenroll);

export default router;