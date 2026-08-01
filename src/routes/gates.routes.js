// public and protected gates
import { Router } from "express";
import { protectedDashboard, protectedProfile, publicInfo } from "../controllers/gates.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.route('/public/info')
    .get(publicInfo)

router.route('/protected/profile')
    .get(verifyJWT, protectedProfile)

router.route('/protected/dashboard')
    .get(verifyJWT, protectedDashboard)

export default router;