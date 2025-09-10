import express from "express";
import { getMaterials } from "../controllers/studentController.js";

const router = express.Router();

// POST request: frontend will send { subject: "physics" }
router.post("/get-materials", getMaterials);

export default router;
