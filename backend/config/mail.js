const nodemailer = require("nodemailer");

console.log("Mail.js Loaded");
console.log("MAIL USER:", process.env.EMAIL_USER);
console.log(
    "MAIL PASS:",
    process.env.EMAIL_PASS ? "Loaded" : "Not Loaded"
);

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

module.exports = transporter;