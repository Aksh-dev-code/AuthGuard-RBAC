import express from 'express';
import {authMiddleware} from '../../shared/middleware/authMiddleware.js';
import { checkAnyPermission } from '../../shared/middleware/checkPermission.js';
import {
    createPermissionController,
    getPermissionController,
    getPermissionByIdController,
    updatePermissionController,
    deletePermissionController,
} from '../rbac/permissionController.js'

const router = express.Router();

router.post('/', authMiddleware, checkPermission('permissions', 'CREATE'), createPermissionController);
router.get('/', authMiddleware, checkPermission('permissions', 'READ'), getPermissionController);
router.get('/:id', authMiddleware, checkPermission('permissions', 'READ'), getPermissionByIdController);
router.put('/:id', authMiddleware, checkPermission('permissions', 'UPDATE'), updatePermissionController);
router.delete('/:id', authMiddleware, checkPermission('permissions', 'DELETE'), deletePermissionController);

export default router;