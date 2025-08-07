// server/routes/userRoutes.js

const express = require("express");
const router = express.Router();
const { signup, login, getUserInfo } = require("../controllers/userController.js");

// راوت تسجيل مستخدم جديد
router.post("/signup", signup);

// راوت تسجيل الدخول
router.post("/login", login);


router.get("/userinfo", getUserInfo);

module.exports = router;
