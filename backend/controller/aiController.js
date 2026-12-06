
import ai from "../config/gemini.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";

export const summarizeTask = async (req, res) => {

    try {

        const { taskText } = req.body;

        // Check task details
        if (
            !taskText ||
            typeof taskText !== "string" ||
            !taskText.trim()
        ) {
            return res.status(400).json({
                message: "Please enter task details"
            });
        }

        // Check maximum length
        if (taskText.trim().length > 2000) {
            return res.status(400).json({
                message: "Task text must be under 2000 characters"
            });
        }

        // Sanitize input
        const cleanText = sanitizeOutput(taskText);

        if (!cleanText) {
            return res.status(400).json({
                message: "Please enter valid task details"
            });
        }

        // Create prompt
        const prompt = `Summarize this furniture-related task in 2-3 clear sentences:

        ${cleanText}`;

        // Send request to Gemini
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: prompt
        });

        // Sanitize AI output
        const summary = sanitizeOutput(response.text || "");

        // Check AI response
        if (!summary) {
            return res.status(502).json({
                success: false,
                message: "AI returned an empty summary"
            });
        }

        res.status(200).json({
            success: true,
            summary
        });

    } catch (error) {

        // Log error without exposing API keys
        console.error("Gemini error name:", error.name);
        console.error("Gemini error message:", error.message);
        console.error("Gemini error status:", error.status || "N/A");

        res.status(500).json({
            success: false,
            message: "Unable to generate summary"
        });

    }
};
