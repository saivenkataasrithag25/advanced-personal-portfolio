const express = require("express");
const router = express.Router();

const Project = require("../models/Project");

router.get("/", async (req, res) => {

    try {

        const projects = await Project.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: projects.length,
            projects
        });

    } catch (error) {

        res.status(500).json({
            message: "Unable to retrieve projects."
        });

    }

});

module.exports = router;
