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

const router = express.Router();


// Registration and login
router.post("/register", registerStudent);
router.post("/login", loginStudent);
router.post("/logout", logoutStudent);


// User profile
router.get("/profile", authMiddleware, getProfile);


// Furniture CRUD
router.get("/", getStudents);

router.post(
    "/",
    upload.single("image"),
    validateSchema,
    addStudents
);

router.get("/:id", getStudentById);

router.put(
    "/:id",
    upload.single("image"),
    updateStudent
);

router.delete("/:id", deleteStudent);


export default router;