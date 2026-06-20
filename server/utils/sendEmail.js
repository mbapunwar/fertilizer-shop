const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
    if (!process.env.SMTP_HOST || !process.env.SMTP_EMAIL) {
        console.log(`\n\n======================================`);
        console.log(`SIMULATED EMAIL to ${options.email}:`);
        console.log(`Subject: ${options.subject}`);
        console.log(`Message:\n${options.message}`);
        console.log(`======================================\n\n`);
        return;
    }

    // Create a transporter
    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT,
        auth: {
            user: process.env.SMTP_EMAIL,
            pass: process.env.SMTP_PASSWORD,
        },
    });

    // Define the email options
    const message = {
        from: `${process.env.FROM_NAME || 'SHIVAM KSK'} <${process.env.FROM_EMAIL || process.env.SMTP_EMAIL}>`,
        to: options.email,
        subject: options.subject,
        text: options.message,
    };

    // Send the email
    await transporter.sendMail(message);
};

module.exports = sendEmail;
