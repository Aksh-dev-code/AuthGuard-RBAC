import "dotenv/config";

import express from "express";
import cors from "cors";

import { authRoutes } from "./features/auth/index.js";

import {
    roleRoutes,
    permissionRoutes,
    assignRoutes
} from "./features/rbac/index.js";

import { questionRoutes } from "./features/questions/index.js";

import userRoutes from "./features/users/index.js";
import attendanceRoutes from "./features/attendance/index.js";

import classRoutes, {
    enrollmentRoutes
} from "./features/classes/index.js";

import subjectRoutes from "./features/subjects/index.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.json({
        message: "Backend server is running"
    });
});

app.get("/api", (req, res) => {
    res.json({
        message: "AuthGuard RBAC API"
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/roles", roleRoutes);
app.use("/api/permission", permissionRoutes);
app.use("/api/assign", assignRoutes);
app.use("/api/users", userRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/questions", questionRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;
