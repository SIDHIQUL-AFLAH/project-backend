const Message = require("../models/Message");

// Create a new message
exports.createMessage = async (req, res) => {
    try {
        const { name, email, message } = req.body;
        const newMessage = new Message({ name, email, message });
        await newMessage.save();
        res.status(201).json({ success: "Message received successfully!" });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get all messages for the Admin
exports.getMessages = async (req, res) => {
    try {
        const messages = await Message.find().sort({ date: -1 }); // Newest first
        res.status(200).json(messages);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Delete a message
exports.deleteMessage = async (req, res) => {
    try {
        await Message.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: "Message deleted" });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};