const nodemailer = require("nodemailer");

console.log("Mail.js Loaded");
console.log("MAIL USER:", process.env.EMAIL_USER);
console.log(
    "MAIL PASS:",
    process.env.EMAIL_PASS ? "Loaded" : "Not Loaded"
);

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

transporter.verify((error, success) => {
    if (error) {
        console.log("❌ Mail Server Error");
        console.log(error);
    } else {
        console.log("✅ Mail Server Ready");
    }
});

module.exports = transporter;
