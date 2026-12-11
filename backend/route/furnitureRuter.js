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
    getProfile,
    getMyFurniture,
    searchFurniture,
    getSellerInfo,
    updateAvailability
} from "../controller/furitureController.js";

import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import optionalAuth from "../middleware/optionalAuth.js";

const router = express.Router();


// ─── AUTH ROUTES ──────────────────────────────────────────────────────────────
router.post("/register", registerStudent);
router.post("/login", loginStudent);
router.post("/logout", authMiddleware, logoutStudent);
router.get("/profile", authMiddleware, getProfile);


// ─── SEARCH & FILTER (public, but excludes caller's own listings when logged in) ──
router.get("/search", optionalAuth, searchFurniture);


// ─── ADMIN: MY FURNITURE ──────────────────────────────────────────────────────
router.get("/my-furniture", authMiddleware, roleMiddleware("admin"), getMyFurniture);


// ─── SELLER INFO (authenticated users only) ───────────────────────────────────
router.get("/:id/seller", authMiddleware, getSellerInfo);


// ─── AVAILABILITY TOGGLE (admin, owner only) ──────────────────────────────────
router.patch(
    "/:id/availability",
    authMiddleware,
    roleMiddleware("admin"),
    updateAvailability
);


// ─── FURNITURE CRUD ───────────────────────────────────────────────────────────

// Anyone can view all furniture or a single item
router.get("/", getStudents);
router.get("/:id", getStudentById);

// Admin only — add furniture with up to 3 images
router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    upload.array("images", 3),
    validateSchema,
    addStudents
);

// Admin only — update furniture (ownership enforced in controller)
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    upload.array("images", 3),
    updateStudent
);

// Admin only — delete furniture (ownership enforced in controller)
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    deleteStudent
);


export default router;
