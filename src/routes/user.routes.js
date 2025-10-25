import { Router } from "express";
import { getAllUsers } from "../controllers/users.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", authenticate, getAllUsers);

export default router;