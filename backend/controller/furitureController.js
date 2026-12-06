import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import Furniture from "../model/Furniture.js";
import User from "../model/user.js";

import cloudinary from "../config/cloudinary.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";


// GET all furniture
export const getStudents = async (req, res, next) => {

    try {

        const furniture = await Furniture.find().sort({
            createdAt: -1
        });

        res.status(200).json(furniture);

    } catch (error) {
        next(error);
    }
};


// POST - Add furniture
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

            name: req.body.name,
            condition: req.body.condition,
            material: req.body.material,
            price: req.body.price,
            dimensions: req.body.dimensions,

            imageUrl: imageUrl,
            imagePublicId: imagePublicId

        });

        res.status(201).json({
            message: "Furniture added successfully",
            furniture
        });

    } catch (error) {
        next(error);
    }
};


// GET furniture by ID
export const getStudentById = async (req, res, next) => {

    try {

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid furniture ID"
            });
        }

        const furniture = await Furniture.findById(req.params.id);

        if (!furniture) {
            return res.status(404).json({
                message: "Furniture not found"
            });
        }

        res.status(200).json(furniture);

    } catch (error) {
        next(error);
    }
};


// PUT - Update furniture
export const updateStudent = async (req, res, next) => {

    try {

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid furniture ID"
            });
        }

        const updates = {};

        const allowedFields = [
            "name",
            "Name",
            "condition",
            "material",
            "price",
            "dimensions"
        ];

        allowedFields.forEach((field) => {

            if (req.body[field] !== undefined) {

                const key = field === "Name" ? "name" : field;

                updates[key] = req.body[field];

            }

        });

        if (updates.price !== undefined) {

            updates.price = Number(updates.price);

            if (!Number.isFinite(updates.price) || updates.price <= 0) {
                return res.status(400).json({
                    message: "Invalid price"
                });
            }

        }

        const oldFurniture = await Furniture.findById(req.params.id);

        if (!oldFurniture) {
            return res.status(404).json({
                message: "Furniture not found"
            });
        }

        if (req.file) {

            const result = await uploadToCloudinary(req.file.buffer);

            updates.imageUrl = result.secure_url;
            updates.imagePublicId = result.public_id;

            if (oldFurniture.imagePublicId) {
                await cloudinary.uploader.destroy(
                    oldFurniture.imagePublicId
                );
            }

        }

        const furniture = await Furniture.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        res.status(200).json({
            message: "Furniture updated successfully",
            furniture
        });

    } catch (error) {
        next(error);
    }
};


// DELETE furniture
export const deleteStudent = async (req, res, next) => {

    try {

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid furniture ID"
            });
        }

        const furniture = await Furniture.findByIdAndDelete(
            req.params.id
        );

        if (!furniture) {
            return res.status(404).json({
                message: "Furniture not found"
            });
        }

        if (furniture.imagePublicId) {
            await cloudinary.uploader.destroy(
                furniture.imagePublicId
            );
        }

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

        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({

            name: name.trim(),
            email: email.trim().toLowerCase(),
            password: hashedPassword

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

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                name: user.name,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.cookie("token", token, {

            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000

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


// LOGOUT user
export const logoutStudent = (req, res) => {

    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax"
    });

    res.status(200).json({
        message: "Logout successful"
    });
};


// GET user profile
export const getProfile = async (req, res, next) => {

    try {

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            user
        });

    } catch (error) {
        next(error);
    }
};