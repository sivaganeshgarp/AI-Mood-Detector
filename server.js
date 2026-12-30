
const express = require("express");
const cors = require("cors");

const { analyzeText } = require("./model/moodModel");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("AI Mood Detector Backend is Running!");
});

// Mood analysis API
app.post("/analyze", (req, res) => {
    const { text } = req.body;

    if (!text || typeof text !== "string" || !text.trim()) {
        return res.status(400).json({
            error: "Please enter a sentence."
        });
    }

    try {
        const result = analyzeText(text.trim());

        res.json({
            mood: result.moods.map(item => item.mood).join(" + "),
            ...result
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Mood analysis failed."
        });
    }
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
