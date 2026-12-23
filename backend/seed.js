require("dotenv").config();

const mongoose = require("mongoose");
const Project = require("./models/Project");

const projects = [
    {
        title: "Dynamic To-Do Application",
        category: "Web Development",
        description: "A task manager with CRUD operations, categories, filters and local storage.",
        technologies: ["HTML", "CSS", "JavaScript"]
    },
    {
        title: "Weather Application",
        category: "API Integration",
        description: "A weather application with current conditions and forecast information.",
        technologies: ["HTML", "CSS", "JavaScript", "Weather API"]
    },
    {
        title: "E-Commerce Website",
        category: "Full Stack Development",
        description: "An online shopping application with product browsing, search and cart functionality.",
        technologies: ["HTML", "CSS", "JavaScript", "Node.js", "MongoDB"]
    },
    {
        title: "Login Authentication System",
        category: "Backend Development",
        description: "A registration and login system with password hashing and protected routes.",
        technologies: ["Node.js", "Express.js", "SQLite"]
    },
    {
        title: "GitHub Profile Explorer",
        category: "API Integration",
        description: "An application that retrieves GitHub profile information through the GitHub API.",
        technologies: ["HTML", "CSS", "JavaScript", "GitHub API"]
    },
    {
        title: "Dr. APJ Abdul Kalam Tribute Page",
        category: "Frontend Development",
        description: "A responsive tribute website highlighting his life and achievements.",
        technologies: ["HTML", "CSS", "JavaScript"]
    }
];

async function seedDatabase() {

    try {

        await mongoose.connect(process.env.MONGO_URI);

        await Project.deleteMany({});

        await Project.insertMany(projects);

        console.log("Projects inserted successfully!");

    } catch (error) {

        console.error("Seeding failed:", error.message);

    } finally {

        await mongoose.disconnect();

    }

}

seedDatabase();
