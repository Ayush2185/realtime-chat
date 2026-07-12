const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");
const Message = require("../models/Message");

const onlineUsers = new Map();

let io;

const initializeSocket = (server) => {
    io = new Server(server, {
    cors: {
        origin: [
            "http://localhost:5173",
            "https://realtime-chat-six-psi.vercel.app"
        ],
        methods: ["GET", "POST"],
        credentials: true
        }
    });

    io.on("connection", (socket) => {

        try {

            // ==========================
            // AUTHENTICATION
            // ==========================

            const token = socket.handshake.auth.token;

            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            socket.userId = decoded.userId;

            // ==========================
            // USER ONLINE
            // ==========================

            onlineUsers.set(socket.userId, socket.id);

            io.emit("onlineUsers", [...onlineUsers.keys()]);

            console.log("==================================");
            console.log("User Connected");
            console.log("User ID :", socket.userId);
            console.log("Socket ID :", socket.id);
            console.log("Online Users :", [...onlineUsers.keys()]);
            console.log("==================================");

            // ==========================
            // SEND MESSAGE
            // ==========================

            socket.on("sendMessage", async ({ receiverId, text }) => {

                try {

                    const message = await Message.create({
                        sender: socket.userId,
                        receiver: receiverId,
                        text
                    });

                    const receiverSocketId = onlineUsers.get(receiverId);

                    if (receiverSocketId) {
                        io.to(receiverSocketId).emit("receiveMessage", message);
                    }

                    socket.emit("messageSent", message);

                } catch (error) {

                    console.log(error.message);

                }

            });

            // ==========================
            // DELETE MESSAGE
            // ==========================

            socket.on("deleteMessage", async ({ messageId }) => {

                try {

                    const message = await Message.findById(messageId);

                    if (!message) return;

                    // Only sender can delete
                    if (message.sender.toString() !== socket.userId) {
                        return;
                    }

                    message.isDeleted = true;
                    message.text = "🚫 This message was deleted";

                    await message.save();

                    const senderSocketId = onlineUsers.get(message.sender.toString());
                    const receiverSocketId = onlineUsers.get(message.receiver.toString());

                    if (senderSocketId) {
                        io.to(senderSocketId).emit("messageDeleted", message);
                    }

                    if (receiverSocketId) {
                        io.to(receiverSocketId).emit("messageDeleted", message);
                    }

                    console.log("Message Deleted");
                    console.log(message._id);

                } catch (error) {

                    console.log(error.message);

                }

            });

            // ==========================
            // TYPING
            // ==========================

            socket.on("typing", ({ receiverId }) => {

                const receiverSocketId = onlineUsers.get(receiverId);

                if (receiverSocketId) {

                    io.to(receiverSocketId).emit("typing", {
                        senderId: socket.userId
                    });

                }

            });

            // ==========================
            // STOP TYPING
            // ==========================

            socket.on("stopTyping", ({ receiverId }) => {

                const receiverSocketId = onlineUsers.get(receiverId);

                if (receiverSocketId) {

                    io.to(receiverSocketId).emit("stopTyping", {
                        senderId: socket.userId
                    });

                }

            });

            // ==========================
            // USER DISCONNECTED
            // ==========================

            socket.on("disconnect", () => {

                onlineUsers.delete(socket.userId);

                io.emit("onlineUsers", [...onlineUsers.keys()]);

                console.log("==================================");
                console.log("User Disconnected");
                console.log("Socket ID :", socket.id);
                console.log("Online Users :", [...onlineUsers.keys()]);
                console.log("==================================");

            });

        } catch (error) {

            console.log("Socket Authentication Failed");
            console.log(error.message);

            socket.disconnect(true);

        }

    });
};

module.exports = initializeSocket;
