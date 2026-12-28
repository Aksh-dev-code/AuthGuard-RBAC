import express from 'express';
import { authMiddleware } from '../../shared/middleware/authMiddleware.js';
import { checkPermission } from '../../shared/middleware/checkPermission.js';
import {
    getUsersController,
    getUserByIdController,
    updateUserController,
    deleteUserController,
} from '../users/userController.js';

const router = express.Router();

router.get('/', authMiddleware, checkPermission('users', 'READ'), getUsersController);
router.get('/:id', authMiddleware, checkPermission('users', 'READ'), getUserByIdController);
router.put('/:id', authMiddleware, checkPermission('users', 'UPDATE'), updateUserController);
router.delete('/:id', authMiddleware, checkPermission('users', 'DELETE'), deleteUserController);

export default router;