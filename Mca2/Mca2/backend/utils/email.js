import nodemailer from "nodemailer";

export const sendHospitalCredentials = async (email, name, password) => {
  console.log(`
============================================================
📧 EMAIL SIMULATION (Hospital Registration)
To: \x1b[36m${email}\x1b[0m
Subject: Welcome to Hospital Appointment Management System
Dear ${name},

Your hospital account has been created by the Admin.
You can login using the following credentials:
Email: \x1b[33m${email}\x1b[0m
Password: \x1b[33m${password}\x1b[0m

Please change your password after logging in.
============================================================
`);

  try {
    let transporter;
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST || "smtp.gmail.com",
        port: parseInt(process.env.EMAIL_PORT || "587"),
        secure: process.env.EMAIL_SECURE === "true",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });
    } else {
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
    }

    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || '"MedCare Admin" <admin@hospital.com>',
      to: email,
      subject: "Welcome to Hospital Appointment Management System",
      text: `Dear ${name},\n\nYour hospital account has been created by the Admin.\n\nYou can login using the following credentials:\nEmail: ${email}\nPassword: ${password}\n\nPlease change your password after logging in.`,
      html: `
        <h3>Welcome to MedCare Healthcare</h3>
        <p>Dear <b>${name}</b>,</p>
        <p>Your hospital account has been created by the Admin.</p>
        <p>You can login using the following credentials:</p>
        <ul>
          <li><b>Email:</b> ${email}</li>
          <li><b>Password:</b> ${password}</li>
        </ul>
        <p>Please change your password immediately after logging in.</p>
      `,
    });

    console.log("Message sent: %s", info.messageId);
    if (!process.env.EMAIL_USER) {
      console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
    }
  } catch (error) {
    console.error("Nodemailer failed (falling back to simulation logs only):", error.message);
  }
};
