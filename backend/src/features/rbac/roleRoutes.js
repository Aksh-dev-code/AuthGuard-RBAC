import express from "express";

import{ authMiddleware } from "../../shared/middleware/authMiddleware.js";
import { checkPermission } from "../../shared/middleware/checkPermission.js";

import {
    roleCreateController,
    roleGetController,
    roleGetByIdController,
    updateRoleController,
    roleDeleteController,
} from "../rbac/roleControllers.js";

import { defaults } from "pg";

const router = express.Router();

// Create role
router.post("/", authMiddleware, checkPermission("roles", "CREATE"), roleCreateController);

// Get all roles
router.get("/", authMiddleware, checkPermission("roles", "READ"), roleGetController);

// Get role by id
router.get("/:id", authMiddleware, checkPermission("roles", "READ"), roleGetByIdController);

// Update role
router.put("/:id", authMiddleware, checkPermission("roles", "UPDATE"), updateRoleController);

// Delete role
router.delete("/:id", authMiddleware, checkPermission("roles", "DELETE"), roleDeleteController);

export default router;