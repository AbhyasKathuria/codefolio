const nodemailer = require('nodemailer');
const User = require('../models/User.model');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// POST /api/contact/:username
const sendContactMessage = async (req, res) => {
  try {
    const { username } = req.params;
    const { senderName, senderEmail, message } = req.body;

    if (!senderName || !senderEmail || !message) {
      return res.status(400).json({ error: 'Name, email and message are required.' });
    }

    const user = await User.findOne({ username: username.toLowerCase() });
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    const recipientEmail = user.contactEmail || user.email;

    const mailOptions = {
      from: `"CodeFolio Contact" <${process.env.EMAIL_USER}>`,
      to: recipientEmail,
      subject: `New message from ${senderName} via your CodeFolio`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px;">
          <h2 style="color: #1a202c; margin-bottom: 4px;">New Portfolio Message</h2>
          <p style="color: #718096; font-size: 14px;">Someone reached out via your CodeFolio portfolio</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
          <p><strong>From:</strong> ${senderName}</p>
          <p><strong>Email:</strong> <a href="mailto:${senderEmail}">${senderEmail}</a></p>
          <p><strong>Message:</strong></p>
          <div style="background: #f7fafc; padding: 16px; border-radius: 6px; margin-top: 8px;">
            <p style="white-space: pre-wrap; margin: 0;">${message}</p>
          </div>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
          <p style="color: #718096; font-size: 12px;">Sent via CodeFolio — <a href="https://codefolio.dev">codefolio.dev</a></p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.json({ message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Email error:', error);
    res.status(500).json({ error: 'Failed to send message. Please try again.' });
  }
};

module.exports = { sendContactMessage };
