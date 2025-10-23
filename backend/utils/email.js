require('dotenv').config();
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: { rejectUnauthorized: false },
});

async function sendBookingConfirmation(to, subject, text, html, attachments) {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject,
      text,
      html,
      attachments,
    });
    console.log('Booking confirmation sent:', info.messageId);
    return info;
  } catch (err) {
    console.error('Error sending booking confirmation:', err);
    throw err;
  }
}

async function sendOTP(to, otp) {
  const subject = 'Your OTP for Password Reset';
  const text = `Your OTP for password reset is: ${otp}`;
  const html = `<p>Your OTP for password reset is: <b>${otp}</b></p>`;
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject,
      text,
      html,
    });
    console.log('OTP email sent:', info.messageId);
    return info;
  } catch (err) {
    console.error('Error sending OTP email:', err);
    throw err;
  }
}

module.exports = { sendBookingConfirmation, sendOTP };
