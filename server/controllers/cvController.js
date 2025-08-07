const CV = require("../models/cvModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const User = require("../models/userMolduls.js");

const auth = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // 🔑
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};

const createCv = async (req, res) => {
  try {
    const {
      personalInfo,
      professionalSummary,
      workExperience,
      education,
      trainingAndCourses,
      skills,
      references,
      targetedPosition,
      ATSscore,
    } = req.body;

    const userId = req.user.userId;

    const newCV = new CV({
      userId,
      personalInfo,
      professionalSummary,
      workExperience,
      education,
      trainingAndCourses,
      skills,
      references,
      targetedPosition,
      ATSscore,
    });

    const savedCV = await newCV.save();

    res.status(201).json({
      message: "CV saved successfully",
      cv: savedCV,
    });
  } catch (error) {
    console.error("Error saving CV:", error);
    res
      .status(500)
      .json({ message: "Failed to save CV", error: error.message });
  }
};


const getUserCVs = async (req, res) => {
  try {
    const userId = req.user.userId; 

    const userCVs = await CV.find({ userId });

    res.status(200).json({
      message: "CVs fetched successfully",
      cvs: userCVs,
    });
  } catch (error) {
    console.error("Error fetching CVs:", error);
    res.status(500).json({
      message: "Failed to fetch CVs",
      error: error.message,
    });
  }
};


module.exports = {
  createCv,
  auth,
  getUserCVs,
};
