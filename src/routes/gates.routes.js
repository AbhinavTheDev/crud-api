// public and protected gates
import { Router } from "express";
import { protectedProfile, publicInfo } from "../controllers/gates.controller.js";



const router = Router();

router.route('/public/info')
    .get(publicInfo)

router.route('/protected/profile')
    .get(protectedProfile)

export default router;