import express from "express";
import { login, logout, onboard, signup } from "../controllers/auth.controller.js";
import { ProtectRoute } from "../middleware/auth.middleware.js";
// import  ProtectRoute  from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);

router.post("/onboarding", ProtectRoute, onboard);

// check if user is logged in
router.get("/me", ProtectRoute, (req, res) => {
  res.status(200).json({ success: true, user: req.user });
});

export default router;
