
import express from 'express';

import { authMiddleware } from "../../shared/middleware/authMiddleware.js";

import {
    loginController,
    registerController,
    getMe,
    updateMe
} from "../auth/authController.js";

const router = express.Router();

router.post("/login", loginController);

router.post("/register", registerController);

router.get("/me", authMiddleware, getMe); // get logged in user data

router.put("/me", authMiddleware, updateMe); // update logged in user data

export default router;
