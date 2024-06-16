
const { MAILER_USER, MAILER_PASS } = process.env;

/**
 * NOTE: Nodemailer have a major version update after
 * which, Now you're supposed to provide host address
 * via host param, not service param
 * */
const nodemailer = require("nodemailer");

async function mailService(to, subject, text, htmlToSend) {
    console.log(to,subject,text);
    let transporter = await nodemailer.createTransport({
        host: 'smtppro.zoho.com',
        secureConnection: true,
        port: 465,
        secure: true,
        auth: {
            user: MAILER_USER,
            pass: MAILER_PASS
        },
    });

    await transporter.sendMail({
        from: '"VideoCaptionsAI" <support@exponentialhost.com>',
        to:to,
        subject:subject,
        text:text,
        html: htmlToSend,
       
    });
}


module.exports = {
    mailService
}
