import dotenv from "dotenv";
dotenv.config();
console.log("EMAIL_USER:", process.env.EMAIL_USER);
console.log("EMAIL_PASS:", process.env.EMAIL_PASS);
import nodemailer from "nodemailer";

// Fake database (replace with MongoDB/SQL later)
const materialsDB = {
  math: [
    { id: 1, title: "Algebra Basics", link: "https://example.com/algebra.pdf" },
    { id: 2, title: "Geometry Notes", link: "https://example.com/geometry.pdf" },
  ],
  physics: [
    { id: 1, title: "Newton's Laws", link: "https://example.com/newton.pdf" },
    { id: 2, title: "Electromagnetism", link: "https://example.com/em.pdf" },
  ],
  chemistry: [
    { id: 1, title: "Periodic Table", link: "https://example.com/periodic.pdf" },
  ],
};

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const getMaterials = async (req, res) => {
  const { subject, email } = req.body;

  if (!subject || !email) {
    return res.status(400).json({ message: "Subject and email are required" });
  }

  const materials = materialsDB[subject.toLowerCase()];
  if (!materials || materials.length === 0) {
    return res
      .status(404)
      .json({ message: `No materials for subject: ${subject}` });
  }

  // Compose email body
  const links = materials
    .map((m) => `${m.title}: ${m.link}`)
    .join("\n");
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: `Your ${subject} Study Materials`,
    text: `Here are your study materials for ${subject}:\n\n${links}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ message: `Materials for ${subject} sent to ${email}!` });
  } catch (err) {
    console.error("Email send error:", err); // Log full error to terminal
    res
      .status(500)
      .json({ message: "Failed to send email", error: err.message });
  }
};
