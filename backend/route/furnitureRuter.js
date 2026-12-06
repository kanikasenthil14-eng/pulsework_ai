
import express from "express";

import {
    getStudents,
    addStudents,
    getStudentById,
    updateStudent,
    deleteStudent,
    registerStudent,
    loginStudent,
    logoutStudent,
    getProfile
} from "../controller/furitureController.js";

import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// Registration and login
router.post("/register", registerStudent);
router.post("/login", loginStudent);

// Logout
router.post("/logout", authMiddleware, logoutStudent);

// User profile
router.get("/profile", authMiddleware, getProfile);

// Anyone can view furniture
router.get("/", getStudents);
router.get("/:id", getStudentById);

// Admin only - Add furniture
router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    upload.single("image"),
    validateSchema,
    addStudents
);

// Admin only - Update furniture
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    upload.single("image"),
    updateStudent
);

// Admin only - Delete furniture
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    deleteStudent
);

export default router;
