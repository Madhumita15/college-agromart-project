const transporter = require("../config/emailconfig");
const Farmer = require("../models/farmer");


const sendEmail = async (req, user) => {

  const existingUser = await Farmer.findOne({ email: user.email });

  let html = "";

  if (existingUser.status === "approved") {
    html = `
      <h2>Welcome to Our Platform 🌱</h2>

      <h1>Dear ${existingUser.name},</h1>

      <p>Your application has been successfully approved.</p>

      <p>Our admin team has reviewed your submitted details and documents.</p>

      <h2 style="text-align:center;background-color:green;color:white;padding:10px;">
        Congratulations! Now You Are a Farmer 🎉
      </h2>

      <p>Please login and update your password immediately.</p>

      <br/>
      <p>Thank You,</p>
      <p>Admin Team</p>
    `;
  } else {
    html = `
      <h2>Welcome to Our Platform 🌱</h2>

      <h1>Dear ${existingUser.name},</h1>

      <p>Thank you for registering as a farmer on our platform.</p>

      <p>Our admin team has reviewed your submitted details and documents.</p>

      <p>Unfortunately, your application was not approved.</p>

      <h2 style="text-align:center;background-color:red;color:white;padding:10px;">
        Application Rejected 
      </h2>

      <br/>
      <p>Thank You,</p>
      <p>Admin Team</p>
    `;
  }


  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: existingUser.email,
    subject: "Approved as a Farmer",
    text: "",
    html: html,
  });
}


module.exports = sendEmail;