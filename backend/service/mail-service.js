import nodemailer from "nodemailer";

class MailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async sendActivationMail(to, link) {
    await this.transporter.sendMail({
      from: process.env.SMTP_USER,
      to,
      subject: "Activate the account on the " + process.env.API_URL,
      text: "",
      html: `
                    <div>
                        <h1>To activate the account click the link:</h1>
                        <a href="${link}">${link}</a>
                    </div>
                `,
    });
  }
}

export default MailService;
