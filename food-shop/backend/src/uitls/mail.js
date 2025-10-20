import nodemailer  from "nodemailer";
import dotenv from "dotenv";
dotenv.config();



const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // true for 465, false for other ports like 587
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASS,
  },
});

// Verify transporter at startup and log useful errors
transporter.verify()
  .then(() => console.log("Mail transporter verified"))
  .catch((err) => console.error("Mail transporter verification failed:", err));

export const sendotp = async (email, otp) => {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL,
      to: email,
      subject: "Your OTP code",
      text: `Your OTP code is ${otp} (expires in 5 minutes).`,
      html: `<p>Your OTP code is <strong>${otp}</strong>. It will expire in 5 minutes.</p>`,
    });
    console.log("OTP email sent:", info?.messageId || info);
    return info;
  } catch (error) {
    // log and rethrow so controllers can handle/respond
    console.error("Failed to send OTP email:", error);
    throw error;
  }
};
