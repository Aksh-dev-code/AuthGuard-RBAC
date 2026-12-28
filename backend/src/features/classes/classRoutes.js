import express from 'express';
import { authMiddleware } from '../../shared/middleware/authMiddleware.js';
import { checkAnyPermission,checkPermission } from '../../shared/middleware/checkPermission.js';
import * as c from '../classes/classController.js';

const router = express.Router();
const read = checkAnyPermission("classes:READ", "classes:READ_ASSIGNED", "classes:READ_OWN");

router.get("/", authMiddleware, read, c.listClasses);
router.get("/:id", authMiddleware, read, c.getClass);
router.get("/:id/students", authMiddleware, read, c.getClassStudents);
router.post("/", authMiddleware, checkPermission("classes", "CREATE"), c.createClass);
router.put("/:id", authMiddleware, checkPermission("classes", "UPDATE"), c.updateClass);
router.delete("/:id", authMiddleware, checkPermission("classes", "DELETE"), c.deleteClass);

export default router;