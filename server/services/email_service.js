import nodemailer from "nodemailer";
import { ENV } from "../config/env.js";

export const sendEmails = async (emails, content) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: ENV.EMAIL_USER,
      pass: ENV.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: ENV.EMAIL_USER,
    to: emails,
    subject: "Trip Expense Summary",
    text: content,
  });
};
