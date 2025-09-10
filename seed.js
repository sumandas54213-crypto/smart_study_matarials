// seed.js
import mongoose from "mongoose";
import Material from "./backend/models/materialModel.js";

const materials = [
  { subject: "math", title: "Algebra Basics", link: "https://example.com/algebra.pdf" },
  { subject: "physics", title: "Newton's Laws", link: "https://example.com/newton.pdf" },
  { subject: "physics", title: "Electromagnetism", link: "https://example.com/em.pdf" },
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Material.deleteMany();
    await Material.insertMany(materials);
    console.log("Database seeded ✅");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
