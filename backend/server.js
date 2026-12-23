const express = require("express");
const path = require("path");
require("dotenv").config();

const connectDB = require("./config/db");

const contactRoutes = require("./routes/contactRoutes");
const projectRoutes = require("./routes/projectRoutes");

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));

// Serve frontend
app.use(express.static(path.join(__dirname, "../frontend")));

// API routes
app.use("/api/contact", contactRoutes);
app.use("/api/projects", projectRoutes);

// API health check
app.get("/api/health", (req, res) => {

    res.json({
        success: true,
        message: "Portfolio backend is running."
    });

});

// Handle unknown API routes
app.use("/api", (req, res) => {

    res.status(404).json({
        message: "API route not found."
    });

});

// Start server after database connection
const startServer = async () => {

    try {

        await connectDB();

        app.listen(PORT, () => {

            console.log(`Server running at http://localhost:${PORT}`);

        });

    } catch (error) {

        console.error("Server startup failed:", error.message);

        process.exit(1);

    }

};

startServer();
