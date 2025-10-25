import { Router } from "express";
import userRoutes from "./user.routes.js";
import authRoutes from "./auth.routes.js";

const router = Router();

router.use("/v1/auth", authRoutes);
router.use("/v1/users", userRoutes);

export default router;
