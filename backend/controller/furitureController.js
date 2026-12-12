
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import Furniture from "../model/Furniture.js";
import User from "../model/user.js";

import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import cloudinary from "../config/cloudinary.js";
import { broadcastActivity } from "../utils/workspaceActivity.js";
import logger from "../utils/logger.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";

// Strip HTML from a string field before storing it
const clean = (value) =>
    typeof value === "string" ? sanitizeOutput(value) : value;


// ─── FURNITURE CRUD ──────────────────────────────────────────────────────────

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


// GET seller information
export const getSellerInfo = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid furniture ID" });
        }

        const furniture = await Furniture.findById(id);

        if (!furniture) {
            return res.status(404).json({ message: "Furniture not found" });
        }

        if (furniture.availability === "Sold") {
            return res.status(400).json({
                message: "This item is already sold"
            });
        }

        const seller = await User.findById(furniture.sellerId)
            .select("name phone");

        if (!seller) {
            return res.status(404).json({ message: "Seller not found" });
        }

        res.status(200).json({ seller });
    } catch (error) {
        next(error);
    }
};


// GET furniture belonging to logged-in user
export const getMyFurniture = async (req, res, next) => {
    try {
        const furniture = await Furniture.find({
            sellerId: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json(furniture);
    } catch (error) {
        next(error);
    }
};


// Escape regex special characters
const escapeRegex = (str) =>
    str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");


// SEARCH AND FILTER FURNITURE
export const searchFurniture = async (req, res, next) => {
    try {
        const {
            name,
            category,
            availability,
            minPrice,
            maxPrice
        } = req.query;

        const query = {};

        if (name) {
            query.name = {
                $regex: escapeRegex(name.trim()),
                $options: "i"
            };
        }

        if (category) {
            query.category = {
                $regex: escapeRegex(category.trim()),
                $options: "i"
            };
        }

        if (availability) {
            query.availability = availability;
        }

        if (minPrice || maxPrice) {
            query.price = {};

            if (minPrice) {
                query.price.$gte = Number(minPrice);
            }

            if (maxPrice) {
                query.price.$lte = Number(maxPrice);
            }
        }

        if (req.user?.id) {
            query.sellerId = { $ne: req.user.id };
        }

        const furniture = await Furniture.find(query)
            .sort({ createdAt: -1 });

        res.status(200).json(furniture);
    } catch (error) {
        next(error);
    }
};


// ADD FURNITURE
export const addStudents = async (req, res, next) => {
    try {
        const imageUrls = [];
        const imagePublicIds = [];

        // Upload multiple images
        if (req.files && req.files.length > 0) {
            for (const file of req.files) {
                const result = await uploadToCloudinary(file.buffer);

                imageUrls.push(result.secure_url);
                imagePublicIds.push(result.public_id);
            }
        }

        const furniture = await Furniture.create({
            name: clean(req.body.name),
            category: clean(req.body.category),
            condition: req.body.condition,
            material: clean(req.body.material),
            description: clean(req.body.description),
            price: req.body.price,
            dimensions: clean(req.body.dimensions),

            images: imageUrls,
            imageUrl: imageUrls[0] || "",
            imagePublicId: imagePublicIds[0] || "",

            availability: "Available",

            // Seller ID comes from authenticated user
            sellerId: req.user.id
        });

        await broadcastActivity({
            action: "furniture_added",
            userName: req.user.name,
            userId: req.user.id,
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


// UPDATE FURNITURE
export const updateStudent = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid furniture ID"
            });
        }

        const furniture = await Furniture.findById(id);

        if (!furniture) {
            return res.status(404).json({
                message: "Furniture not found"
            });
        }

        // Ownership check
        if (String(furniture.sellerId) !== String(req.user.id)) {
            return res.status(403).json({
                message: "You can only edit your own furniture listings"
            });
        }

        const allowedFields = [
            "name",
            "category",
            "condition",
            "material",
            "description",
            "dimensions",
            "availability"
        ];

        const textFields = [
            "name",
            "category",
            "material",
            "description",
            "dimensions"
        ];

        const updateData = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updateData[field] = textFields.includes(field)
                    ? clean(req.body[field])
                    : req.body[field];
            }
        });

        if (req.body.price !== undefined) {
            const price = Number(req.body.price);

            if (!Number.isFinite(price) || price <= 0) {
                return res.status(400).json({
                    message: "Enter a valid positive price"
                });
            }

            updateData.price = price;
        }

        // Handle new image uploads
        if (req.files && req.files.length > 0) {
            if (furniture.images && furniture.images.length > 0) {
                for (const publicId of furniture.images) {
                    if (publicId) {
                        await cloudinary.uploader.destroy(publicId)
                            .catch(() => {});
                    }
                }
            } else if (furniture.imagePublicId) {
                await cloudinary.uploader.destroy(
                    furniture.imagePublicId
                ).catch(() => {});
            }

            const newImageUrls = [];
            const newImagePublicIds = [];

            for (const file of req.files) {
                const result = await uploadToCloudinary(file.buffer);

                newImageUrls.push(result.secure_url);
                newImagePublicIds.push(result.public_id);
            }

            updateData.images = newImageUrls;
            updateData.imageUrl = newImageUrls[0] || "";
            updateData.imagePublicId = newImagePublicIds[0] || "";
        }

        const updatedFurniture = await Furniture.findByIdAndUpdate(
            id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        await broadcastActivity({
            action: "furniture_updated",
            userName: req.user.name,
            userId: req.user.id,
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


// UPDATE AVAILABILITY
export const updateAvailability = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid furniture ID"
            });
        }

        const furniture = await Furniture.findById(id);

        if (!furniture) {
            return res.status(404).json({
                message: "Furniture not found"
            });
        }

        if (String(furniture.sellerId) !== String(req.user.id)) {
            return res.status(403).json({
                message: "You can only update availability of your own listings"
            });
        }

        const { availability } = req.body;

        if (!["Available", "Sold"].includes(availability)) {
            return res.status(400).json({
                message: "Invalid availability value"
            });
        }

        furniture.availability = availability;
        await furniture.save();

        res.status(200).json({
            message: "Availability updated",
            furniture
        });
    } catch (error) {
        next(error);
    }
};


