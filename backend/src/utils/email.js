// // utils/email.js
// const nodemailer = require("nodemailer");

// const createTransporter = (config) => {
//   return nodemailer.createTransport({
//     host: config.EMAIL_HOST,
//     port: Number(config.EMAIL_PORT) || 587,
//     secure: Number(config.EMAIL_PORT) === 465, // true for 465, false for other ports
//     auth: {
//       user: config.EMAIL_USER,
//       pass: config.EMAIL_PASS
//     }
//   });
// };

// const sendEmail = async ({ to, subject, html, config }) => {
//   const transporter = createTransporter(config);
//   const info = await transporter.sendMail({
//     from: config.FROM_EMAIL || config.EMAIL_USER,
//     to,
//     subject,
//     html
//   });
//   return info;
// };

// module.exports = { sendEmail };
