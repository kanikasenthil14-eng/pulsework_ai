
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import Furniture from "../model/Furniture.js";
import User from "../model/user.js";

import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import cloudinary from "../config/cloudinary.js";
import { broadcastActivity } from "../utils/workspaceActivity.js";
import logger from "../utils/logger.js";

// GET all furniture
export const getStudents = async (req, res, next) => {
    try {
        const furniture = await Furniture.find().sort({ createdAt: -1 });

        res.status(200).json(furniture);
    } catch (error) {
        next(error);
    }
};

// GET furniture by ID
export const getStudentById = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid furniture ID" });
        }

        const furniture = await Furniture.findById(id);

        if (!furniture) {
            return res.status(404).json({ message: "Furniture not found" });
        }

        res.status(200).json(furniture);
    } catch (error) {
        next(error);
    }
};

// ADD furniture
export const addStudents = async (req, res, next) => {
    try {
        let imageUrl = "";
        let imagePublicId = "";

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);
            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
        }

        const furniture = await Furniture.create({
            name: req.body.name || req.body.Name,
            condition: req.body.condition,
            material: req.body.material,
            price: req.body.price,
            dimensions: req.body.dimensions,
            imageUrl,
            imagePublicId
        });

        // Broadcast activity and audit log
        await broadcastActivity({
            action: "furniture_added",
            userName: req.user?.name || "Admin",
            userId: req.user?.id || "unknown",
            description: `Added furniture: ${furniture.name}`
        });

        res.status(201).json({
            message: "Furniture added successfully",
            furniture
        });
    } catch (error) {
        next(error);
    }
};

// UPDATE furniture
export const updateStudent = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid furniture ID" });
        }

        const furniture = await Furniture.findById(id);

        if (!furniture) {
            return res.status(404).json({ message: "Furniture not found" });
        }

        const allowedFields = [
            "name",
            "Name",
            "condition",
            "material",
            "price",
            "dimensions"
        ];

        const updateData = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                const key = field === "Name" ? "name" : field;
                updateData[key] = req.body[field];
            }
        });

        if (updateData.price !== undefined) {
            const price = Number(updateData.price);

            if (!Number.isFinite(price) || price <= 0) {
                return res.status(400).json({
                    message: "Enter a valid positive price"
                });
            }

            updateData.price = price;
        }

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            if (furniture.imagePublicId) {
                await cloudinary.uploader.destroy(furniture.imagePublicId);
            }

            updateData.imageUrl = result.secure_url;
            updateData.imagePublicId = result.public_id;
        }

        const updatedFurniture = await Furniture.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        );

        // Broadcast activity and audit log
        await broadcastActivity({
            action: "furniture_updated",
            userName: req.user?.name || "Admin",
            userId: req.user?.id || "unknown",
            description: `Updated furniture: ${updatedFurniture.name}`
        });

        res.status(200).json({
            message: "Furniture updated successfully",
            furniture: updatedFurniture
        });
    } catch (error) {
        next(error);
    }
};

// DELETE furniture
export const deleteStudent = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid furniture ID" });
        }

        const furniture = await Furniture.findById(id);

        if (!furniture) {
            return res.status(404).json({ message: "Furniture not found" });
        }

        if (furniture.imagePublicId) {
            await cloudinary.uploader.destroy(furniture.imagePublicId);
        }

        await Furniture.findByIdAndDelete(id);

        // Broadcast activity and audit log
        await broadcastActivity({
            action: "furniture_deleted",
            userName: req.user?.name || "Admin",
            userId: req.user?.id || "unknown",
            description: `Deleted furniture: ${furniture.name}`
        });

        res.status(200).json({
            message: "Furniture deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};

// REGISTER user
export const registerStudent = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password || password.length < 6) {
            return res.status(400).json({
                message: "Enter name, email and password with at least 6 characters"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role: "user"
        });

        res.status(201).json({
            message: "Registration successful"
        });
    } catch (error) {
        next(error);
    }
};

// LOGIN user
export const loginStudent = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({
            email: email?.trim().toLowerCase()
        }).select("+password");

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        if (!process.env.JWT_SECRET) {
            return res.status(500).json({
                message: "JWT secret is not configured"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                name: user.name,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000
        });

        // Audit log: user login (never log password or token)
        logger.info({
            event: "user_login",
            userId: user._id,
            userName: user.name,
            role: user.role
        });

        // Broadcast login activity
        await broadcastActivity({
            action: "user_login",
            userName: user.name,
            userId: String(user._id),
            description: `${user.name} logged in`
        });

        res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        next(error);
    }
};

// LOGOUT
export const logoutStudent = async (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax"
    });

    res.status(200).json({
        message: "Logout successful"
    });
};

// GET logged-in user profile
export const getProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({ user });
    } catch (error) {
        next(error);
    }
};