// DELETE FURNITURE
export const deleteStudent = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid furniture ID"
            });
        }

        const furniture = await Furniture.findById(id);

        if (!furniture) {
            return res.status(404).json({
                message: "Furniture not found"
            });
        }

        if (String(furniture.sellerId) !== String(req.user.id)) {
            return res.status(403).json({
                message: "You can only delete your own furniture listings"
            });
        }

        // Delete images from Cloudinary
        if (furniture.images && furniture.images.length > 0) {
            for (const publicId of furniture.images) {
                if (publicId) {
                    await cloudinary.uploader.destroy(publicId)
                        .catch(() => {});
                }
            }
        } else if (furniture.imagePublicId) {
            await cloudinary.uploader.destroy(
                furniture.imagePublicId
            ).catch(() => {});
        }

        await Furniture.findByIdAndDelete(id);

        await broadcastActivity({
            action: "furniture_deleted",
            userName: req.user.name,
            userId: req.user.id,
            description: `Deleted furniture: ${furniture.name}`
        });

        res.status(200).json({
            message: "Furniture deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};


// ─── AUTHENTICATION ──────────────────────────────────────────────────────────

// REGISTER USER
export const registerStudent = async (req, res, next) => {
    try {
        const { name, email, password, phone } = req.body;

        if (
            !name ||
            !email ||
            !password ||
            typeof password !== "string" ||
            password.length < 6
        ) {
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
            name: clean(name),
            email: normalizedEmail,
            password: hashedPassword,
            phone: phone ? clean(phone) : "",
            role: "user"
        });

        res.status(201).json({
            message: "Registration successful"
        });
    } catch (error) {
        next(error);
    }
};


// LOGIN USER
export const loginStudent = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({
            email: email?.trim().toLowerCase()
        }).select("+password");

        if (!user || !password) {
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
            {
                expiresIn: "1d"
            }
        );

        // Cookie settings for local and production environments
        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production"
                ? "none"
                : "lax",
            maxAge: 24 * 60 * 60 * 1000
        };

        res.cookie("token", token, cookieOptions);

        logger.info({
            event: "user_login",
            userId: user._id,
            userName: user.name,
            role: user.role
        });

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
                phone: user.phone,
                role: user.role
            }
        });
    } catch (error) {
        next(error);
    }
};


// LOGOUT USER
export const logoutStudent = async (req, res, next) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production"
                ? "none"
                : "lax"
        });

        res.status(200).json({
            message: "Logout successful"
        });
    } catch (error) {
        next(error);
    }
};


// GET USER PROFILE
export const getProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id)
            .select("-password");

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
