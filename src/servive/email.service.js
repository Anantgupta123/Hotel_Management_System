const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: process.env.G_USER_EMAIL,
    clientId: process.env.G_CLINT_ID,
    clientSecret: process.env.G_CLINT_SECRET,
    refreshToken: process.env.G_REFRESH_TOKEN,
  },
});

// Verify the connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error('Error connecting to email server:', error);
  } else {
    console.log('Email server is ready to send messages');
  }
});

// Function to send email
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Anant gupta" <${process.env.G_USER_EMAIL}>`, // sender address
      to, // list of receivers
      subject, // Subject line
      text, // plain text body
      html, // html body
    });

    console.log('Message sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

async function sendEmailToCustomer(userEmail,name){
    const subject = "Welcome to our Hotel";
    const text = `Dear ${name},\n\nThank you for choosing our hotel. We are delighted to have you as our guest. If you have any questions or need assistance during your stay, please do not hesitate to contact us.\n\nBest regards,\nHotel Management Team`;
    const html = `<p>Dear ${name},</p>
                   <p>Thank you for choosing our hotel. We are delighted to have you as our guest. If you have any questions or need assistance during your stay, please do not hesitate to contact us.</p>
                   <p>Best regards,<br>Hotel Management Team</p>`;
    await sendEmail(userEmail, subject, text, html);
}


module.exports = { sendEmail, sendEmailToCustomer };