const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const transporter = require("../config/mail");

// ================= REGISTER =================

const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email is already registered."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const verificationToken = crypto.randomBytes(32).toString("hex");

        await User.create({
            name,
            email,
            password: hashedPassword,
            isVerified: false,
            verificationToken
        });

        const verificationLink = `${process.env.BACKEND_URL}/api/auth/verify/${verificationToken}`;

        console.log("======================================");
        console.log("New User Registered");
        console.log("Name :", name);
        console.log("Email :", email);
        console.log("Verification Link :", verificationLink);
        console.log("======================================");

        const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Verify Your Email",
            html: `
                <h2>Welcome to Realtime Chat 👋</h2>

                <p>Click the button below to verify your account.</p>

                <a href="${verificationLink}"
                    style="
                        background:#2563eb;
                        color:white;
                        padding:12px 20px;
                        border-radius:5px;
                        text-decoration:none;
                    ">
                    Verify Email
                </a>

                <p>If the button doesn't work, copy this link:</p>

                <p>${verificationLink}</p>
            `
        });

        console.log("✅ Email Sent Successfully");
        console.log(info.response);

        return res.status(201).json({
            message: "Registration successful. Please check your email."
        });

    } catch (error) {

        console.log("❌ REGISTER ERROR");
        console.log(error);

        return res.status(500).json({
            message: error.message
        });

    }
};

// ================= LOGIN =================

const login = async (req, res) => {
    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        if (!user.isVerified) {
            return res.status(401).json({
                message: "Please verify your email before logging in."
            });
        }

        const token = jwt.sign(
            {
                userId: user._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {

        return res.status(500).json({
            message: error.message
        });

    }
};

// ================= PROFILE =================

const profile = async (req, res) => {

    return res.status(200).json({
        message: "Welcome!",
        user: req.user
    });

};

// ================= VERIFY EMAIL =================

const verifyEmail = async (req, res) => {

    try {

        const token = req.params.token;

        console.log("Received Token:", token);

        const user = await User.findOne({
            verificationToken: token
        });

        if (!user) {
            return res.status(400).send("Invalid or Expired Verification Link ❌");
        }

        user.isVerified = true;
        user.verificationToken = null;

        await user.save();

        console.log("✅ User Verified:", user.email);

        return res.send(`
            <h2>Email Verified Successfully ✅</h2>
            <p>You can now close this page and login to Realtime Chat.</p>
        `);

    } catch (error) {

        console.log(error);

        return res.status(500).send(error.message);

    }

};

module.exports = {
    register,
    login,
    profile,
    verifyEmail
};
