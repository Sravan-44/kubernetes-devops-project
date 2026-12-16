const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Health check API
app.get("/health", (req, res) => {
    res.json({
        status: "OK",
        message: "Backend is running successfully"
    });
});

// Main API
app.get("/api/message", (req, res) => {
    res.json({
        message: process.env.APP_MESSAGE || "Default backend message",
        technology: "Node.js + Express",
        environment: process.env.APP_ENV || "Development"
    });
});

module.exports = app;

// Start server only when executed directly
if (require.main === module) {
    const PORT = process.env.PORT || 3000;

    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Backend server running on port ${PORT}`);
    });
}
