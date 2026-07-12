const express = require("express");
const dotenv = require("dotenv");

// ================= LOAD ENV FIRST =================
dotenv.config();

console.log("EMAIL_USER:", process.env.EMAIL_USER);
console.log(
    "EMAIL_PASS:",
    process.env.EMAIL_PASS ? "Loaded" : "Not Loaded"
);

// ================= IMPORTS =================
const cors = require("cors");
const http = require("http");

const connectDB = require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const messageRoutes = require("./routes/messageRoutes");
const userRoutes = require("./routes/userRoutes");

// Socket
const initializeSocket = require("./socket/socket");

// ================= DATABASE =================
connectDB();

const app = express();

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());

// ================= ROUTES =================
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/messages", messageRoutes);

// ================= SERVER =================
const server = http.createServer(app);

// Socket.IO
initializeSocket(server);

// ================= START =================
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});