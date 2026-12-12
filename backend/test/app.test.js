
import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import request from "supertest";

import app from "../app.js";
import User from "../model/user.js";
import Furniture from "../model/Furniture.js";

let adminId;
let authCookie;

const createdFurnitureIds = [];

const testEmail = `jest-admin-${Date.now()}@example.com`;
const testPassword = "TestPassword123";

const furnitureData = {
    name: "Jest Test Chair",
    category: "Chair",
    condition: "Good",
    material: "Wood",
    description: "Furniture created for Jest API testing",
    price: 1500,
    dimensions: "80 x 50 x 45 cm"
};

async function createTestFurniture() {
    const response = await request(app)
        .post("/api/furniture")
        .set("Cookie", authCookie)
        .send(furnitureData);

    expect(response.status).toBe(201);

    const id = response.body.furniture._id;
    createdFurnitureIds.push(id);

    return id;
}

beforeAll(async () => {
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is missing in .env");
    }

    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is missing in .env");
    }

    await mongoose.connect(process.env.MONGO_URI);

    const hashedPassword = await bcrypt.hash(testPassword, 10);

    const admin = await User.create({
        name: "Jest Test Admin",
        email: testEmail,
        password: hashedPassword,
        role: "admin"
    });

    adminId = admin._id;

    const loginResponse = await request(app)
        .post("/api/furniture/login")
        .send({
            email: testEmail,
            password: testPassword
        });

    expect(loginResponse.status).toBe(200);

    authCookie = loginResponse.headers["set-cookie"];

    expect(authCookie).toBeDefined();
});

afterAll(async () => {
    // Remove only furniture created by this test.
    if (adminId && createdFurnitureIds.length > 0) {
        await Furniture.deleteMany({
            _id: { $in: createdFurnitureIds },
            sellerId: adminId
        });
    }

    // Remove only the temporary test admin.
    if (adminId) {
        await User.deleteOne({ _id: adminId });
    }

    await mongoose.disconnect();
});

describe("Furniture CRUD API Testing", () => {

    // TEST 1: GET all furniture
    test("GET all furniture", async () => {
        const response = await request(app)
            .get("/api/furniture");

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    // TEST 2: POST new furniture
    test("POST new furniture", async () => {
        const response = await request(app)
            .post("/api/furniture")
            .set("Cookie", authCookie)
            .send(furnitureData);

        expect(response.status).toBe(201);

        expect(response.body.furniture.name).toBe(
            furnitureData.name
        );

        createdFurnitureIds.push(response.body.furniture._id);
    });

    // TEST 3: PUT update furniture
    test("PUT update furniture", async () => {
        const id = await createTestFurniture();

        const response = await request(app)
            .put(`/api/furniture/${id}`)
            .set("Cookie", authCookie)
            .send({
                name: "Updated Jest Chair",
                price: 2000
            });

        expect(response.status).toBe(200);

        expect(response.body.furniture.name).toBe(
            "Updated Jest Chair"
        );
    });

    // TEST 4: DELETE furniture
    test("DELETE furniture", async () => {
        const id = await createTestFurniture();

        const response = await request(app)
            .delete(`/api/furniture/${id}`)
            .set("Cookie", authCookie);

        expect(response.status).toBe(200);

        const deletedFurniture = await Furniture.findById(id);

        expect(deletedFurniture).toBeNull();
    });

});
