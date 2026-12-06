import React, { useState } from "react";

function EnquiryForm() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        message: ""
    });

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        alert("Enquiry submitted successfully!");

        setForm({
            name: "",
            email: "",
            message: ""
        });

    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">

            <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="border p-2 rounded"
            />

            <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your email"
                required
                className="border p-2 rounded"
            />

            <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Your enquiry"
                required
                className="border p-2 rounded"
            />

            <button
                type="submit"
                className="bg-blue-600 text-white p-2 rounded"
            >
                Submit Enquiry
            </button>

        </form>
    );
}

export default EnquiryForm;