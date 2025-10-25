import { Router } from "express";
import { login, register, forgotPassword } from "../controllers/auth.controller.js";

const router = Router();

router.post("/login", login);
router.post("/register", register);
router.post("/forget-password", forgotPassword);

export default router;
