import transporter from "../configs/nodeMailer.js";

const sendBlogNotification = async ({ blogTitle, blogId, emails }) => {
  if (!emails || emails.length === 0) return;

  const blogUrl = `${process.env.FRONTEND_URL}/blog/${blogId}`;

  const mailOptions = {
    from: `"TechBlog 📰" <${process.env.SMTP_USER}>`,
    bcc: emails,
    subject: `🆕 New Blog Published: ${blogTitle}`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; background: #f9f9f9;">
        <div style="max-width: 600px; margin: auto; background: white; padding: 20px; border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.05);">
          <h2 style="color: #333;">📰 A New Blog Has Been Published!</h2>
          <p style="font-size: 16px; color: #555;">Hello Subscriber,</p>
          <p style="font-size: 16px; color: #555;">
            We’ve just published a new blog titled <strong>${blogTitle}</strong>. Click the button below to read it:
          </p>
          <a href="${blogUrl}" style="display: inline-block; padding: 12px 20px; margin-top: 20px; background-color: #007BFF; color: white; text-decoration: none; border-radius: 5px;">Read Now</a>
          <p style="margin-top: 30px; font-size: 14px; color: #888;">Thank you for subscribing to TechBlog. Stay tuned for more updates!</p>
        </div>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};

export default sendBlogNotification;
