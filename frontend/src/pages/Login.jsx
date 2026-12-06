
import React, { useState } from "react";

import { loginUser } from "../services/FurnitureApi";
import { Button } from "../components/ui/button";
import { Link, useNavigate } from "react-router-dom";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await loginUser({
                email,
                password
            });

            // Store user details for frontend RBAC
            if (!response.user) {
                throw new Error("User details not received from backend");
            }

            localStorage.setItem(
                "user",
                JSON.stringify(response.user)
            );

            alert(response.message || "Login successful");

            setEmail("");
            setPassword("");

            navigate("/");

        } catch (error) {

            console.log("Login error:", error);

            alert(
                error.response?.data?.message ||
                error.message ||
                "Login failed"
            );

        }

    };

    return (
        <div className="max-w-md mx-auto p-6">

            <h2 className="text-2xl font-bold mb-5">
                User Login
            </h2>

            <form
                onSubmit={handleLogin}
                className="flex flex-col gap-4"
            >

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="border p-2 rounded"
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="border p-2 rounded"
                />

                <Button type="submit">
                    Login
                </Button>

            </form>

            <p className="mt-4">
                Don't have an account?{" "}
                <Link to="/register" className="text-blue-600">
                    Register
                </Link>
            </p>

        </div>
    );
}

export default Login;
