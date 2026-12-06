import React, { useState } from "react";

import { summarizeTask } from "../services/FurnitureApi";
import { Button } from "../components/ui/button";

const AISummarizer = () => {

    const [taskText, setTaskText] = useState("");
    const [summary, setSummary] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSummarize = async () => {

        if (!taskText.trim()) {
            setError("Please enter task details before summarizing.");
            return;
        }

        setLoading(true);
        setSummary("");
        setError("");

        try {

            const response = await summarizeTask(taskText);
            setSummary(response.summary);

        } catch (err) {

            const message = err.response?.data?.message || "Unable to generate summary. Please try again.";
            setError(message);

        } finally {
            setLoading(false);
        }

    };

    return (
        <div className="p-5 max-w-xl mx-auto">

            <h1 className="text-2xl font-bold mb-5">
                AI Task Summarizer
            </h1>

            <p className="text-gray-600 mb-4">
                Enter furniture task details below and get an AI-generated summary.
            </p>

            <div className="mb-4">
                <label className="block mb-1 font-medium">Task Details</label>

                <textarea
                    className="border p-2 w-full rounded h-36 resize-none"
                    placeholder="e.g. Inspect the wooden dining table for scratches, check all four legs for stability, clean the surface and update the condition to Good..."
                    value={taskText}
                    onChange={(e) => {
                        setTaskText(e.target.value);
                        setError("");
                    }}
                />
            </div>

            <Button onClick={handleSummarize} disabled={loading}>
                {loading ? "Summarizing..." : "Summarize Task"}
            </Button>

            {loading && (
                <p className="mt-4 text-gray-500">
                    AI is generating summary...
                </p>
            )}

            {error && (
                <p className="mt-4 text-red-500">
                    {error}
                </p>
            )}

            {summary && (
                <div className="mt-5 bg-white shadow-md rounded-lg p-4">
                    <h2 className="font-bold mb-2">Summary:</h2>
                    <p className="text-gray-700">{summary}</p>
                </div>
            )}

        </div>
    );

};

export default AISummarizer;
