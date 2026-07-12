const Message = require("../models/Message");

const sendMessage = async (req, res) => {
    try {

        const sender = req.user.userId;
        const { receiverId } = req.params;
        const { text } = req.body;

        const message = await Message.create({
            sender,
            receiver: receiverId,
            text
        });

        return res.status(201).json(message);

    } catch (error) {

        return res.status(500).json({
            message: error.message
        });

    }
};

const getMessages = async (req, res) => {
    try {

        const sender = req.user.userId;
        const { receiverId } = req.params;

        // Mark unread messages as seen
        await Message.updateMany(
            {
                sender: receiverId,
                receiver: sender,
                seen: false
            },
            {
                $set: {
                    seen: true
                }
            }
        );

        const messages = await Message.find({
            $or: [
                {
                    sender,
                    receiver: receiverId
                },
                {
                    sender: receiverId,
                    receiver: sender
                }
            ]
        }).sort({
            createdAt: 1
        });

        return res.status(200).json(messages);

    } catch (error) {

        return res.status(500).json({
            message: error.message
        });

    }
};

module.exports = {
    sendMessage,
    getMessages
};