require("dotenv").config();

const transporter = require("./config/mail");

async function sendMail() {
  try {

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: "biswajitpatel06@gmail.com",
      subject: "ShopSphere Test Mail",
      text: "Nodemailer Working Successfully 🚀",
    });

    console.log("Mail Sent");

  } catch (error) {
    console.log(error);
  }
}

sendMail();