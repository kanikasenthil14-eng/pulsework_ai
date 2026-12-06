import React, { useState } from "react";

import { registerStudent } from "../services/FurnitureApi";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";

function Register() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await registerStudent(form);

            alert(response.message);

            setForm({
                name: "",
                email: "",
                password: ""
            });

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Registration failed"
            );

        }

    };

    return (
        <div className="max-w-md mx-auto p-6">

            <h2 className="text-2xl font-bold mb-5">
                User Registration
            </h2>

            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4"
            >

                <input
                    name="name"
                    type="text"
                    placeholder="Enter Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="border p-2 rounded"
                />

                <input
                    name="email"
                    type="email"
                    placeholder="Enter Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="border p-2 rounded"
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Enter Password"
                    value={form.password}
                    onChange={handleChange}
                    minLength="6"
                    required
                    className="border p-2 rounded"
                />

                <Button type="submit">
                    Register
                </Button>

            </form>

            <p className="mt-4">
                Already registered?{" "}
                <Link to="/login" className="text-blue-600">
                    Login
                </Link>
            </p>

        </div>
    );
}

export default Register;