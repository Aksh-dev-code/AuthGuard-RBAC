// Assign role to user and permission to role
import express from "express";
import { authMiddleware } from "../../shared/middleware/authMiddleware.js";
import { checkPermission } from "../../shared/middleware/checkPermission.js";
import {
    assignRoleToUser,
    removeRoleFromUser,
    assignPermissionToRole,
    removePermissionFromRole,
} from '../rbac/assignController.js';

const router = express.Router();

// assign / remove role to/from user
router.post('/user-role', authMiddleware, checkPermission('users', 'UPDATE'), assignRoleToUser);
router.delete('/user-role', authMiddleware, checkPermission('users', 'UPDATE'), removeRoleFromUser);

// assign / remove permission to/from role
router.post('/role-permission', authMiddleware, checkPermission('roles', 'UPDATE'), assignPermissionToRole);
router.delete('/role-permission', authMiddleware, checkPermission('roles', 'UPDATE'), removePermissionFromRole);

export default router;
