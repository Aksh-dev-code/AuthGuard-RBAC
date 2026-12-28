import 'dotenv/config';
import { fileURLToPath } from 'node:url';


import express from 'express';
import cors from 'cors';

import { authRoute } from "./src/features/auth/index.js";
import {roleRoutes} from "./src/features/rbac/index.js";
import {permissionRoutes} from "./src/features/rbac/index.js";
import {assignRoutes} from "./src/features/rbac/index.js";

import { usersRoutes } from "./src/features/users/index.js";

import {attendanceRoutes} from "./src/features/attendance/index.js";

import {classRoutes } from "./src/features/classes/index.js";

import {enrollmentRoutes} from "./src/features/classes/index.js";

import { subjectsRoutes } from "./src/features/subjects/index.js"

import {questionRoutes} from "./src/features/questions/index.js";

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

app.use("/api/auth", authRoute);
app.use("/api/roles", roleRoutes);
app.use("/api/permission", permissionRoutes);
app.use("/api/assign", assignRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/enrollments", enrollmentRoutes);
app.use("/api/subjects", subjectsRoutes);
app.use("/api/questions", questionRoutes);

const PORT = process.env.PORT || 5000;


if (process.argv[1] === fileURLToPath(import.meta.url)) {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}

export default app;
