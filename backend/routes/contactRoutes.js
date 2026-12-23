const express = require("express");
const router = express.Router();

const Message = require("../models/Message");

router.post("/", async (req, res) => {

    try {

        const { name, email, subject, message } = req.body;

        if (!name || !email || !subject || !message) {

            return res.status(400).json({
                message: "All fields are required."
            });

        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            return res.status(400).json({
                message: "Please enter a valid email address."
            });

        }

        if (
            name.trim().length < 2 ||
            message.trim().length < 10
        ) {

            return res.status(400).json({
                message: "Please provide valid form details."
            });

        }

        const newMessage = await Message.create({
            name,
            email,
            subject,
            message
        });

        res.status(201).json({

            success: true,

            message: "Your message has been saved successfully!",

            id: newMessage._id

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Unable to save your message."
        });

    }

});

module.exports = router;
