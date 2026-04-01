import nodemailer from "nodemailer";
import User from "@/models/userModels";
import bcrypt from "bcryptjs";

export const sendEmail = async ({ email, emailType, userId }: any) => {
  try {
    const hashedToken = await bcrypt.hash(userId.toString(), 10);

    if (emailType === "VERIFY") {
      await User.findByIdAndUpdate(userId, {
        verifyToken: hashedToken,
        verifyTokenExpiry: Date.now() + 3600000,
      });
    } else if (emailType === "RESET") {
      await User.findByIdAndUpdate(userId, {
        forgotPasswordToken: hashedToken,
        forgotPasswordTokenExpiry: Date.now() + 3600000,
      });
    }

    var transport = nodemailer.createTransport({
      host: "sandbox.smtp.mailtrap.io",
      port: 2525,
      auth: {
        user: "c54ae757a596db",
        pass: "a2326270f2e059",
      },
    });

    const mailOptions = {
      from: "levi.ackerman.9983@gmail.com",
      to: email,
      subject:
        emailType === "VERIFY" ? "Verify your email" : "Reset your password",
      html: `
        <p>Click <a href="${process.env.DOMAIN}/verifyemail?token=${hashedToken}">here</a> to ${emailType === "VERIFY" ? "verify your email" : "reset your password"}. copy paste link in your browser <br> ${process.env.DOMAIN}/verifyemail?token=${hashedToken}</p>
      `,
    };

    const mailRespone = await transport.sendMail(mailOptions);
    return mailRespone;
  } catch (error: any) {
    throw new Error(error.message);
  }
};
